/**
 * Consent & Privacy Validator for CV Online
 * Manages user consent for cookies, tracking and privacy policy
 */

export interface ConsentData {
  privacy: boolean
  cookies: boolean
  timestamp: number
  version: string
}

const CONSENT_KEY = 'cv_online_consent'
const CONSENT_VERSION = '1.0'
const CONSENT_EXPIRY = 30 * 24 * 60 * 60 * 1000 // 30 days in milliseconds

/**
 * Get current consent status from localStorage
 */
export const getConsentStatus = (): ConsentData | null => {
  if (typeof localStorage === 'undefined') return null

  try {
    const storedConsent = localStorage.getItem(CONSENT_KEY)
    if (!storedConsent) return null

    const consent = JSON.parse(storedConsent) as ConsentData
    
    // Check if consent has expired
    if (Date.now() - consent.timestamp > CONSENT_EXPIRY) {
      clearConsent()
      return null
    }

    // Check if consent version matches
    if (consent.version !== CONSENT_VERSION) {
      clearConsent()
      return null
    }

    return consent
  } catch (error) {
    console.error('Error reading consent status:', error)
    return null
  }
}

/**
 * Get consent date
 */
export const getConsentDate = (): Date | null => {
  const consent = getConsentStatus()
  if (!consent) return null
  return new Date(consent.timestamp)
}

/**
 * Check if user has accepted privacy policy
 */
export const hasPrivacyConsent = (): boolean => {
  const consent = getConsentStatus()
  return consent?.privacy === true
}

/**
 * Check if user has accepted cookies
 */
export const hasCookieConsent = (): boolean => {
  const consent = getConsentStatus()
  return consent?.cookies === true
}

/**
 * Check if user has accepted both privacy and cookies
 */
export const hasFullConsent = (): boolean => {
  return hasPrivacyConsent() && hasCookieConsent()
}

/**
 * Save consent to localStorage
 */
export const saveConsent = (privacy: boolean, cookies: boolean): void => {
  if (typeof localStorage === 'undefined') return

  try {
    const consentData: ConsentData = {
      privacy,
      cookies,
      timestamp: Date.now(),
      version: CONSENT_VERSION
    }

    localStorage.setItem(CONSENT_KEY, JSON.stringify(consentData))
    console.log('Consent saved:', { privacy, cookies })
  } catch (error) {
    console.error('Error saving consent:', error)
  }
}

/**
 * Clear consent from localStorage
 */
export const clearConsent = (): void => {
  if (typeof localStorage === 'undefined') return

  try {
    localStorage.removeItem(CONSENT_KEY)
    console.log('Consent cleared')
  } catch (error) {
    console.error('Error clearing consent:', error)
  }
}

/**
 * Determine if consent banner should be shown
 */
export const shouldShowConsentBanner = (): boolean => {
  return !hasFullConsent()
}

/**
 * Validate form consent before submission
 * Used in ContactForm
 */
export const validateFormConsent = (): { valid: boolean; message?: string } => {
  const privacyConsent = hasPrivacyConsent()
  const cookieConsent = hasCookieConsent()

  if (!privacyConsent && !cookieConsent) {
    return {
      valid: false,
      message: '⚠️ Por favor, acepta nuestra Política de Privacidad y el uso de cookies para poder contactarte.'
    }
  }

  if (!privacyConsent) {
    return {
      valid: false,
      message: '⚠️ Por favor, acepta nuestra Política de Privacidad para poder procesar tu solicitud.'
    }
  }

  if (!cookieConsent) {
    return {
      valid: false,
      message: '⚠️ Por favor, acepta el uso de cookies para poder contactarte.'
    }
  }

  return { valid: true }
}

/**
 * Track consent acceptance with analytics
 */
export const trackConsentAcceptance = (source: string = 'banner'): void => {
  if (typeof window !== 'undefined' && typeof (window as any).gtag !== 'undefined') {
    (window as any).gtag('event', 'consent_accepted', {
      event_category: 'Engagement',
      event_label: 'Privacy & Cookies Consent',
      source: source,
      timestamp: new Date().toISOString()
    })
  }
}

/**
 * Get consent summary for debugging
 */
export const getConsentSummary = (): string => {
  const consent = getConsentStatus()
  if (!consent) return 'No consent data stored'

  const date = new Date(consent.timestamp)
  return `Consent (v${consent.version}): Privacy=${consent.privacy}, Cookies=${consent.cookies}, Date=${date.toLocaleString()}`
}
