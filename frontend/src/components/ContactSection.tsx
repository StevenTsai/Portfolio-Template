import { useState } from 'react';
import { Mail, MapPin, Clock, Phone, QrCode, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ContactSectionProps {
  onOpenAICopilot: () => void;
}

export default function ContactSection({ onOpenAICopilot }: ContactSectionProps) {
  const { t } = useTranslation(['contact']);
  const [qrPreview, setQrPreview] = useState(false);

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#13131b]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="text-[10px] font-mono font-medium tracking-widest text-secondary uppercase">
                {t('contact:badge')}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white leading-tight">
              {t('contact:title')}
            </h2>
            <p className="text-sm text-on-surface-variant font-sans font-light leading-relaxed">
              {t('contact:description')}
            </p>
          </div>

          {/* Contact Cards */}
          <div className="space-y-4 font-mono text-xs text-outline">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-white font-medium">{t('contact:location.title')}</div>
                <div className="text-[11px] leading-relaxed">{t('contact:location.desc')}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-[#4cd7f6]/10 flex items-center justify-center text-[#4cd7f6]">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-white font-medium">{t('contact:timezone.title')}</div>
                <div className="text-[11px] leading-relaxed">{t('contact:timezone.desc')}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-[#ffb783]/10 flex items-center justify-center text-[#ffb783]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-white font-medium">{t('contact:email.title')}</div>
                <div className="text-[11px] leading-relaxed">{t('contact:email.desc')}</div>
              </div>
            </div>

            <a href={t('contact:phone.href')} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-white font-medium">{t('contact:phone.title')}</div>
                <div className="text-[11px] leading-relaxed">{t('contact:phone.desc')}</div>
              </div>
            </a>

            {/* WeChat QR Code — click to preview full size */}
            <button
              onClick={() => setQrPreview(true)}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors cursor-pointer text-left"
              aria-label={t('contact:wechat.title')}
            >
              <div className="w-8 h-8 rounded-lg bg-[#07c160]/10 flex items-center justify-center text-[#07c160]">
                <QrCode className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-white font-medium">{t('contact:wechat.title')}</div>
                <div className="text-[11px] leading-relaxed">{t('contact:wechat.desc')}</div>
              </div>
              <div className="w-16 h-16 rounded-lg bg-white/5 border border-dashed border-white/10 flex items-center justify-center shrink-0">
                <img
                  src="/assets/wechat-qr.svg"
                  alt={t('contact:wechat.alt')}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden text-[8px] text-outline text-center">{t('contact:wechat.title')}<br/>—</div>
              </div>
            </button>

            {/* QR Code Preview Modal */}
            {qrPreview && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
                onClick={() => setQrPreview(false)}
              >
                <div
                  className="relative bg-[#1a1a24] rounded-2xl p-6 border border-white/10 shadow-2xl max-w-xs w-full mx-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setQrPreview(false)}
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-outline hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="text-center space-y-4">
                    <div className="w-56 h-56 mx-auto rounded-xl bg-white p-3">
                      <img
                        src="/assets/wechat-qr.svg"
                        alt={t('contact:wechat.alt')}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-xs text-on-surface-variant font-sans">{t('contact:wechat.previewHint')}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Call Out Teaser */}
          <div className="p-5 rounded-2xl bg-gradient-to-tr from-primary/5 to-secondary/5 border border-white/10 space-y-3.5">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-tight flex items-baseline gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              {t('contact:aiPrompt.title')}
            </h4>
            <p className="text-[11px] text-on-surface-variant font-sans font-light leading-relaxed">
              {t('contact:aiPrompt.desc')}
            </p>
            <button
              onClick={onOpenAICopilot}
              className="text-[11px] font-mono text-secondary hover:text-[#4cd7f6] underline flex items-center gap-1 cursor-pointer"
            >
              {t('contact:aiPrompt.button')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
