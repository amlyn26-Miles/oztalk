package com.oztalk.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import java.util.Calendar;

/** 每日学习提醒：AlarmManager 每天定时一次，系统重启后自动恢复。 */
public class Reminder extends BroadcastReceiver {
    static final String ACTION = "com.oztalk.app.REMIND";
    static final String CH = "daily";
    static final String[] TEXTS = {
        "花 5 分钟复习一下，快忘的时候再见一次，记得最牢。",
        "今天的待复习在等你：等车、排队时就能做完。",
        "说一句英语给家人听？教别人是最好的复习。",
        "坚持比时长重要：今天也来 5 分钟吧。",
        "易错本里的内容，再见一次就更熟了。"
    };

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("remind", Context.MODE_PRIVATE); }

    static PendingIntent pi(Context c) {
        Intent i = new Intent(c, Reminder.class).setAction(ACTION);
        return PendingIntent.getBroadcast(c, 7, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void set(Context c, int h, int m) {
        prefs(c).edit().putBoolean("on", true).putInt("h", h).putInt("m", m).apply();
        scheduleNext(c);
    }

    static void cancel(Context c) {
        prefs(c).edit().putBoolean("on", false).apply();
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(pi(c));
    }

    static void scheduleNext(Context c) {
        SharedPreferences p = prefs(c);
        if (!p.getBoolean("on", false)) return;
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, p.getInt("h", 20));
        cal.set(Calendar.MINUTE, p.getInt("m", 0));
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 30000) cal.add(Calendar.DAY_OF_YEAR, 1);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        try { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi(c)); }
        catch (Exception e) { am.set(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi(c)); }
    }

    @Override
    public void onReceive(Context c, Intent intent) {
        String a = intent.getAction();
        if (ACTION.equals(a)) {
            notify(c);
        }
        scheduleNext(c); // 开机、更新 App、提醒触发后都安排下一次
    }

    static void notify(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (nm.getNotificationChannel(CH) == null) {
            NotificationChannel ch = new NotificationChannel(CH, "每日学习提醒", NotificationManager.IMPORTANCE_DEFAULT);
            ch.setDescription("每天提醒你花 5 分钟复习");
            nm.createNotificationChannel(ch);
        }
        Intent open = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent opi = PendingIntent.getActivity(c, 8, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        int day = Calendar.getInstance().get(Calendar.DAY_OF_YEAR);
        Notification n = new Notification.Builder(c, CH)
            .setSmallIcon(c.getApplicationInfo().icon)
            .setContentTitle("OzTalk · 5 分钟英语")
            .setContentText(TEXTS[day % TEXTS.length])
            .setStyle(new Notification.BigTextStyle().bigText(TEXTS[day % TEXTS.length]))
            .setContentIntent(opi)
            .setAutoCancel(true)
            .build();
        try { nm.notify(1, n); } catch (SecurityException ignored) {}
    }
}
