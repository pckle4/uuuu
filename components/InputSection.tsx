import React, { useState } from 'react';
import { QrCategory, QrData, CategoryConfig } from '../types';
import { CATEGORIES } from '../constants';
import { MapPin, Loader2, Info, Banknote, Link as LinkIcon, Type, Mail, Phone, MessageSquare, Share2, Video, CreditCard, Download, Bitcoin, Facebook, Instagram, Twitter, Linkedin, Youtube, Globe, RotateCcw } from 'lucide-react';

interface InputSectionProps {
  category: QrCategory;
  data: QrData;
  onChange: (data: QrData) => void;
}

// --- FIXED: Components defined outside main component to maintain focus ---
const InputGroup = React.memo(({ label, icon, children, fullWidth }: { label: string, icon?: React.ReactNode, children?: React.ReactNode, fullWidth?: boolean }) => (
  <div className={`group ${fullWidth ? 'col-span-2' : ''}`}>
    <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-indigo-600 transition-colors">
      {icon && <span className="text-slate-400 group-focus-within:text-indigo-500 transition-colors">{icon}</span>}
      {label}
    </label>
    {children}
  </div>
));

const StyledInput = React.memo((props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    {...props} 
    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium duration-200 shadow-sm hover:border-indigo-200"
  />
));

const StyledTextArea = React.memo((props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <textarea 
      {...props} 
      className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium resize-none shadow-sm hover:border-indigo-200"
    />
));

const StyledSelect = React.memo((props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
   <div className="relative">
      <select 
          {...props}
          className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium cursor-pointer shadow-sm appearance-none hover:border-indigo-200"
      >
        {props.children}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </div>
   </div>
));

const InputSection: React.FC<InputSectionProps> = ({ category, data, onChange }) => {
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleChange = (field: keyof QrData, value: string | boolean) => {
    onChange({ ...data, [field]: value });
  };

  const handleReset = () => {
    onChange({});
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onChange({
          ...data,
          lat: position.coords.latitude.toString(),
          lng: position.coords.longitude.toString()
        });
        setLoadingLocation(false);
      },
      (error) => {
        alert('Unable to retrieve your location');
        console.error(error);
        setLoadingLocation(false);
      }
    );
  };

  const renderFields = () => {
    switch (category) {
      case QrCategory.URL:
        return (
          <div className="grid grid-cols-1 gap-4 animate-fadeIn">
            <InputGroup label="Website URL" icon={<LinkIcon size={14} />}>
              <StyledInput type="url" value={data.url || ''} onChange={(e) => handleChange('url', e.target.value)} placeholder="https://www.nowhile.com" />
            </InputGroup>
          </div>
        );
      case QrCategory.TEXT:
        return (
          <div className="grid grid-cols-1 gap-4 animate-fadeIn">
            <InputGroup label="Content" icon={<Type size={14} />}>
              <StyledTextArea
                rows={5}
                value={data.text || ''}
                onChange={(e) => handleChange('text', e.target.value)}
                placeholder="Enter your text message here..."
              />
            </InputGroup>
          </div>
        );
      case QrCategory.FACEBOOK:
         return (
            <InputGroup label="Facebook Username" icon={<Facebook size={14} />}>
               <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none select-none">facebook.com/</span>
                 <StyledInput style={{paddingLeft: '7.5rem'}}
                   value={data.facebookUser || ''} onChange={(e) => handleChange('facebookUser', e.target.value)} placeholder="username"
                 />
               </div>
            </InputGroup>
         );
      case QrCategory.INSTAGRAM:
         return (
            <InputGroup label="Instagram Username" icon={<Instagram size={14} />}>
               <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none select-none">@</span>
                 <StyledInput style={{paddingLeft: '2.5rem'}}
                   value={data.instagramUser || ''} onChange={(e) => handleChange('instagramUser', e.target.value)} placeholder="username"
                 />
               </div>
            </InputGroup>
         );
      case QrCategory.TWITTER:
         return (
            <InputGroup label="X (Twitter) Username" icon={<Twitter size={14} />}>
               <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none select-none">@</span>
                 <StyledInput style={{paddingLeft: '2.5rem'}}
                   value={data.twitterUser || ''} onChange={(e) => handleChange('twitterUser', e.target.value)} placeholder="username"
                 />
               </div>
            </InputGroup>
         );
      case QrCategory.LINKEDIN:
         return (
            <InputGroup label="LinkedIn Profile ID" icon={<Linkedin size={14} />}>
               <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none select-none">linkedin.com/in/</span>
                 <StyledInput style={{paddingLeft: '8.5rem'}}
                   value={data.linkedinUser || ''} onChange={(e) => handleChange('linkedinUser', e.target.value)} placeholder="username"
                 />
               </div>
            </InputGroup>
         );
      case QrCategory.YOUTUBE:
         return (
            <InputGroup label="YouTube Handle" icon={<Youtube size={14} />}>
               <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium pointer-events-none select-none">youtube.com/@</span>
                 <StyledInput style={{paddingLeft: '8.5rem'}}
                   value={data.youtubeUser || ''} onChange={(e) => handleChange('youtubeUser', e.target.value)} placeholder="channel"
                 />
               </div>
            </InputGroup>
         );
      case QrCategory.PHONE:
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn">
            <InputGroup label="Country" icon={<Globe size={14}/>}>
               <StyledInput value={data.countryCode || '+1'} onChange={(e) => handleChange('countryCode', e.target.value)} placeholder="+1" />
            </InputGroup>
            <div className="md:col-span-2">
               <InputGroup label="Phone Number" icon={<Phone size={14}/>}>
                <StyledInput type="tel" value={data.phone || ''} onChange={(e) => handleChange('phone', e.target.value)} placeholder="555-0123" />
              </InputGroup>
            </div>
          </div>
        );
      case QrCategory.SMS:
        return (
          <div className="space-y-4 animate-fadeIn">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <InputGroup label="Country">
                  <StyledInput value={data.countryCode || '+1'} onChange={(e) => handleChange('countryCode', e.target.value)} placeholder="+1" />
               </InputGroup>
               <div className="md:col-span-2">
                 <InputGroup label="Phone Number" icon={<MessageSquare size={14}/>}>
                  <StyledInput type="tel" value={data.phone || ''} onChange={(e) => handleChange('phone', e.target.value)} placeholder="555-0123" />
                 </InputGroup>
               </div>
             </div>
             <InputGroup label="Message">
                <StyledTextArea rows={3} value={data.text || ''} onChange={(e) => handleChange('text', e.target.value)} placeholder="I'm interested in your product..." />
             </InputGroup>
          </div>
        );
      case QrCategory.WHATSAPP:
        return (
          <div className="space-y-4 animate-fadeIn">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <InputGroup label="Country">
                  <StyledInput value={data.countryCode || '+1'} onChange={(e) => handleChange('countryCode', e.target.value)} placeholder="+1" />
               </InputGroup>
               <div className="md:col-span-2">
                 <InputGroup label="WhatsApp Number" icon={<Share2 size={14}/>}>
                  <StyledInput type="tel" value={data.phone || ''} onChange={(e) => handleChange('phone', e.target.value)} placeholder="555-0123" />
                 </InputGroup>
               </div>
             </div>
             <InputGroup label="Pre-filled Message">
                <StyledTextArea rows={3} value={data.text || ''} onChange={(e) => handleChange('text', e.target.value)} placeholder="Hello, I would like to order..." />
             </InputGroup>
          </div>
        );
      case QrCategory.PAYPAL:
        return (
          <div className="space-y-4 animate-fadeIn">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="md:col-span-2">
                  <InputGroup label="PayPal Email" icon={<CreditCard size={14}/>}>
                    <StyledInput type="email" value={data.paypalEmail || ''} onChange={(e) => handleChange('paypalEmail', e.target.value)} placeholder="merchant@business.com" />
                  </InputGroup>
               </div>
               <InputGroup label="Payment Type">
                 <StyledSelect value={data.paypalType || 'buy'} onChange={(e) => handleChange('paypalType', e.target.value)}>
                   <option value="buy">Buy Now</option>
                   <option value="cart">Add to Cart</option>
                   <option value="donate">Donation</option>
                 </StyledSelect>
               </InputGroup>
               <InputGroup label="Currency">
                 <StyledInput value={data.paypalCurrency || 'USD'} onChange={(e) => handleChange('paypalCurrency', e.target.value)} placeholder="USD, EUR..." />
               </InputGroup>
               <InputGroup label="Amount">
                 <StyledInput type="number" value={data.paypalAmount || ''} onChange={(e) => handleChange('paypalAmount', e.target.value)} placeholder="99.99" />
               </InputGroup>
             </div>
          </div>
        );
      case QrCategory.CRYPTO:
        return (
          <div className="space-y-4 animate-fadeIn">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <InputGroup label="Currency" icon={<Bitcoin size={14}/>}>
                  <StyledSelect value={data.cryptoType || 'BTC'} onChange={(e) => handleChange('cryptoType', e.target.value)}>
                     <option value="BTC">Bitcoin (BTC)</option>
                     <option value="ETH">Ethereum (ETH)</option>
                     <option value="BCH">Bitcoin Cash (BCH)</option>
                     <option value="LTC">Litecoin (LTC)</option>
                     <option value="DOGE">Dogecoin (DOGE)</option>
                  </StyledSelect>
               </InputGroup>
               <InputGroup label="Amount">
                  <StyledInput type="number" value={data.cryptoAmount || ''} onChange={(e) => handleChange('cryptoAmount', e.target.value)} placeholder="0.05" />
               </InputGroup>
             </div>
             <InputGroup label="Wallet Address">
                <StyledInput value={data.cryptoAddress || ''} onChange={(e) => handleChange('cryptoAddress', e.target.value)} placeholder="3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy" />
             </InputGroup>
          </div>
        );
      case QrCategory.ZOOM:
        return (
          <div className="space-y-4 animate-fadeIn">
            <div className="md:col-span-2">
                <InputGroup label="Meeting URL (Optional)">
                   <StyledInput value={data.url || ''} onChange={(e) => handleChange('url', e.target.value)} placeholder="Direct Zoom Link (overrides below)" />
                </InputGroup>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <InputGroup label="Meeting ID" icon={<Video size={14}/>}>
                 <StyledInput value={data.meetingId || ''} onChange={(e) => handleChange('meetingId', e.target.value)} placeholder="123 456 7890" />
               </InputGroup>
               <InputGroup label="Passcode">
                 <StyledInput value={data.meetingPass || ''} onChange={(e) => handleChange('meetingPass', e.target.value)} placeholder="123456" />
               </InputGroup>
            </div>
          </div>
        );
      case QrCategory.APP_STORE:
        return (
          <div className="space-y-4 animate-fadeIn">
             <InputGroup label="Store Type" icon={<Download size={14}/>}>
                <StyledSelect value={data.appStoreType || 'google'} onChange={(e) => handleChange('appStoreType', e.target.value)}>
                   <option value="google">Google Play Store</option>
                   <option value="apple">Apple App Store</option>
                </StyledSelect>
             </InputGroup>
             <InputGroup label={data.appStoreType === 'google' ? "Package Name (ID)" : "App ID"}>
                <StyledInput 
                  value={data.appStoreId || ''} 
                  onChange={(e) => handleChange('appStoreId', e.target.value)} 
                  placeholder={data.appStoreType === 'google' ? "com.example.app" : "123456789"} 
                />
             </InputGroup>
          </div>
        );
      case QrCategory.UPI:
        return (
          <div className="space-y-4 animate-fadeIn">
            <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex items-start gap-2 text-blue-700">
              <Banknote size={16} className="mt-0.5 shrink-0" />
              <p className="text-xs leading-relaxed font-medium">UPI QR codes work with any compliant app (GPay, PhonePe, Paytm, BHIM).</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputGroup label="UPI ID (VPA)">
                <StyledInput value={data.upiVpa || ''} onChange={(e) => handleChange('upiVpa', e.target.value)} placeholder="merchant@oksbi" />
              </InputGroup>
              <InputGroup label="Payee Name">
                <StyledInput value={data.upiName || ''} onChange={(e) => handleChange('upiName', e.target.value)} placeholder="Store Name" />
              </InputGroup>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <InputGroup label="Amount (Optional)">
                <StyledInput type="number" value={data.upiAmount || ''} onChange={(e) => handleChange('upiAmount', e.target.value)} placeholder="0.00" />
              </InputGroup>
              <InputGroup label="Transaction Note">
                <StyledInput value={data.upiNote || ''} onChange={(e) => handleChange('upiNote', e.target.value)} placeholder="Order #1234" />
              </InputGroup>
            </div>
          </div>
        );
      case QrCategory.WIFI:
        return (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputGroup label="Network Name (SSID)">
                <StyledInput value={data.ssid || ''} onChange={(e) => handleChange('ssid', e.target.value)} placeholder="Home_WiFi" />
              </InputGroup>
              <InputGroup label="Password">
                <StyledInput value={data.password || ''} onChange={(e) => handleChange('password', e.target.value)} placeholder="SecurePassword123" />
              </InputGroup>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputGroup label="Security Type">
                <StyledSelect value={data.encryption || 'WPA'} onChange={(e) => handleChange('encryption', e.target.value)}>
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">No Password</option>
                </StyledSelect>
              </InputGroup>
              <div className="flex items-end pb-3">
                 <label className="flex items-center gap-2 cursor-pointer select-none px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors w-full border border-transparent hover:border-slate-100">
                  <input type="checkbox" checked={data.hidden || false} onChange={(e) => handleChange('hidden', e.target.checked)} className="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                  <span className="text-sm font-bold text-slate-600">Hidden Network</span>
                </label>
              </div>
            </div>
          </div>
        );
      case QrCategory.EMAIL:
        return (
          <div className="space-y-4 animate-fadeIn">
            <InputGroup label="Email Address" icon={<Mail size={14}/>}>
              <StyledInput type="email" placeholder="contact@company.com" value={data.email || ''} onChange={(e) => handleChange('email', e.target.value)} />
            </InputGroup>
            <InputGroup label="Subject Line">
              <StyledInput type="text" placeholder="Inquiry regarding..." value={data.subject || ''} onChange={(e) => handleChange('subject', e.target.value)} />
            </InputGroup>
            <InputGroup label="Message Body">
               <StyledTextArea rows={3} placeholder="Write your email content..." value={data.body || ''} onChange={(e) => handleChange('body', e.target.value)} />
            </InputGroup>
          </div>
        );
      case QrCategory.VCARD:
        return (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-2 gap-4">
              <InputGroup label="First Name"><StyledInput value={data.firstName || ''} onChange={e => handleChange('firstName', e.target.value)} placeholder="John" /></InputGroup>
              <InputGroup label="Last Name"><StyledInput value={data.lastName || ''} onChange={e => handleChange('lastName', e.target.value)} placeholder="Doe" /></InputGroup>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputGroup label="Company"><StyledInput value={data.organization || ''} onChange={e => handleChange('organization', e.target.value)} placeholder="Acme Corp" /></InputGroup>
              <InputGroup label="Role"><StyledInput value={data.position || ''} onChange={e => handleChange('position', e.target.value)} placeholder="CEO" /></InputGroup>
            </div>
             <div className="grid grid-cols-2 gap-4">
              <InputGroup label="Phone"><StyledInput value={data.phone || ''} onChange={e => handleChange('phone', e.target.value)} placeholder="+1 234 567 8900" /></InputGroup>
              <InputGroup label="Email"><StyledInput value={data.email || ''} onChange={e => handleChange('email', e.target.value)} placeholder="john@acme.com" /></InputGroup>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <InputGroup label="Address"><StyledInput value={data.street || ''} onChange={e => handleChange('street', e.target.value)} placeholder="123 Business Rd, Tech City" /></InputGroup>
            </div>
          </div>
        );
      case QrCategory.GEO:
        return (
          <div className="space-y-4 animate-fadeIn">
             <div className="grid grid-cols-2 gap-4">
               <InputGroup label="Latitude" icon={<MapPin size={14}/>}>
                 <StyledInput value={data.lat || ''} onChange={(e) => handleChange('lat', e.target.value)} placeholder="40.7128" />
               </InputGroup>
               <InputGroup label="Longitude">
                 <StyledInput value={data.lng || ''} onChange={(e) => handleChange('lng', e.target.value)} placeholder="-74.0060" />
               </InputGroup>
             </div>
             <button 
              onClick={handleGeolocation}
              disabled={loadingLocation}
              className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-50 text-indigo-600 font-bold text-sm rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-200 shadow-sm active:scale-95"
             >
                {loadingLocation ? <Loader2 size={16} className="animate-spin" /> : <MapPin size={16} />}
                <span>Auto-Detect Current Location</span>
             </button>
          </div>
        );
      case QrCategory.EVENT:
        return (
          <div className="space-y-4 animate-fadeIn">
             <InputGroup label="Event Title"><StyledInput value={data.eventTitle || ''} onChange={e => handleChange('eventTitle', e.target.value)} placeholder="Annual Conference" /></InputGroup>
             <div className="grid grid-cols-2 gap-4">
               <InputGroup label="Starts"><StyledInput type="datetime-local" value={data.startTime || ''} onChange={e => handleChange('startTime', e.target.value)} /></InputGroup>
               <InputGroup label="Ends"><StyledInput type="datetime-local" value={data.endTime || ''} onChange={e => handleChange('endTime', e.target.value)} /></InputGroup>
             </div>
             <InputGroup label="Location"><StyledInput value={data.location || ''} onChange={e => handleChange('location', e.target.value)} placeholder="Convention Center" /></InputGroup>
          </div>
        );
      default:
        return (
          <InputGroup label="Data Content">
            <StyledInput
              value={data.url || ''}
              onChange={(e) => handleChange('url', e.target.value)}
              placeholder="Enter data to encode..."
            />
          </InputGroup>
        );
    }
  };

  const catConfig = CATEGORIES.find(c => c.id === category) as CategoryConfig;

  return (
    <div className="glass-card p-6 md:p-8 rounded-[2rem] relative overflow-hidden transition-all hover:shadow-lg">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-transparent rounded-bl-[4rem] -z-0 opacity-60 pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10">
         <div className="flex items-center gap-4">
           <div className="p-3 bg-white text-indigo-600 rounded-2xl shadow-sm ring-1 ring-indigo-100">
             {catConfig?.icon || <Info size={20} />}
           </div>
           <div>
             <h3 className="text-lg font-extrabold text-slate-800 leading-tight">Enter Details</h3>
             <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mt-1">Configure your code</p>
           </div>
         </div>
         <div className="flex gap-2">
            <button 
                onClick={handleReset}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Reset Fields"
            >
                <RotateCcw size={16} />
            </button>
            <span className="text-[10px] font-extrabold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full uppercase tracking-wider border border-slate-200 shadow-sm flex items-center">
                {catConfig?.label}
            </span>
         </div>
      </div>
      
      <div className="relative z-10">
        {renderFields()}
      </div>
    </div>
  );
};

export default InputSection;