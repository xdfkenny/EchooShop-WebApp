# GEMINI.md

## Project Overview

This is a Nuxt.js project, a framework for building modern web applications with Vue.js. Based on the dependencies and configuration, this project uses:

*   **UI Framework:** Vuetify for building a rich user interface.
*   **State Management:** Pinia for managing application state, with `pinia-plugin-persistedstate` to persist state across sessions.
*   **Internationalization:** `@nuxtjs/i18n` for supporting multiple languages.
*   **Icons:** `@nuxt/icon` for using icons.
*   **Image Optimization:** `@nuxt/image` for optimizing images.
*   **Device Detection:** `@nuxtjs/device` for detecting the user's device type.
*   **Composables:** `@vueuse/nuxt` for a collection of useful Vue composables.

The project is configured to be a single-page application (SPA) or a server-side rendered (SSR) application, a common architecture for Nuxt.js projects.

## Building and Running

To get started with this project, follow these steps:

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

3.  **Build for Production:**
    ```bash
    npm run build
    ```

4.  **Preview Production Build:**
    ```bash
    npm run preview
    ```

## Development Conventions

*   **Code Style:** The project uses TypeScript and Vue.js. Adhere to the established coding style in the existing `.vue` and `.ts` files.
*   **State Management:** Global application state is managed with Pinia. Create new stores in the `app/composables` directory.
*   **Components:** Reusable UI components are located in the `app/components` directory.
*   **Pages:** Application pages and routes are defined in the `app/pages` directory.
*   **Layouts:** Application layouts are defined in the `app/layouts` directory.
