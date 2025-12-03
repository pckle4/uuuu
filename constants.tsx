import React from 'react';
import { 
  Link, Type, Mail, Wifi, Phone, MessageSquare, 
  Contact, Calendar, MapPin, Bitcoin, 
  Video, CreditCard, Download, Globe, Share2,
  Banknote, Facebook, Instagram, Twitter, Linkedin, Youtube
} from 'lucide-react';
import { QrCategory, CategoryConfig } from './types';

export const CATEGORIES: CategoryConfig[] = [
  // Top 11 Categories (Visible by default)
  { id: QrCategory.URL, label: 'URL', icon: <Link size={20} />, description: 'Link to a website' },
  { id: QrCategory.TEXT, label: 'Text', icon: <Type size={20} />, description: 'Display plain text' },
  { id: QrCategory.WIFI, label: 'WiFi', icon: <Wifi size={20} />, description: 'Connect to a network' },
  { id: QrCategory.UPI, label: 'UPI', icon: <Banknote size={20} />, description: 'UPI Payment' },
  { id: QrCategory.EMAIL, label: 'Email', icon: <Mail size={20} />, description: 'Send an email' },
  { id: QrCategory.PHONE, label: 'Phone', icon: <Phone size={20} />, description: 'Call a number' },
  { id: QrCategory.SMS, label: 'SMS', icon: <MessageSquare size={20} />, description: 'Send a message' },
  { id: QrCategory.WHATSAPP, label: 'WhatsApp', icon: <Share2 size={20} />, description: 'WhatsApp message' },
  { id: QrCategory.INSTAGRAM, label: 'Instagram', icon: <Instagram size={20} />, description: 'Instagram Profile' },
  { id: QrCategory.FACEBOOK, label: 'Facebook', icon: <Facebook size={20} />, description: 'Facebook Profile' },
  { id: QrCategory.TWITTER, label: 'Twitter', icon: <Twitter size={20} />, description: 'X (Twitter) Profile' },
  
  // Extended Categories (Hidden behind "View All")
  { id: QrCategory.LINKEDIN, label: 'LinkedIn', icon: <Linkedin size={20} />, description: 'LinkedIn Profile' },
  { id: QrCategory.YOUTUBE, label: 'YouTube', icon: <Youtube size={20} />, description: 'YouTube Channel' },
  { id: QrCategory.VCARD, label: 'VCard', icon: <Contact size={20} />, description: 'Share contact details' },
  { id: QrCategory.EVENT, label: 'Event', icon: <Calendar size={20} />, description: 'Calendar event' },
  { id: QrCategory.GEO, label: 'Location', icon: <MapPin size={20} />, description: 'Google Maps location' },
  { id: QrCategory.CRYPTO, label: 'Crypto', icon: <Bitcoin size={20} />, description: 'Cryptocurrency wallet' },
  { id: QrCategory.ZOOM, label: 'Zoom', icon: <Video size={20} />, description: 'Join a meeting' },
  { id: QrCategory.SKYPE, label: 'Skype', icon: <Globe size={20} />, description: 'Skype call or chat' },
  { id: QrCategory.PAYPAL, label: 'PayPal', icon: <CreditCard size={20} />, description: 'PayPal payment' },
  { id: QrCategory.APP_STORE, label: 'App Store', icon: <Download size={20} />, description: 'App download links' },
];

export const DEFAULT_DESIGN = {
  width: 300,
  height: 300,
  margin: 0,
  qrOptions: { errorCorrectionLevel: 'Q' },
  dotsOptions: { color: '#000000', type: 'square' }, 
  backgroundOptions: { color: '#ffffff' },
  // Corners removed to default to standard square patterns
  imageOptions: { crossOrigin: 'anonymous', margin: 10, imageSize: 0.4, hideBackgroundDots: true }
} as const;