import type { QuoteIntegration, QuoteRequestInput, QuoteRequestResult } from './types';

export const QUOTE_NOT_CONNECTED_MESSAGE =
  'Quote requests are not connected to a receiving service yet. Your details have not been sent or stored.';

export const quoteIntegration: QuoteIntegration = {
  async request(_input: QuoteRequestInput): Promise<QuoteRequestResult> {
    return {
      ok: false,
      code: 'QUOTE_NOT_CONFIGURED',
      message: QUOTE_NOT_CONNECTED_MESSAGE,
      transmitted: false,
    };
  },
};
