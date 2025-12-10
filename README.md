# CV Online

Curriculum Vitae Online - Página web personal con CV detallado, portafolio de proyectos, habilidades técnicas y formulario de contacto integrado con HubSpot.

## 🚀 Sitio Web

- **URL**: https://cv-leogaleano.vercel.app/
- **Estado**: 🟢 En línea
- **Repositorio**: Privado en GitHub

## 📋 Características

### Secciones del CV
- ✅ Perfil Profesional
- ✅ Experiencia Laboral
- ✅ Proyectos Destacados
- ✅ Formación Académica
- ✅ Formación Complementaria
- ✅ Idiomas
- ✅ Objetivo Profesional
- ✅ Habilidades Profesionales
- ✅ Skills (Hard & Soft)
- ✅ Contacto

### Tecnología
- **Framework**: Astro
- **Estilos**: Tailwind CSS
- **Build**: Vite
- **Despliegue**: Netlify
- **Versionado**: Git + GitHub

### Funcionalidades
- 🎨 Diseño Glassmorphism responsivo
- 🌓 Modo oscuro optimizado
- 📱 Compatible con desktop, tablet y mobile
- 🔒 Consentimiento GDPR para cookies
- 📧 Formulario de contacto integrado con HubSpot
- 📊 Tracking con Google Analytics 4
- 🤖 SEO optimizado (robots.txt, sitemap.xml)
- ⚡ Rendimiento optimizado

## 📂 Estructura del Proyecto

```
cv-online/
├── src/
│   ├── components/        # Componentes Astro
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── ContactForm.astro
│   │   ├── ConsentBanner.astro
│   │   └── sections/      # Secciones del CV
│   ├── layouts/           # Layouts
│   │   └── Layout.astro
│   ├── styles/            # CSS global y específico
│   └── utils/             # Utilidades
│       ├── consentValidator.ts
│       ├── hubspot-tracking.ts
│       └── browserDetect.ts
├── public/                # Archivos estáticos
│   ├── robots.txt
│   └── sitemap.xml
├── astro.config.mjs
├── tailwind.config.cjs
├── postcss.config.cjs
├── package.json
├── .env.example           # Variables de entorno ejemplo
└── netlify.toml           # Configuración Netlify
```

## 🛠️ Instalación Local

### Requisitos
- Node.js 18+
- npm 9+

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/LeoMartinK/cv-online.git
   cd cv-online
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   - Copiar `.env.example` a `.env.local`
   - Agregar las credenciales de HubSpot (Portal ID y Form ID)
   - (Opcional) Agregar ID de Google Analytics

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```
   Acceder a `http://localhost:3000`

5. **Build para producción**
   ```bash
   npm run build
   ```

6. **Preview de producción**
   ```bash
   npm run preview
   ```

## 🌐 Despliegue en Netlify

1. Conectar repositorio GitHub a Netlify
2. Configurar variables de entorno en Netlify:
   - `VITE_HUBSPOT_PORTAL_ID=46678221`
   - `VITE_HUBSPOT_FORM_ID=4abb3faf-f218-4fa0-888c-92d359a5fc14`
   - (Opcional) `VITE_GA_ID=<your-google-analytics-id>`
3. Build command: `npm run build`
4. Publish directory: `dist`

## 📝 Variables de Entorno

Referencia de `.env.example`:

```env
# HubSpot Configuration
VITE_HUBSPOT_PORTAL_ID=46678221
VITE_HUBSPOT_FORM_ID=4abb3faf-f218-4fa0-888c-92d359a5fc14

# Google Analytics (opcional)
# VITE_GA_ID=G_XXXXXXXXXXXXXXX

# Site URL
VITE_SITE_URL=https://cv-leogaleano.vercel.app
```

## 🎨 Diseño

- **Paleta de colores**: Violetas y azules con glassmorphism
- **Tipografía**: Sistema de escalas responsivas
- **Breakpoints**: Mobile (<768px), Tablet (768-1023px), Desktop (≥1024px)
- **Animaciones**: Suaves transiciones y efectos hover
- **Accesibilidad**: ARIA labels y navegación por teclado

## 📊 SEO

- ✅ Meta tags optimizados
- ✅ robots.txt configurado
- ✅ sitemap.xml generado
- ✅ Open Graph tags
- ✅ Estructura semántica HTML
- ✅ URLs amigables

## 🔐 Seguridad y Privacidad

- ✅ Consentimiento GDPR para cookies
- ✅ Enlaces a política de privacidad
- ✅ Variables sensibles en `.env.local` (no en repo)
- ✅ HTTPS en producción
- ✅ Headers de seguridad configurados

## 📱 Dispositivos Soportados

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablet (iPad, Android tablets)
- ✅ Mobile (iPhone, Android)
- ✅ iOS Safari (con scroll lock especial)

## 📞 Contacto y Soporte

Para cambios en el contenido del CV:
1. Editar archivos de componentes en `src/components/sections/`
2. Realizar commit y push a main
3. Netlify desplegará automáticamente

## 📄 Licencia

Proyecto privado de [YOUR_NAME] © 2024

## 🔗 Links Relacionados

- [Portafolio Principal](https://leogaleano.vercel.app/)
- [Política de Privacidad](https://leogaleano.vercel.app/privacidad)

---

**Última actualización**: 2024

**Estado**: ✅ Activo y en mantenimiento
