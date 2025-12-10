import { hubspotConfig } from '../config/hubspot-config'

// Obtener IP del usuario desde servicios externos
export const getUserIP = async (): Promise<string | null> => {
  const services = [
    'https://api.ipify.org?format=json',
    'https://ipapi.co/json/',
    'https://api.myip.com'
  ]
  
  for (const service of services) {
    try {
      const response = await fetch(service, {
        headers: { 'Accept': 'application/json' }
      })
      
      if (!response.ok) continue
      
      const data = await response.json() as any
      
      // Manejar diferentes formatos de respuesta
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

// Obtener cookie de HubSpot (hutk)
export const getHubSpotCookie = (): string | null => {
  if (typeof document === 'undefined') return null
  
  try {
    // Método 1: Búsqueda directa en document.cookie
    const cookies = document.cookie.split(';')
    for (const cookie of cookies) {
      const [name, value] = cookie.trim().split('=')
      if (name === 'hubspotutk') {
        console.log('HubSpot cookie found:', value.substring(0, 10) + '...')
        return decodeURIComponent(value)
      }
    }
    
    // Método 2: Alternativa con regex
    const match = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]*)/)
    if (match) {
      console.log('HubSpot cookie found via regex:', match[1].substring(0, 10) + '...')
      return decodeURIComponent(match[1])
    }
    
    console.log('HubSpot cookie not found')
    return null
  } catch (error) {
    console.error('Error reading HubSpot cookie:', error)
    return null
  }
}

// Interfaz para datos del formulario
export interface ContactFormData {
  email: string
  firstName: string
  lastName: string
  phone: string
  otherContact: string
  message: string
}

// Enviar datos a HubSpot Forms API
export const submitToHubSpot = async (data: ContactFormData): Promise<any> => {
  // Obtener IP y cookie de rastreo
  const [userIP, hutk] = await Promise.all([
    getUserIP(),
    Promise.resolve(getHubSpotCookie())
  ])

  console.log('Submission data:', {
    hasIP: !!userIP,
    hasHutk: !!hutk,
    hutkLength: hutk ? hutk.length : 0
  })

  // Construir payload siguiendo la API de HubSpot
  const payload: any = {
    fields: [
      { name: 'email', value: data.email },
      { name: 'firstname', value: data.firstName },
      { name: 'lastname', value: data.lastName },
      { name: 'phone', value: data.phone },
      { name: 'other_contact_method', value: data.otherContact },
      { name: 'message', value: data.message },
    ],
    context: {
      pageUri: typeof window !== 'undefined' ? window.location.href : '',
      pageName: typeof document !== 'undefined' ? document.title : 'Leo Galeano - CV Online'
    }
  }

  // Agregar campos opcionales solo si existen
  if (userIP) {
    payload.context.ipAddress = userIP
  }
  if (hutk) {
    payload.context.hutk = hutk
  }

  console.log('Sending payload to HubSpot:', JSON.stringify(payload, null, 2))

  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${hubspotConfig.portalId}/${hubspotConfig.formId}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    }
  )

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(`HubSpot forms error: ${response.status} - ${errorText || response.statusText}`)
  }
  
  return response.json()
}

// Tracking de eventos con Google Analytics
export const trackFormSubmission = (eventName: string = 'form_submit') => {
  if (typeof window !== 'undefined' && typeof (window as any).gtag !== 'undefined') {
    (window as any).gtag('event', eventName, {
      event_category: 'Contact',
      event_label: 'CV Contact Form',
      value: 1
    })
  }
}
