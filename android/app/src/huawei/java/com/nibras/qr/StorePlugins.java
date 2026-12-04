package com.nibras.qr;

import com.getcapacitor.BridgeActivity;

/** HUAWEI AppGallery flavor: registers the HMS IAP bridge (IAP + AppGallery update check after consent). */
final class StorePlugins {
    private StorePlugins() {}

    static void register(BridgeActivity activity) {
        activity.registerPlugin(HuaweiIapPlugin.class);
    }

    /**
     * Nothing runs at launch any more: HMS / AppGallery Kit must not be called
     * before the user agrees to the privacy policy (AppGallery guideline 7.5).
     * The update check is started from JS after consent (HuaweiIap.checkAppUpdate).
     */
    static void onLaunch(BridgeActivity activity) {}
}
