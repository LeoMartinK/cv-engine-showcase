/**
 * Browser Detection Utilities
 * iOS, Safari, and device-specific features detection
 */

export interface iOSDetectionResult {
  isIOS: boolean
  isSafari: boolean
  isChrome: boolean
  isFirefox: boolean
  version?: string
  userAgent: string
}

/**
 * Detect iOS and browser type
 */
export const detectiOS = (): iOSDetectionResult => {
  if (typeof navigator === 'undefined') {
    return {
      isIOS: false,
      isSafari: false,
      isChrome: false,
      isFirefox: false,
      userAgent: ''
    }
  }

  const ua = navigator.userAgent

  // iOS detection
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream

  // Safari detection
  const isSafari = /Safari/.test(ua) && !/Chrome/.test(ua)

  // Chrome detection
  const isChrome = /Chrome/.test(ua)

  // Firefox detection
  const isFirefox = /Firefox/.test(ua)

  // Get version
  let version = undefined
  const versionMatch = ua.match(/Version\/([\d.]+)/)
  if (versionMatch) {
    version = versionMatch[1]
  }

  return {
    isIOS,
    isSafari,
    isChrome,
    isFirefox,
    version,
    userAgent: ua
  }
}

/**
 * iOS scroll lock utility for preventing background scroll when modal is open
 * iOS 26+ safe implementation
 */
export const iosScrollLock = {
  originalOverflow: '',
  isLocked: false,

  lock: () => {
    if (typeof document === 'undefined' || iosScrollLock.isLocked) return

    try {
      // Method 1: Prevent scroll on body and html
      const html = document.documentElement
      const body = document.body

      iosScrollLock.originalOverflow = body.style.overflow
      body.style.overflow = 'hidden'
      html.style.overflow = 'hidden'

      // Method 2: Add iOS-specific classes
      applyiOSClasses()

      // Method 3: Add touch event listener to prevent scrolling
      document.addEventListener('touchmove', preventIOSScroll, { passive: false })

      iosScrollLock.isLocked = true
      console.log('[iosScrollLock] Locked')
    } catch (error) {
      console.warn('[iosScrollLock] Lock error:', error)
    }
  },

  unlock: () => {
    if (typeof document === 'undefined' || !iosScrollLock.isLocked) return

    try {
      const body = document.body
      const html = document.documentElement

      body.style.overflow = iosScrollLock.originalOverflow
      html.style.overflow = 'auto'

      document.removeEventListener('touchmove', preventIOSScroll)

      // Remove iOS classes
      removeIOSClasses()

      iosScrollLock.isLocked = false
      console.log('[iosScrollLock] Unlocked')
    } catch (error) {
      console.warn('[iosScrollLock] Unlock error:', error)
    }
  }
}

/**
 * Prevent iOS scroll
 */
export const preventIOSScroll = (e: TouchEvent) => {
  // Allow scroll inside specific elements
  const target = e.target as HTMLElement
  const allowScroll = target?.closest('.consent-content, .modal-content, [data-scrollable]')

  if (!allowScroll) {
    e.preventDefault()
  }
}

/**
 * Apply iOS-specific classes
 */
export const applyiOSClasses = () => {
  if (typeof document === 'undefined') return

  const { isIOS } = detectiOS()
  if (isIOS) {
    document.documentElement.classList.add('is-ios')
    document.body.classList.add('is-ios')
  }
}

/**
 * Remove iOS-specific classes
 */
export const removeIOSClasses = () => {
  if (typeof document === 'undefined') return

  document.documentElement.classList.remove('is-ios')
  document.body.classList.remove('is-ios')
}

/**
 * Safe localStorage wrapper
 */
export const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof localStorage === 'undefined') return null
      return localStorage.getItem(key)
    } catch (error) {
      console.warn(`[safeLocalStorage] Failed to get "${key}":`, error)
      return null
    }
  },

  setItem: (key: string, value: string): boolean => {
    try {
      if (typeof localStorage === 'undefined') return false
      localStorage.setItem(key, value)
      return true
    } catch (error) {
      console.warn(`[safeLocalStorage] Failed to set "${key}":`, error)
      return false
    }
  },

  removeItem: (key: string): boolean => {
    try {
      if (typeof localStorage === 'undefined') return false
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.warn(`[safeLocalStorage] Failed to remove "${key}":`, error)
      return false
    }
  }
}

/**
 * Detect if device is mobile
 */
export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return false
  return window.innerWidth <= 768
}

/**
 * Get viewport size
 */
export const getViewportSize = () => {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 }
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight
  }
}
