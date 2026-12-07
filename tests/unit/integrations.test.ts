import { describe, expect, it } from 'vitest';
import {
  CONTACT_NOT_CONNECTED_MESSAGE,
  contactIntegration,
  QUOTE_NOT_CONNECTED_MESSAGE,
  quoteIntegration,
  TRACKING_NOT_CONNECTED_MESSAGE,
  trackingIntegration,
} from '../../src/lib/integrations';

describe('integration boundaries', () => {
  it('never fabricates tracking data', async () => {
    const result = await trackingIntegration.lookup('GTN-1234');
    expect(result.ok).toBe(false);
    expect(result.transmitted).toBe(false);
    expect(result.code).toBe('TRACKING_NOT_CONFIGURED');
    expect(result.message).toBe(TRACKING_NOT_CONNECTED_MESSAGE);
    expect(result).not.toHaveProperty('status');
    expect(result).not.toHaveProperty('events');
  });

  it('never pretends a quote request was sent', async () => {
    const result = await quoteIntegration.request({
      name: 'Test',
      email: 'test@example.com',
      origin: 'A',
      destination: 'B',
      mode: 'sea',
      details: 'Test shipment details',
    });
    expect(result.code).toBe('QUOTE_NOT_CONFIGURED');
    expect(result.transmitted).toBe(false);
    expect(result.message).toBe(QUOTE_NOT_CONNECTED_MESSAGE);
  });

  it('never pretends a contact message was sent', async () => {
    const result = await contactIntegration.send({
      name: 'Test',
      email: 'test@example.com',
      topic: 'Tracking',
      message: 'Test message body',
    });
    expect(result.code).toBe('CONTACT_NOT_CONFIGURED');
    expect(result.transmitted).toBe(false);
    expect(result.message).toBe(CONTACT_NOT_CONNECTED_MESSAGE);
  });
});
