export type IntegrationCode =
  'TRACKING_NOT_CONFIGURED' | 'QUOTE_NOT_CONFIGURED' | 'CONTACT_NOT_CONFIGURED';

export type IntegrationUnavailable = {
  ok: false;
  code: IntegrationCode;
  message: string;
  transmitted: false;
};

export type TrackingLookupResult = IntegrationUnavailable & {
  reference: string;
};

export type QuoteRequestInput = {
  name: string;
  email: string;
  origin: string;
  destination: string;
  mode: string;
  details: string;
};

export type ContactMessageInput = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export type QuoteRequestResult = IntegrationUnavailable;
export type ContactMessageResult = IntegrationUnavailable;

export interface TrackingIntegration {
  lookup(reference: string): Promise<TrackingLookupResult>;
}

export interface QuoteIntegration {
  request(input: QuoteRequestInput): Promise<QuoteRequestResult>;
}

export interface ContactIntegration {
  send(input: ContactMessageInput): Promise<ContactMessageResult>;
}
