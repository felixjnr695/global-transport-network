import type { TrackingIntegration, TrackingLookupResult } from './types';

export const TRACKING_NOT_CONNECTED_MESSAGE =
  'Tracking is not connected yet. No live shipment data can be shown, and your reference has not been sent anywhere.';

export const trackingIntegration: TrackingIntegration = {
  async lookup(reference: string): Promise<TrackingLookupResult> {
    return {
      ok: false,
      code: 'TRACKING_NOT_CONFIGURED',
      message: TRACKING_NOT_CONNECTED_MESSAGE,
      reference,
      transmitted: false,
    };
  },
};
