import { useTranslation } from 'react-i18next';

/**
 * Hook that provides locale-aware formatting utilities
 */
export function useI18n() {
  const { i18n } = useTranslation();
  const locale = i18n.language?.startsWith('zh') ? 'zh-CN' : 'en-US';

  const formatTime = (date: Date = new Date()) =>
    date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });

  const formatDateTime = (date: Date = new Date()) =>
    date.toLocaleString(locale);

  return { locale, formatTime, formatDateTime };
}
