package com.nibras.qr;

import com.getcapacitor.BridgeActivity;

/** HUAWEI AppGallery flavor: registers the HMS IAP bridge and runs the AppGallery update check. */
final class StorePlugins {
    private StorePlugins() {}

    static void register(BridgeActivity activity) {
        activity.registerPlugin(HuaweiIapPlugin.class);
    }

    /** Called once the activity is created (app launch): AppGallery Kit checkAppUpdate. */
    static void onLaunch(BridgeActivity activity) {
        HuaweiAppUpdate.checkOnLaunch(activity);
    }
}
