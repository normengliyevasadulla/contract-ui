import { createI18n } from 'vue-i18n'
import uz from './uz'
import ru from './ru'
import en from './en'

const i18nFactory = () => {
  return createI18n({
    legacy: false,
    locale: localStorage.getItem('locale') || 'uz',
    fallbackLocale: 'uz',
    messages: { uz, ru, en }
  })
}

export default i18nFactory
