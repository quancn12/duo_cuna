package vn.duocuna.examples

import android.content.Context
import android.os.Build
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.provider.Settings
import android.view.HapticFeedbackConstants
import android.view.View

/**
 * Ví dụ tích hợp cho Android API 26+. Khai báo android.permission.VIBRATE.
 * Gọi từ sự kiện của giao diện. Tránh gọi lại khi bố cục được vẽ lại.
 * Không phát chồng phản hồi của nút và phản hồi tùy chỉnh cho cùng một lần chạm.
 */
class LessonHaptics(private val view: View, private val enabled: () -> Boolean) {
    private val context = view.context

    @Suppress("DEPRECATION")
    private val motor: Vibrator? = if (Build.VERSION.SDK_INT >= 31) {
        context.getSystemService(VibratorManager::class.java)?.defaultVibrator
    } else {
        context.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
    }

    private fun allowed() = enabled() && view.isHapticFeedbackEnabled &&
        view.isAttachedToWindow && view.isShown &&
        Settings.System.getInt(context.contentResolver,
            Settings.System.HAPTIC_FEEDBACK_ENABLED, 1) != 0

    // Mỗi lần chạm chọn một ô. Không cộng thêm rung chỉ vì một cặp bị sai.
    fun tile() {
        if (allowed()) view.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
    }

    // Gọi một lần khi bảng kết quả thực sự xuất hiện.
    // CONFIRM là lựa chọn triển khai. Android quyết định cách thể hiện trên từng máy.
    fun boardComplete(reachedCombo10: Boolean) {
        if (!allowed()) return
        if (reachedCombo10) {
            combo10()
        } else {
            val effect = if (Build.VERSION.SDK_INT >= 30)
                HapticFeedbackConstants.CONFIRM else HapticFeedbackConstants.LONG_PRESS
            view.performHapticFeedback(effect)
        }
    }

    private fun combo10() {
        val vibrator = motor ?: return
        if (!vibrator.hasVibrator()) return
        val amp = if (vibrator.hasAmplitudeControl()) {
            intArrayOf(179, 0, 77, 0, 179, 0, 77)
        } else {
            intArrayOf(255, 0, 255, 0, 255, 0, 255)
        }
        val timings = longArrayOf(31, 15, 120, 147, 38, 40, 200)
        vibrator.vibrate(VibrationEffect.createWaveform(timings, amp, -1))
    }
}
