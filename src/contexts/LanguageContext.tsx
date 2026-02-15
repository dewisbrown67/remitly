import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

export type Language = "English" | "Hindi" | "Spanish"

const LANGUAGES: Language[] = ["English", "Hindi", "Spanish"]

const translations: Record<
  Language,
  Record<string, string>
> = {
  English: {
    sendMoney: "Send money",
    transferHistory: "Transfer history",
    referFriends: "Refer friends",
    welcome: "Welcome",
    english: "English",
    hindi: "Hindi",
    spanish: "Spanish",
    dashboard: "Dashboard",
    trackTransfer: "Track transfer",
    help: "Help",
    signOut: "Sign out",
    newCustomerOffer: "New customer offer",
    newCustomerOfferDesc: "Get started now with a special offer on your first transfer.",
    sendWorryFree: "Send worry-free",
    sendWorryFreeDesc: "Need to change details? You can edit active transfers here in the app.",
    getStarted: "Get started",
    exchangeRate: "Exchange rate",
    sendingTo: "Sending to",
    sendMoneyBtn: "Send money",
    moreCountries: "More countries...",
    recentContacts: "Recent contacts",
    viewAll: "View all",
    newContact: "New contact",
  },
  Hindi: {
    sendMoney: "पैसे भेजें",
    transferHistory: "ट्रांसफर इतिहास",
    referFriends: "दोस्तों को भेजें",
    welcome: "स्वागत है",
    english: "अंग्रेज़ी",
    hindi: "हिंदी",
    spanish: "स्पैनिश",
    dashboard: "डैशबोर्ड",
    trackTransfer: "ट्रैक ट्रांसफर",
    help: "सहायता",
    signOut: "साइन आउट",
    newCustomerOffer: "नए ग्राहक का ऑफर",
    newCustomerOfferDesc: "अपने पहले ट्रांसफर पर विशेष ऑफर के साथ शुरू करें।",
    sendWorryFree: "बिना चिंता भेजें",
    sendWorryFreeDesc: "विवरण बदलने की जरूरत है? आप ऐप में यहां सक्रिय ट्रांसफर संपादित कर सकते हैं।",
    getStarted: "शुरू करें",
    exchangeRate: "विनिमय दर",
    sendingTo: "भेज रहे हैं",
    sendMoneyBtn: "पैसे भेजें",
    moreCountries: "और देश...",
    recentContacts: "हाल के संपर्क",
    viewAll: "सभी देखें",
    newContact: "नया संपर्क",
  },
  Spanish: {
    sendMoney: "Enviar dinero",
    transferHistory: "Historial de transferencias",
    referFriends: "Referir amigos",
    welcome: "Bienvenido",
    english: "Inglés",
    hindi: "Hindi",
    spanish: "Español",
    dashboard: "Panel",
    trackTransfer: "Rastrear transferencia",
    help: "Ayuda",
    signOut: "Cerrar sesión",
    newCustomerOffer: "Oferta para nuevos clientes",
    newCustomerOfferDesc: "Comienza ahora con una oferta especial en tu primera transferencia.",
    sendWorryFree: "Envía sin preocupaciones",
    sendWorryFreeDesc: "¿Necesitas cambiar detalles? Puedes editar transferencias activas aquí en la app.",
    getStarted: "Comenzar",
    exchangeRate: "Tipo de cambio",
    sendingTo: "Enviando a",
    sendMoneyBtn: "Enviar dinero",
    moreCountries: "Más países...",
    recentContacts: "Contactos recientes",
    viewAll: "Ver todo",
    newContact: "Nuevo contacto",
  },
}

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) return null
  return ctx
}

interface LanguageProviderProps {
  children: ReactNode
}

const STORAGE_KEY = "remit-language"

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Language | null
      return stored && LANGUAGES.includes(stored) ? stored : "English"
    } catch {
      return "English"
    }
  })

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem(STORAGE_KEY, lang)
  }, [])

  useEffect(() => {
    document.documentElement.lang =
      language === "Hindi" ? "hi" : language === "Spanish" ? "es" : "en"
  }, [language])

  const t = useCallback(
    (key: string) => translations[language]?.[key] ?? translations.English[key] ?? key,
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export { LANGUAGES }
