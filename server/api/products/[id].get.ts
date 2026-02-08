import { getProductById, MOCK_COMMENTS } from '../../../app/server/utils/products'

export default defineEventHandler((event) => {
    const idStr = getRouterParam(event, 'id')
    const id = Number(idStr)

    const product = getProductById(id)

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
