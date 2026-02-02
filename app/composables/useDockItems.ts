import { h, resolveComponent, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

export const useDockItems = () => {
    const router = useRouter()
    const { t } = useI18n()
    const localePath = useLocalePath()
    const { cartCount } = useCart()
    const Icon = resolveComponent('Icon')

    return computed(() => [
        {
            icon: () => h(Icon, { name: 'lucide:home', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
            label: t('nav.home'),
            onClick: () => router.push(localePath('/'))
        },
        {
            icon: () => h(Icon, { name: 'lucide:shopping-cart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
            label: t('nav.cart'),
            onClick: () => router.push(localePath('/cart')),
            badge: cartCount.value
        },
        {
            icon: () => h(Icon, { name: 'lucide:heart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
            label: t('nav.favorites'),
            onClick: () => router.push(localePath('/favorites'))
        },
        {
            icon: () => h(Icon, { name: 'lucide:user', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
            label: t('nav.user'),
            onClick: () => router.push(localePath('/user'))
        }
    ])
}
