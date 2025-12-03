import React from 'react';

export enum QrCategory {
  URL = 'URL',
  TEXT = 'TEXT',
  EMAIL = 'EMAIL',
  WIFI = 'WIFI',
  PHONE = 'PHONE',
  SMS = 'SMS',
  VCARD = 'VCARD',
  WHATSAPP = 'WHATSAPP',
  EVENT = 'EVENT',
  GEO = 'GEO',
  CRYPTO = 'CRYPTO',
  ZOOM = 'ZOOM',
  SKYPE = 'SKYPE',
  PAYPAL = 'PAYPAL',
  APP_STORE = 'APP_STORE',
  UPI = 'UPI',
  FACEBOOK = 'FACEBOOK',
  INSTAGRAM = 'INSTAGRAM',
  TWITTER = 'TWITTER',
  LINKEDIN = 'LINKEDIN',
  YOUTUBE = 'YOUTUBE'
}

export type ViewState = 'home' | 'scanner' | 'howto' | 'techstack' | 'privacy' | 'terms';

export interface ScannerData {
    raw: string;
    type: 'URL' | 'WIFI' | 'VCARD' | 'TEXT' | 'UNKNOWN';
    metadata: Record<string, string>;
    timestamp: number;
}

export interface QrData {
  url?: string;
  text?: string;
  email?: string;
  subject?: string;
  body?: string;
  ssid?: string;
  password?: string;
  encryption?: 'WPA' | 'WEP' | 'nopass';
  hidden?: boolean;
  phone?: string;
  countryCode?: string;
  firstName?: string;
  lastName?: string;
  organization?: string;
  position?: string;
  cell?: string;
  fax?: string;
  street?: string;
  city?: string;
  zip?: string;
  country?: string;
  website?: string;
  eventTitle?: string;
  location?: string;
  startTime?: string; // ISO string
  endTime?: string; // ISO string
  description?: string;
  lat?: string;
  lng?: string;
  cryptoAddress?: string;
  cryptoAmount?: string;
  cryptoType?: 'BTC' | 'ETH' | 'BCH' | 'LTC' | 'DOGE';
  cryptoLabel?: string;
  cryptoMessage?: string;
  paypalEmail?: string;
  paypalType?: 'buy' | 'donate' | 'cart';
  paypalCurrency?: string;
  paypalAmount?: string;
  paypalItemName?: string;
  paypalItemId?: string;
  paypalShipping?: string;
  paypalTax?: string;
  meetingId?: string;
  meetingPass?: string;
  skypeUser?: string;
  skypeType?: 'call' | 'chat';
  upiVpa?: string;
  upiName?: string;
  upiAmount?: string;
  upiNote?: string;
  appStoreType?: 'google' | 'apple';
  appStoreId?: string;
  // Social Media Fields
  facebookUser?: string;
  instagramUser?: string;
  twitterUser?: string;
  linkedinUser?: string;
  youtubeUser?: string;
}

interface Gradient {
  type: 'linear' | 'radial';
  rotation: number;
  colorStops: { offset: number; color: string }[];
}

// Shim for qr-code-styling options
export interface QrDesignOptions {
  width: number;
  height: number;
  margin: number;
  image?: string;
  qrOptions?: {
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  };
  dotsOptions: {
    color: string;
    type: 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
    gradient?: Gradient;
  };
  backgroundOptions: {
    color: string;
    gradient?: Gradient;
    image?: string;
  };
  cornersSquareOptions?: {
    color: string;
    type: 'dot' | 'square' | 'extra-rounded';
  };
  cornersDotOptions?: {
    color: string;
    type: 'dot' | 'square';
  };
  imageOptions: {
    crossOrigin: string;
    margin: number;
    imageSize: number; // 0-1
    hideBackgroundDots?: boolean;
  };
}

export interface CategoryConfig {
  id: QrCategory;
  label: string;
  icon: React.ReactNode;
  description: string;
}