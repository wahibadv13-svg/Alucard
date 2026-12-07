import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  DESIGNER_PROFILE,
  getCategoryTabs,
  type DisciplineCategory,
} from '../data/portfolioData';
import type { LanguageCode, UITranslations } from '../data/translations';

interface ProjectInquiryDrawerProps {
  isOpen: boolean;
  initialDiscipline?: string;
  lang: LanguageCode;
  t: UITranslations['drawer'];
  onClose: () => void;
}

export function ProjectInquiryDrawer({
  isOpen,
  initialDiscipline,
  lang,
  t,
  onClose,
}: ProjectInquiryDrawerProps) {
  const disciplineTabs = getCategoryTabs(lang).filter(
    (tab): tab is { id: Exclude<DisciplineCategory, 'all'>; label: string } => tab.id !== 'all',
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>(['brand-identity']);
  const [timeline, setTimeline] = useState(t.timelines[0]);
  const [brief, setBrief] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTimeline(t.timelines[0]);
  }, [lang, t.timelines]);

  useEffect(() => {
    if (
      initialDiscipline &&
      disciplineTabs.some((tab) => tab.id === initialDiscipline)
    ) {
      setSelectedDisciplines([initialDiscipline]);
    }
  }, [initialDiscipline]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleDiscipline = (id: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((entry) => entry !== id)
          : prev
        : [...prev, id],
    );
  };

  const selectedLabels = selectedDisciplines
    .map((id) => disciplineTabs.find((tab) => tab.id === id)?.label ?? id)
    .join(', ');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setErrorMessage(t.validationError);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage(t.validationError);
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setOrganization('');
    setBrief('');
    setErrorMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 dark:bg-[#04060A]/80 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg h-full bg-white dark:bg-[#0D121B] border-s border-slate-200 dark:border-[#1E293B] flex flex-col text-slate-900 dark:text-[#F1F5F9]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 dark:border-[#1E293B]">
          <div>
            <p className="font-mono text-[11px] text-[#0284C7] dark:text-[#06B6D4]">
              {t.kicker}
            </p>
            <h2
              id="inquiry-drawer-title"
              className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9]"
            >
              {t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#131B29] text-slate-900 dark:text-[#F1F5F9] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/60 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submitted ? (
            <div className="h-full flex flex-col justify-between py-6 space-y-6">
              <div className="space-y-4">
                <div className="w-10 h-10 bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                  {t.successTitle}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {t.successTextPrefix} {name}. {t.successTextMid}{' '}
                  <span className="text-slate-900 dark:text-[#F1F5F9] font-medium">
                    {selectedLabels}
                  </span>{' '}
                  {t.successTextEnd}{' '}
                  <span className="text-slate-900 dark:text-[#F1F5F9] font-medium">{email}</span>.
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-[#1E293B] pt-6 space-y-3">
                <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                  {t.summaryLabel}
                </div>
                <div className="text-sm text-slate-900 dark:text-[#F1F5F9]">
                  {organization ? `${organization} · ` : ''}
                  {timeline}
                </div>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full py-3 px-4 text-xs font-medium bg-slate-900 dark:bg-[#F1F5F9] text-white dark:text-[#07090E] hover:bg-[#0284C7] dark:hover:bg-[#06B6D4] transition-colors cursor-pointer"
                >
                  {t.returnBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-900 dark:text-[#F1F5F9]">
                  {t.scopeLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {disciplineTabs.map((option) => {
                    const active = selectedDisciplines.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => toggleDiscipline(option.id)}
                        className={`px-3 py-2.5 text-xs font-medium text-start border transition-colors cursor-pointer whitespace-nowrap truncate ${
                          active
                            ? 'bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] border-[#0284C7] dark:border-[#06B6D4]'
                            : 'bg-slate-50 dark:bg-[#131B29] text-slate-600 dark:text-[#94A3B8] border-slate-200 dark:border-[#1E293B] hover:border-[#0284C7] dark:hover:border-[#06B6D4]/50 hover:text-slate-900 dark:hover:text-[#F1F5F9]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-slate-900 dark:text-[#F1F5F9]"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Omar Hassan"
                    className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#0284C7] dark:focus:border-[#06B6D4]"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-slate-900 dark:text-[#F1F5F9]"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="omar@company.com"
                    className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#0284C7] dark:focus:border-[#06B6D4]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-org"
                    className="block text-xs font-medium text-slate-900 dark:text-[#F1F5F9]"
                  >
                    {t.orgLabel}
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={organization}
                    onChange={(event) => setOrganization(event.target.value)}
                    placeholder={t.orgPlaceholder}
                    className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#0284C7] dark:focus:border-[#06B6D4]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-timeline"
                    className="block text-xs font-medium text-slate-900 dark:text-[#F1F5F9]"
                  >
                    {t.timelineLabel}
                  </label>
                  <select
                    id="inquiry-timeline"
                    value={timeline}
                    onChange={(event) => setTimeline(event.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] focus:outline-none focus:border-[#0284C7] dark:focus:border-[#06B6D4]"
                  >
                    {t.timelines.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-brief"
                  className="block text-xs font-medium text-slate-900 dark:text-[#F1F5F9]"
                >
                  {t.briefLabel}
                </label>
                <textarea
                  id="inquiry-brief"
                  rows={5}
                  value={brief}
                  onChange={(event) => setBrief(event.target.value)}
                  placeholder={t.briefPlaceholder}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-[#07090E] border border-slate-200 dark:border-[#1E293B] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#0284C7] dark:focus:border-[#06B6D4] resize-none"
                  required
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-medium text-amber-600 dark:text-[#F59E0B]">
                  {errorMessage}
                </p>
              )}

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="w-full py-3 px-4 text-xs font-medium bg-[#0284C7] dark:bg-[#06B6D4] text-white dark:text-[#07090E] hover:bg-[#0369A1] dark:hover:bg-[#0891B2] dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t.submit}
                </button>
                <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] text-center" dir="ltr">
                  {DESIGNER_PROFILE.email} · {DESIGNER_PROFILE.phone}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
