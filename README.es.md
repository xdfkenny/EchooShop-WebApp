# Portal de Clientes Echoo - Sistema ERP UName

<p align="center">
  <a href="https://nuxt.com/" target="blank"><img src="https://nuxt.com/assets/design-kit/logo/icon-green.svg" width="120" alt="Nuxt Logo" /></a>
</p>

<p align="center">
  Una aplicación web moderna de portal de clientes construida con <a href="https://nuxt.com/" target="_blank">Nuxt.js</a> para el sistema ERP UName.
</p>

---

**📖 Idioma**: [Español](README.es.md) | [English](README.en.md) | [中文](README.zh.md)

---

## 📋 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Características Principales](#características-principales)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Arquitectura del Sistema](#arquitectura-del-sistema)
- [Guía Rápida](#guía-rápida)
- [Configuración](#configuración)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Guía de Desarrollo](#guía-de-desarrollo)
- [Despliegue](#despliegue)
- [Contribuyendo](#contribuyendo)

## 🎯 Descripción General

El Portal de Clientes Echoo es una aplicación web moderna que sirve como interfaz de cliente para el sistema ERP UName. Proporciona una experiencia de usuario fluida para la gestión de productos, pedidos, cuentas y más, con soporte multi-monedas y un diseño responsivo.

### Características Clave

- 🛒 **Portal de Compras** - Catálogo de productos con carrito de compras integrado
- 💱 **Soporte Multi-monedas** - Conversión en tiempo real y selección de moneda
- 📱 **Diseño Responsivo** - Experiencia optimizada para móviles y escritorio
- 🔐 **Autenticación Segura** - Sistema de login con múltiples proveedores OAuth
- 📊 **Panel de Control** - Estadísticas en tiempo real y actividad reciente
- 🛍️ **Gestión de Categorías** - Navegación intuitiva por categorías de productos
- 👤 **Gestión de Cuentas** - Perfil de usuario y configuración personalizada
- 🌙 **Modo Oscuro** - Soporte completo para temas claro y oscuro

## 🛠️ Tecnologías Utilizadas

### Framework Frontend
- **Nuxt.js 4** - Framework de aplicación web Vue.js full-stack
- **Vue 3** - Framework progresivo de JavaScript
- **TypeScript** - Tipado estático para JavaScript

### UI y Estilos
- **Vuetify** - Framework de componentes UI para Vue.js
- **Tailwind CSS** - Framework de CSS utilitario
- **@nuxt/icon** - Sistema de iconos optimizado

### Estado y Datos
- **Pinia** - Gestión de estado para Vue.js
- **@vueuse/nuxt** - Utilidades de composición Vue.js

### Autenticación
- **@sidebase/nuxt-auth** - Integración de autenticación para Nuxt
- **@auth/core** - Biblioteca de autenticación principal

### Herramientas de Desarrollo
- **@nuxtjs/device** - Detección de dispositivos
- **@nuxt/image** - Optimización de imágenes
- **Vercel Speed Insights** - Monitorización de rendimiento

## 🏗️ Características Principales

### Portal de Clientes
- **Catálogo de Productos**
  - Visualización de productos con imágenes y descripciones
  - Filtrado por categorías
  - Búsqueda de productos
  - Soporte para múltiples precios (minorista, mayorista, miembro, caja)
  - Indicadores de stock y productos nuevos

- **Carrito de Compras**
  - Añadir/eliminar productos del carrito
  - Actualización de cantidades
  - Cálculo automático de totales
  - Soporte multi-monedas

- **Gestión de Cuentas**
  - Perfil de usuario
  - Configuración de cuenta
  - Historial de pedidos
  - Direcciones de envío

### Panel Administrativo (Worker)
- **Dashboard Principal**
  - Estadísticas en tiempo tiempo real
  - Actividad reciente del sistema
  - Accesos rápidos a funciones principales
  - Estado del sistema y métricas

- **Gestión de Productos**
  - Crear y editar productos
  - Gestión de categorías
  - Control de inventario
  - Configuración de precios
  - Gestión de costos

- **Gestión de Pedidos**
  - Procesamiento de pedidos
  - Gestión de pedidos estacionados
  - Liquidación de pedidos
  - Historial de pedidos

- **Gestión de Clientes**
  - Registro y gestión de clientes
  - Historial de compras
  - Límites de crédito
  - Información de contacto

- **Gestión de Compras**
  - Gestión de proveedores
  - Órdenes de compra
  - Recepción de mercancía
  - Gestión de inventario de entrada

- **Configuración del Sistema**
  - Configuraciones globales
  - Gestión de usuarios y permisos
  - Configuración de la empresa
  - Logs de auditoría

### Funciones Técnicas
- **Sistema Multi-monedas**
  - Conversión en tiempo real
  - Selector de moneda con indicadores visuales
  - Formato de precios localizado

- **Autenticación OAuth**
  - Google OAuth
  - GitHub OAuth
  - Facebook OAuth
  - Autenticación local

- **Diseño Responsivo**
  - Mobile-first approach
  - Navegación adaptativa
  - Componentes optimizados para táctil

## 📁 Arquitectura del Sistema

### Estructura de Directorios

```
app/
├── components/              # Componentes Vue reutilizables
│   ├── BaseButton.vue      # Botón base personalizado
│   ├── CurrencySelector.vue # Selector de moneda
│   ├── EchooLogo.vue       # Logo de la aplicación
│   ├── GlobalHeader.vue    # Encabezado global
│   ├── ProductCard.vue     # Tarjeta de producto
│   ├── ProductDialog.vue   # Diálogo de producto
│   └── ThemeToggle.vue     # Interruptor de tema
├── composables/            # Composables de Vue.js
│   ├── useCart.ts         # Lógica del carrito
│   ├── useProducts.ts     # Lógica de productos
│   ├── useTheme.ts        # Lógica del tema
│   └── useUser.ts         # Lógica de usuario
├── layouts/                # Layouts de la aplicación
│   ├── admin.vue          # Layout administrativo
│   ├── auth.vue           # Layout de autenticación
│   ├── main.vue           # Layout principal para clientes
│   └── worker.vue         # Layout para trabajadores
├── pages/                  # Páginas de la aplicación
│   ├── account.vue        # Página de cuenta
│   ├── cart.vue           # Página del carrito
│   ├── home.vue           # Página de inicio
│   ├── login.vue          # Página de login
│   ├── products.vue       # Página de productos
│   └── worker/            # Páginas administrativas
├── services/              # Servicios de API
│   └── apiService.ts      # Servicio principal de API
├── stores/                # Stores de Pinia
│   ├── currencyStore.ts   # Store de moneda
│   ├── erpAuthStore.ts    # Store de autenticación ERP
│   └── serverStore.ts     # Store del servidor
└── types/                 # Definiciones de tipos TypeScript
    └── api.ts             # Tipos de la API

middleware/                 # Middleware de Nuxt
├── auth.ts                # Middleware de autenticación
└── erpAuth.ts             # Middleware de autenticación ERP

server/                     # Servidor Nuxt
└── api/                   # Rutas de la API
    ├── auth/              # Endpoints de autenticación
    └── products/          # Endpoints de productos
```

### Flujo de Autenticación

1. **Autenticación de Cliente**: Los clientes usan Nuxt Auth para acceder al portal
2. **Autenticación de Trabajadores**: Los trabajadores usan ERP Auth para el panel administrativo
3. **OAuth Integration**: Soporte para múltiples proveedores OAuth

## 🚀 Guía Rápida

### Prerrequisitos

- Node.js >= 18.0.0
- npm >= 8.0.0

### Instalación

1. **Clonar el proyecto**
   ```bash
   git clone https://github.com/xdfkenny/echoo-customer-portal-main.git
   cd echoo-customer-portal-main
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar el archivo .env con la configuración necesaria
   ```

4. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

5. **Acceder a la aplicación**
   - Portal de clientes: http://localhost:3000
   - Panel administrativo: http://localhost:3000/worker

### Configuración de Variables de Entorno

```bash
# Configuración de Autenticación
AUTH_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
FACEBOOK_CLIENT_ID=your-facebook-client-id
FACEBOOK_CLIENT_SECRET=your-facebook-client-secret

# Configuración de la Aplicación
NUXT_AUTH_ORIGIN=http://localhost:3000
AUTH_URL=http://localhost:3000/api/auth
```

## 📚 Documentación de la API

La aplicación se integra con la API del backend ERP UName:

### Endpoints Principales

#### Autenticación
- `GET /api/auth/session` - Obtener sesión actual
- `POST /api/auth/[...auth]` - Handler de autenticación Auth.js

#### Productos
- `GET /api/products` - Obtener lista de productos
- `GET /api/products/[id]` - Obtener detalles de un producto

#### Gestión de Estados

### Stores de Pinia

#### CurrencyStore
```typescript
// Manejo de monedas y conversión
const currencyStore = useCurrencyStore()
currencyStore.initialize()
currencyStore.formatAmount(amount)
```

#### ERPAuthStore
```typescript
// Autenticación de trabajadores
const erpAuth = useERPAuthStore()
erpAuth.login(credentials)
erpAuth.logout()
```

## ⚙️ Configuración

### Configuración de Nuxt

La aplicación utiliza una configuración modular de Nuxt:

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'app',
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@pinia/nuxt',
    'vuetify-nuxt-module',
    '@vueuse/nuxt',
    '@nuxtjs/device',
    '@nuxt/image',
    '@sidebase/nuxt-auth'
  ]
})
```

### Configuración de Temas

La aplicación soporta temas claro y oscuro:

```typescript
// Uso del composable useTheme
const { isDark, toggleTheme } = useTheme()
```

### Configuración de Monedas

Soporte multi-monedas con conversión en tiempo real:

```typescript
// Uso del CurrencyStore
const { currentCurrency, formatAmount } = useCurrencyStore()
```

## 🚀 Despliegue

### Construcción para Producción

```bash
npm run build
```

### Vista Previa de Producción

```bash
npm run preview
```

### Despliegue en Vercel

1. Conectar el repositorio a Vercel
2. Configurar variables de entorno
3. Desplegar automáticamente

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 👨‍💻 Guía de Desarrollo

### Estándares de Código

- **TypeScript**: Todo el código debe estar tipado
- **Vue 3 Composition API**: Usar syntax de composition
- **Pinia**: Para gestión de estado
- **Tailwind CSS**: Para estilos utilitarios

### Estructura de Componentes

```vue
<template>
  <!-- Template HTML -->
</template>

<script setup lang="ts">
// Lógica del componente con TypeScript
</script>

<style scoped>
/* Estilos específicos del componente */
</style>
```

### Mejores Prácticas

1. **Composables**: Extraer lógica reutilizable en composables
2. **Tipado**: Usar tipos TypeScript para todo
3. **Componentes**: Mantener los componentes pequeños y enfocados
4. **Performance**: Optimizar imágenes y usar lazy loading

### Testing

```bash
# Ejecutar tests
npm run test

# Ejecutar tests con cobertura
npm run test:coverage
```

## 🤝 Contribuyendo

¡Agradecemos todas las contribuciones! Por favor sigue estos pasos:

1. **Fork** el proyecto
2. Crear una rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit de los cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Crear un **Pull Request**

### Guías de Desarrollo

- Seguir el estilo de código existente
- Escribir tests para nuevas funcionalidades
- Actualizar la documentación relevante
- Asegurar que todos los tests pasen
- Seguir la especificación de Conventional Commits

### Reporte de Issues

Usa GitHub Issues para reportar problemas, por favor incluye:

- Descripción detallada del problema
- Pasos para reproducir
- Comportamiento esperado
- Comportamiento actual
- Información del entorno

## 📄 Licencia

Este proyecto está licenciado bajo la licencia MIT.

## 📞 Soporte

Para preguntas o sugerencias, por favor contacta:

- Crear un [GitHub Issue](https://github.com/xdfkenny/echoo-customer-portal-main/issues)
- Enviar un email a los mantenedores del proyecto

---

**Portal de Clientes Echoo** - ¡Haciendo la gestión de clientes más simple y eficiente!
