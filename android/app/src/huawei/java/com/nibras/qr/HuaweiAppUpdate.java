package com.nibras.qr;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.util.Log;
import com.huawei.hms.jos.AppParams;
import com.huawei.hms.jos.JosApps;
import com.huawei.hms.jos.JosAppsClient;
import com.huawei.hms.jos.AppUpdateClient;
import com.huawei.updatesdk.service.otaupdate.CheckUpdateCallBack;
import com.huawei.updatesdk.service.appmgr.bean.ApkUpgradeInfo;
import com.huawei.updatesdk.service.otaupdate.UpdateKey;
import java.io.Serializable;
import java.lang.ref.WeakReference;

/**
 * AppGallery Kit app update (HUAWEI flavor only). Initialises the JOS client and
 * asks AppGallery whether a newer version of Nibras QR is published; if so, the
 * HMS SDK shows its own update dialog.
 *
 * Runs only after the user agreed to the privacy policy (JS calls
 * HuaweiIap.checkAppUpdate from src/mobile/consent.ts), at most once per launch.
 */
final class HuaweiAppUpdate {
    private static final String TAG = "NibrasQR-Update";
    private static final int STATUS_DEFAULT = -99;

    private HuaweiAppUpdate() {}

    private static boolean checked = false;

    static synchronized void check(Activity activity) {
        if (checked || activity == null || activity.isFinishing()) return;
        checked = true;
        try {
            try {
                // JOS init (no sign-in / game scopes: plain AppParams).
                JosAppsClient josAppsClient = JosApps.getJosAppsClient(activity);
                josAppsClient.init(new AppParams())
                    .addOnFailureListener(e -> Log.w(TAG, "JOS init failed: " + e));
            } catch (Throwable t) {
                Log.w(TAG, "JOS init error: " + t);
            }
            AppUpdateClient updateClient = JosApps.getAppUpdateClient(activity);
            updateClient.checkAppUpdate(activity, new Callback(activity));
        } catch (Throwable t) {
            // Never block app start because of the update check (no HMS Core, offline, ...).
            Log.w(TAG, "checkAppUpdate failed: " + t);
        }
    }

    private static final class Callback implements CheckUpdateCallBack {
        private final WeakReference<Activity> activityRef;

        Callback(Activity activity) {
            this.activityRef = new WeakReference<>(activity);
        }

        @Override
        public void onUpdateInfo(Intent intent) {
            if (intent == null) return;
            int status = intent.getIntExtra(UpdateKey.STATUS, STATUS_DEFAULT);
            int rtnCode = intent.getIntExtra(UpdateKey.FAIL_CODE, STATUS_DEFAULT);
            String reason = intent.getStringExtra(UpdateKey.FAIL_REASON);
            boolean mustExit = intent.getBooleanExtra(UpdateKey.MUST_UPDATE, false);
            Log.i(TAG, "status=" + status + " rtnCode=" + rtnCode + " reason=" + reason);

            Serializable info = intent.getSerializableExtra(UpdateKey.INFO);
            Activity activity = activityRef.get();
            if (activity != null && !activity.isFinishing() && info instanceof ApkUpgradeInfo) {
                // HAS_UPGRADE_INFO (7): a newer version is available in AppGallery.
                Context context = activity;
                JosApps.getAppUpdateClient(context).showUpdateDialog(context, (ApkUpgradeInfo) info, false);
            }
            if (mustExit && activity != null) {
                // Forced update: the user chose "Exit" in the HMS dialog.
                activity.finishAffinity();
            }
        }

        @Override
        public void onMarketInstallInfo(Intent intent) {}

        @Override
        public void onMarketStoreError(int responseCode) {}

        @Override
        public void onUpdateStoreError(int responseCode) {}
    }
}
