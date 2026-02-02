import { getProductById, MOCK_COMMENTS } from '../../../app/server/utils/products'

export default defineEventHandler((event) => {
    const id = getRouterParam(event, 'id')
    const product = getProductById(Number(id))

    if (!product) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Product not found'
        })
    }

    return {
        ...product,
        comments: MOCK_COMMENTS
    }
})
