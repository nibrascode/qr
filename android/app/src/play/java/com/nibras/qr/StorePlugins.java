package com.nibras.qr;

import com.getcapacitor.BridgeActivity;

/** Google Play flavor: no store-specific native plugins (RevenueCat is a normal Capacitor plugin). */
final class StorePlugins {
    private StorePlugins() {}

    static void register(BridgeActivity activity) {}

    /** No-op: Google Play updates itself. */
    static void onLaunch(BridgeActivity activity) {}
}
