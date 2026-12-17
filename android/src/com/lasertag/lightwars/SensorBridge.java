package com.lasertag.lightwars;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.view.Surface;
import android.view.WindowManager;

import java.util.Locale;

/**
 * 60Hz Native IMU Sensor Bridge for AR camera tracking and multiplayer compass fallback.
 * Uses TYPE_ROTATION_VECTOR (falling back to TYPE_GAME_ROTATION_VECTOR) remapped
 * cleanly to the current landscape display rotation (ROTATION_90 / ROTATION_270).
 */
public class SensorBridge implements SensorEventListener {
    private final SensorManager sensorManager;
    private final WindowManager windowManager;
    private final Sensor rotationSensor;
    private final Sensor linearAccelSensor;
    private final Sensor magSensor;
    private final Sensor accelSensor;

    private final float[] rotMatrix = new float[9];
    private final float[] remappedMatrix = new float[9];
    private final float[] orientationAngles = new float[3];
    private final float[] lastAccel = new float[3];
    private final float[] lastMag = new float[3];
    private boolean hasAccel = false;
    private boolean hasMag = false;
    private boolean registered = false;

    // Atomic snapshot fields read from JS via requestAnimationFrame
    private volatile float yawDeg = 0f;
    private volatile float pitchDeg = 0f;
    private volatile float rollDeg = 0f;
    private volatile float compassDeg = 0f;
    private volatile float accelX = 0f;
    private volatile float accelY = 0f;
    private volatile float accelZ = 0f;
    private volatile float qx = 0f, qy = 0f, qz = 0f, qw = 1f;
    private volatile boolean active = false;

    public SensorBridge(Context context) {
        this.sensorManager = (SensorManager) context.getSystemService(Context.SENSOR_SERVICE);
        this.windowManager = (WindowManager) context.getSystemService(Context.WINDOW_SERVICE);
        Sensor rv = sensorManager.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if (rv == null) {
            rv = sensorManager.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR);
        }
        this.rotationSensor = rv;
        this.linearAccelSensor = sensorManager.getDefaultSensor(Sensor.TYPE_LINEAR_ACCELERATION);
        this.magSensor = sensorManager.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD);
        this.accelSensor = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
    }

    public void start() {
        if (registered || sensorManager == null) return;
        registered = true;
        if (rotationSensor != null) {
            sensorManager.registerListener(this, rotationSensor, SensorManager.SENSOR_DELAY_GAME);
        }
        if (linearAccelSensor != null) {
            sensorManager.registerListener(this, linearAccelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
        if (magSensor != null) {
            sensorManager.registerListener(this, magSensor, SensorManager.SENSOR_DELAY_GAME);
        }
        if (accelSensor != null && rotationSensor == null) {
            sensorManager.registerListener(this, accelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
    }

    public void stop() {
        if (!registered || sensorManager == null) return;
        registered = false;
        sensorManager.unregisterListener(this);
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        int type = event.sensor.getType();
        if (type == Sensor.TYPE_ROTATION_VECTOR || type == Sensor.TYPE_GAME_ROTATION_VECTOR) {
            SensorManager.getRotationMatrixFromVector(rotMatrix, event.values);
            updateOrientationFromMatrix(rotMatrix);
            if (event.values.length >= 4) {
                qx = event.values[0];
                qy = event.values[1];
                qz = event.values[2];
                qw = event.values[3];
            }
            active = true;
        } else if (type == Sensor.TYPE_LINEAR_ACCELERATION) {
            accelX = event.values[0];
            accelY = event.values[1];
            accelZ = event.values[2];
        } else if (type == Sensor.TYPE_MAGNETIC_FIELD) {
            System.arraycopy(event.values, 0, lastMag, 0, 3);
            hasMag = true;
            if (rotationSensor == null && hasAccel) {
                if (SensorManager.getRotationMatrix(rotMatrix, null, lastAccel, lastMag)) {
                    updateOrientationFromMatrix(rotMatrix);
                    active = true;
                }
            }
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            System.arraycopy(event.values, 0, lastAccel, 0, 3);
            hasAccel = true;
        }
    }

    private void updateOrientationFromMatrix(float[] matrix) {
        int rotation = Surface.ROTATION_90;
        try {
            if (windowManager != null && windowManager.getDefaultDisplay() != null) {
                rotation = windowManager.getDefaultDisplay().getRotation();
            }
        } catch (Exception ignored) {}

        // Remap for rear-camera pointing forward when phone is held upright in landscape
        int axisX = SensorManager.AXIS_X;
        int axisY = SensorManager.AXIS_Z;
        if (rotation == Surface.ROTATION_90) {
            axisX = SensorManager.AXIS_Y;
            axisY = SensorManager.AXIS_MINUS_X;
            // First remap screen landscape, then tilt into camera-forward frame
            float[] screenRemap = new float[9];
            SensorManager.remapCoordinateSystem(matrix, SensorManager.AXIS_Y, SensorManager.AXIS_MINUS_X, screenRemap);
            SensorManager.remapCoordinateSystem(screenRemap, SensorManager.AXIS_X, SensorManager.AXIS_Z, remappedMatrix);
        } else if (rotation == Surface.ROTATION_270) {
            float[] screenRemap = new float[9];
            SensorManager.remapCoordinateSystem(matrix, SensorManager.AXIS_MINUS_Y, SensorManager.AXIS_X, screenRemap);
            SensorManager.remapCoordinateSystem(screenRemap, SensorManager.AXIS_X, SensorManager.AXIS_Z, remappedMatrix);
        } else {
            SensorManager.remapCoordinateSystem(matrix, axisX, axisY, remappedMatrix);
        }

        SensorManager.getOrientation(remappedMatrix, orientationAngles);
        float azDeg = (float) Math.toDegrees(orientationAngles[0]);
        float pDeg = (float) Math.toDegrees(orientationAngles[1]);
        float rDeg = (float) Math.toDegrees(orientationAngles[2]);

        yawDeg = azDeg;
        pitchDeg = -pDeg; // positive pitch = looking up
        rollDeg = rDeg;
        compassDeg = (azDeg + 360f) % 360f;
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {}

    public String getSnapshotJson() {
        return String.format(Locale.US,
                "{\"active\":%s,\"yaw\":%.2f,\"pitch\":%.2f,\"roll\":%.2f,\"compass\":%.2f,\"ax\":%.2f,\"ay\":%.2f,\"az\":%.2f}",
                active ? "true" : "false", yawDeg, pitchDeg, rollDeg, compassDeg, accelX, accelY, accelZ);
    }
}
