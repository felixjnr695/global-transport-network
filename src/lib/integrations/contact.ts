import type { ContactIntegration, ContactMessageInput, ContactMessageResult } from './types';

export const CONTACT_NOT_CONNECTED_MESSAGE =
  'Messages are not connected to a receiving service yet. Your details have not been sent or stored.';

export const contactIntegration: ContactIntegration = {
  async send(_input: ContactMessageInput): Promise<ContactMessageResult> {
    return {
      ok: false,
      code: 'CONTACT_NOT_CONFIGURED',
      message: CONTACT_NOT_CONNECTED_MESSAGE,
      transmitted: false,
    };
  },
};
