
<div align="center">
  <img src="public/logo.png" alt="Logo de EchooShop" width="120" />
  <h1>EchooShop</h1>
  <p>
    <b>Una Experiencia de Comercio Electrónico Moderna y Móvil</b>
  </p>
  <p>
    <a href="./README.md">English</a> | <a href="./README.es.md">Español</a> | <a href="./README.zh.md">中文</a>
  </p>
</div>

## 📖 Descripción General

EchooShop es una aplicación web de comercio electrónico premium, diseñada pensando primero en dispositivos móviles ("mobile-first") y construida con **Nuxt 3**. Ofrece un diseño minimalista, animaciones fluidas y una experiencia de usuario impecable.

### Características Principales

- **Diseño Mobile-First**: Diseños e interacciones optimizados para pantallas móviles.
- **Navegación Dock Dinámica**: Barra de navegación animada estilo macOS para acceder fácilmente a Inicio, Carrito, Favoritos y Perfil.
- **Cuadrícula de Productos Masonry**: Diseño estético tipo cascada para el listado de productos.
- **Carrito Interactivo**: Funcionalidad completa de carrito (agregar, eliminar, actualizar cantidades).
- **Sistema de Favoritos**: Guarda productos en tu lista de deseos.
- **Perfil de Usuario**: Interfaz de gestión de cuenta de usuario.
- **Búsqueda Inteligente**: Funcionalidad de búsqueda con autocompletado (disponible en la página de Inicio).

## 🛠️ Tecnologías Utilizadas

- **Framework**: [Nuxt 3](https://nuxt.com/) y [Vue 3](https://vuejs.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: 
    - [Element Plus](https://element-plus.org/) (Búsqueda)
    - [Vue Bits](https://vue-bits.dev/) (Dock)
- **Iconos**: [Iconify](https://iconify.design/) (Lucide, Material Symbols)
- **Diseño**: [@yeger/vue-masonry-wall](https://github.com/DerYeger/vue-masonry-wall)
- **Animaciones**: [Motion One](https://motion.dev/)

## 🚀 Comenzando

### Requisitos Previos

- Node.js (se recomienda v18+)
- npm o yarn

### Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/echoo-shop.git
   cd echoo-shop
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre `http://localhost:3000` en tu navegador.

## 📁 Estructura del Proyecto

- `app/components`: Componentes UI reutilizables (TheHeader, TheDock, ProductCard, etc.)
- `app/composables`: Lógica de estado compartida (useCart, useFavorites)
- `app/pages`: Rutas de la aplicación (index, cart, favorites, user)
- `app/layouts`: Configuración del diseño principal
- `public`: Activos estáticos (logos, iconos)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).
