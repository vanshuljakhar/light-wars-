package com.lasertag.lightwars;

import android.content.Context;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;

/**
 * Tactile haptic feedback engine tuned per weapon, explosion, hitmarker, and UI action.
 */
public class HapticsBridge {
    private final Vibrator vibrator;
    private volatile boolean enabled = true;

    public HapticsBridge(Context context) {
        this.vibrator = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
        if (!enabled && vibrator != null) vibrator.cancel();
    }

    public void trigger(String pattern) {
        if (!enabled || vibrator == null || !vibrator.hasVibrator() || pattern == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                switch (pattern) {
                    case "fire_prism":
                    case "fire_onyx":
                        vibrator.vibrate(VibrationEffect.createOneShot(42, 235));
                        break;
                    case "fire_flux":
                    case "fire_smg":
                        vibrator.vibrate(VibrationEffect.createOneShot(18, 150));
                        break;
                    case "fire_shotgun":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 65, 25, 22}, new int[]{0, 255, 0, 120}, -1));
                        break;
                    case "fire_arx":
                        vibrator.vibrate(VibrationEffect.createOneShot(28, 195));
                        break;
                    case "fire_rpg90":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 95, 30, 75}, new int[]{0, 255, 0, 210}, -1));
                        break;
                    case "incoming":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 28, 35, 38}, new int[]{0, 210, 0, 165}, -1));
                        break;
                    case "hit":
                        vibrator.vibrate(VibrationEffect.createOneShot(16, 120));
                        break;
                    case "kill":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 25, 30, 50}, new int[]{0, 180, 0, 255}, -1));
                        break;
                    case "tagged":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 110, 40, 140}, new int[]{0, 255, 0, 230}, -1));
                        break;
                    case "explosion":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 80, 25, 110, 30, 50}, new int[]{0, 255, 0, 220, 0, 120}, -1));
                        break;
                    case "flashbang":
                        vibrator.vibrate(VibrationEffect.createOneShot(180, 200));
                        break;
                    case "supply_drop":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 30, 40, 40, 40, 90}, new int[]{0, 140, 0, 190, 0, 255}, -1));
                        break;
                    case "reload":
                        vibrator.vibrate(VibrationEffect.createWaveform(
                                new long[]{0, 18, 70, 24}, new int[]{0, 100, 0, 160}, -1));
                        break;
                    default:
                        vibrator.vibrate(VibrationEffect.createOneShot(14, 90));
                        break;
                }
            } else {
                vibrator.vibrate(25);
            }
        } catch (Exception ignored) {}
    }
}
