export default defineNuxtPlugin((nuxtApp) => {
    if (!import.meta.client) return

    nuxtApp.hook('app:mounted', () => {
        const router = nuxtApp.$router as any
        if (!router) return

        // Respect slow networks / data saver
        const connection = (navigator as any).connection
        if (connection?.saveData || ['2g', 'slow-2g'].includes(connection?.effectiveType)) {
            return
        }

        const prefetched = new Set<string>()

        const safePrefetch = (path: string) => {
            if (prefetched.has(path)) return
            prefetched.add(path)
            prefetchComponents(path)
        }

        /* ---------------------------
         * 1️⃣ Hover / touch intent
         * --------------------------- */
        document.addEventListener(
            'mouseover',
            (e) => {
                const link = (e.target as HTMLElement)?.closest('a[href]')
                if (!link) return

                const url = new URL(link.getAttribute('href')!, location.origin)
                safePrefetch(url.pathname)
            },
            { passive: true }
        )

        /* ---------------------------
         * 2️⃣ Viewport-based prefetch
         * --------------------------- */
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return

                    const link = entry.target as HTMLAnchorElement
                    const url = new URL(link.href)
                    safePrefetch(url.pathname)

                    observer.unobserve(link)
                })
            },
            { rootMargin: '200px' }
        )

        document.querySelectorAll('a[href]').forEach((link) => {
            observer.observe(link)
        })

        /* ---------------------------
         * 3️⃣ Idle fallback (top-level routes only)
         * --------------------------- */
        const idlePrefetch = () => {
            router.getRoutes().forEach((route: any) => {
                if (
                    !route.path ||
                    route.path.includes(':') ||
                    route.redirect ||
                    route.path.split('/').length > 2 // top-level only
                ) return

                safePrefetch(route.path)
            })
        }

        if ('requestIdleCallback' in window) {
            requestIdleCallback(idlePrefetch, { timeout: 3000 })
        } else {
            setTimeout(idlePrefetch, 2000)
        }
    })
})
