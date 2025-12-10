/**
 * HubSpot Tracking Utilities - Adaptado para Astro
 * Enhanced tracking and analytics helpers for better form submission data
 */

export interface FormData {
  email: string
  firstName: string
  lastName: string
  phone?: string
  otherContact?: string
  message: string
}

export interface PageContext {
  pageUri: string
  pageName: string
  pageId: string
  canonicalUrl: string
  referrer: string
  userAgent: string
  timestamp: number
  domain: string
  path: string
  search: string
  hash: string
  screenResolution: string
  viewport: string
  language: string
  timezone: string
  loadTime: number | null
}

export interface HubSpotPayload {
  fields: Array<{ name: string; value: string }>
  context: Record<string, any>
  legalConsentOptions?: Record<string, any>
}

/**
 * Get HubSpot tracking cookie (hubspotutk)
 * This cookie is used to associate form submissions with existing contacts
 */
export const getHubSpotTrackingCookie = (): string | null => {
  if (typeof document === 'undefined') return null

  const cookieName = 'hubspotutk'
  const cookies = document.cookie.split(';')

  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === cookieName) {
      return decodeURIComponent(value)
    }
  }
  return null
}

/**
 * Get user's IP address from external service
 * Multiple fallback services for reliability
 */
export const getUserIP = async (): Promise<string | null> => {
  const ipServices = [
    'https://api.ipify.org?format=json',
    'https://ipapi.co/json/',
    'https://api.myip.com'
  ]

  for (const service of ipServices) {
    try {
      const response = await fetch(service, {
        headers: { 'Accept': 'application/json' }
      })
      
      if (!response.ok) continue

      const data = await response.json() as any

      // Handle different response formats
      if (data.ip) return data.ip
      if (data.query) return data.query // ipapi.co format

    } catch (error) {
      console.warn(`Failed to fetch IP from ${service}:`, error)
      continue
    }
  }

  console.warn('Could not fetch IP address from any service')
  return null
}

/**
 * Generate comprehensive page context for analytics
 */
export const getPageContext = (): PageContext => {
  if (typeof window === 'undefined') {
    return {
      pageUri: '',
      pageName: 'Leo Galeano - CV Online',
      pageId: '',
      canonicalUrl: '',
      referrer: '',
      userAgent: '',
      timestamp: Date.now(),
      domain: '',
      path: '',
      search: '',
      hash: '',
      screenResolution: '',
      viewport: '',
      language: '',
      timezone: '',
      loadTime: null
    }
  }

  const url = new URL(window.location.href)

  return {
    pageUri: window.location.href,
    pageName: document.title || 'Leo Galeano - CV Online',
    pageId: window.location.pathname,
    canonicalUrl:
      document.querySelector('link[rel="canonical"]')?.getAttribute('href') ||
      window.location.href,
    referrer: document.referrer || '',
    userAgent: navigator.userAgent || '',
    timestamp: Date.now(),

    // URL components
    domain: url.hostname,
    path: url.pathname,
    search: url.search,
    hash: url.hash,

    // Screen info
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,

    // Browser info
    language: navigator.language || 'unknown',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown',

    // Performance data (if available)
    loadTime: performance.now ? Math.round(performance.now()) : null
  }
}

/**
 * Create HubSpot form payload with enhanced tracking
 */
export const createHubSpotPayload = async (
  formData: FormData,
  options: {
    portalId?: string
    formId?: string
    source?: string
    version?: string
  } = {}
): Promise<HubSpotPayload> => {
  const {
    portalId = '46678221',
    formId = '4abb3faf-f218-4fa0-888c-92d359a5fc14',
    source = 'cv_online_contact_form',
    version = '2.1'
  } = options

  // Get tracking data
  const [userIP, hutk] = await Promise.all([
    getUserIP(),
    Promise.resolve(getHubSpotTrackingCookie())
  ])

  const pageContext = getPageContext()

  const payload: HubSpotPayload = {
    fields: [
      { name: 'email', value: formData.email },
      { name: 'firstname', value: formData.firstName },
      { name: 'lastname', value: formData.lastName },
      { name: 'phone', value: formData.phone || '' },
      { name: 'other_contact_method', value: formData.otherContact || '' },
      { name: 'message', value: formData.message }
    ],

    context: {
      // Page tracking
      pageUri: pageContext.pageUri,
      pageName: pageContext.pageName,
      pageId: pageContext.pageId,

      // User tracking
      ipAddress: userIP,
      hutk: hutk,

      // Browser context
      referrer: pageContext.referrer
    },

    // GDPR compliance
    legalConsentOptions: {
      consent: {
        consentToProcess: true,
        text: 'I agree to allow Leo Galeano to store and process my personal data.',
        communications: [
          {
            value: true,
            subscriptionTypeId: 999,
            text: 'I agree to receive marketing communications from Leo Galeano.'
          }
        ]
      }
    }
  }

  return payload
}

/**
 * Submit form to HubSpot with error handling and retries
 */
export const submitToHubSpot = async (
  formData: FormData,
  options: {
    maxRetries?: number
    retryDelay?: number
    portalId?: string
    formId?: string
    region?: string
  } = {}
): Promise<any> => {
  const {
    maxRetries = 2,
    retryDelay = 1000,
    portalId = '46678221',
    formId = '4abb3faf-f218-4fa0-888c-92d359a5fc14',
    region = 'na1'
  } = options

  const payload = await createHubSpotPayload(formData, {
    portalId,
    formId,
    source: 'cv_online_contact_form'
  })

  // Construye el endpoint con región
  const apiDomain = `api-${region}.hsforms.com`
  const hubspotUrl = `https://${apiDomain}/submissions/v3/integration/submit/${portalId}/${formId}`

  let lastError: Error | null = null

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(
        hubspotUrl,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'User-Agent': typeof navigator !== 'undefined' ? navigator.userAgent : ''
          },
          body: JSON.stringify(payload)
        }
      )

      if (!response.ok) {
        const errorText = await response.text().catch(() => '')
        throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`)
      }

      // CORRECCIÓN: Capturar la respuesta en una variable
      const result = await response.json()
      return result

    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)))
      }
    }
  }

  console.error('All form submission attempts failed:', lastError)
  throw lastError
}

/**
 * Track analytics events (Google Analytics, Facebook Pixel, etc.)
 */
export const trackFormEvent = (
  eventName: string,
  eventData: Record<string, any> = {}
): void => {
  if (typeof window === 'undefined') return

  // Google Analytics 4
  if (typeof (window as any).gtag !== 'undefined') {
    (window as any).gtag('event', eventName, {
      event_category: 'Contact Form',
      event_label: 'CV Online Contact',
      ...eventData
    })
  }

  // Facebook Pixel
  if (typeof (window as any).fbq !== 'undefined') {
    (window as any).fbq('track', 'Lead', eventData)
  }

  // Custom analytics logging
  console.log('Form event tracked:', { eventName, eventData, timestamp: new Date().toISOString() })
}

/**
 * Track form submission success
 */
export const trackFormSubmission = (formData: FormData): void => {
  trackFormEvent('form_submit', {
    form_type: 'contact_form',
    form_location: 'cv_online'
  })
}

/**
 * Track form error
 */
export const trackFormError = (error: Error): void => {
  trackFormEvent('form_error', {
    error: error.message,
    form_location: 'cv_online'
  })
}
