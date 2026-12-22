import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isValidIndianPhone } from '../utils/storage';
import { ThaliBuilderGame } from '../components/ThaliBuilderGame';

export function ContactPage() {
  const { state, addInquiry } = useStore();
  const { config } = state;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Table / Family Dining');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please write a brief message.');
      return;
    }
    addInquiry({ name: name.trim(), phone: phone.trim(), topic, message: message.trim() });
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E06D06] mb-2">
          Wadhwan · Surendranagar
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#7A1230] mb-3">
          Contact &amp; Location
        </h1>
        <p className="text-sm sm:text-base text-[#6E4350] leading-relaxed">
          Reach us directly by phone or visit our restaurant near Railway Under Bridge on Tower Road. Contact details can be updated anytime in the Admin Demo settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
        {/* Contact Details */}
        <div className="lg:col-span-5 bg-[#FFF9F0] border border-[#F1C99B] p-7 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#E06D06] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-1">Address</h2>
                <p className="text-[#2F111A] leading-relaxed">{config.address}</p>
                <p className="text-xs text-[#6E4350] mt-1">{config.landmark}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#E06D06] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-1">Phone</h2>
                <a
                  href={`tel:${config.phone.replace(/\s+/g, '')}`}
                  className="text-base font-semibold text-[#2F111A] hover:text-[#E06D06] tabular-nums"
                >
                  {config.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#E06D06] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#7A1230] mb-1">Opening Hours</h2>
                <p className="text-[#2F111A]">{config.openingHours}</p>
              </div>
            </div>

            {(config.instagramUrl || config.facebookUrl) && (
              <div className="pt-2 border-t border-[#F1C99B] flex gap-4 text-xs font-medium">
                {config.instagramUrl && (
                  <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-[#7A1230] underline hover:text-[#E06D06]">
                    Instagram
                  </a>
                )}
                {config.facebookUrl && (
                  <a href={config.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-[#7A1230] underline hover:text-[#E06D06]">
                    Facebook
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="pt-7 mt-7 border-t border-[#F1C99B] flex flex-wrap gap-3">
            <a
              href={config.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A1230] text-[#FFF9F0] text-xs font-semibold hover:bg-[#540A22] transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a
              href={config.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#7A1230] text-[#7A1230] text-xs font-semibold hover:bg-[#7A1230]/5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View on Google Maps</span>
            </a>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7 bg-[#FFEED8] border border-[#F1C99B] p-7 sm:p-8">
          <h2 className="font-display text-3xl font-semibold text-[#7A1230] mb-2">Send an Inquiry</h2>
          <p className="text-xs text-[#6E4350] mb-6">
            Demo note: messages submitted here are saved locally in your browser inside the Admin Demo tab. For urgent orders, please call us directly.
          </p>

          {submitted && (
            <div className="mb-5 p-4 border border-[#1E7A46]/40 bg-[#FFF9F0] text-sm text-[#1E7A46]">
              Thank you — your message has been recorded in this browser’s demo contact log.
            </div>
          )}

          {error && (
            <div className="mb-5 p-3 border border-[#B01E3A]/40 bg-[#FFF9F0] text-sm text-[#B01E3A]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Mobile Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm tabular-nums focus:outline-none focus:border-[#E06D06]"
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
              >
                <option>Table / Family Dining</option>
                <option>Bulk Thali / Catering</option>
                <option>Railway Takeaway Parcel</option>
                <option>Feedback</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2F111A] mb-1.5">Message</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#E8B785] text-sm focus:outline-none focus:border-[#E06D06]"
                placeholder="Share your preferred timing, group size, or meal question..."
              />
            </div>

            <button
              type="submit"
              className="px-7 py-3 bg-[#7A1230] text-[#FFF9F0] text-sm font-semibold hover:bg-[#540A22] transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Interactive Brand Story Game right after Contact Number */}
      <div className="mb-14">
        <ThaliBuilderGame />
      </div>

      {/* Responsive Google Maps Embed */}
      <div className="border border-[#F1C99B] bg-[#FFEED8]">
        <div className="px-6 py-4 border-b border-[#F1C99B] flex flex-wrap items-center justify-between gap-3 bg-[#FFF9F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#7A1230]">Map Location</h2>
            <p className="text-xs text-[#6E4350]">{config.address}</p>
          </div>
          <a
            href={config.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#E06D06] hover:underline"
          >
            Open in Google Maps
          </a>
        </div>
        <iframe
          title="Pakwaan Kathiyawadi Restaurant Google Map"
          src={config.mapsEmbedUrl}
          className="w-full h-[420px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
