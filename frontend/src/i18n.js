import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import te from './locales/te.json'
import hi from './locales/hi.json'
import recovery from './locales/recovery.json'
import study from './locales/test-study.json'
import studyMore from './locales/test-study-more.json'

export const LANGUAGES = ['en', 'te', 'hi']

const saved = sessionStorage.getItem('lang')

i18n.use(initReactI18next).init({
  resources: Object.fromEntries(Object.entries({ en, te, hi }).map(([lang, base]) => [lang, {
    translation: { ...base, recovery: recovery[lang], study: { ...study[lang], ...studyMore[lang] }, errors: { ...base.errors, ...recovery[lang].errors } },
  }])),
  lng: LANGUAGES.includes(saved) ? saved : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

// Keep <html lang> in step so the right font (Telugu / Devanagari) is used.
function applyLang(lng) {
  document.documentElement.lang = lng
  sessionStorage.setItem('lang', lng)
}
applyLang(i18n.language)
i18n.on('languageChanged', applyLang)

export default i18n
