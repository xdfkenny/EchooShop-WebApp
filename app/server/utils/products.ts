export const PRODUCTS = [
    {
        id: 1,
        name: 'Basic Cotton T-Shirt',
        price: 15.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        description: 'Soft and comfortable t-shirt, 100% cotton.',
        currency: 'USD',
        category: 'Clothing'
    },
    {
        id: 2,
        name: 'Slim Fit Jeans',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
        description: 'Modern slim fit jeans.',
        currency: 'USD',
        category: 'Clothing'
    },
    {
        id: 3,
        name: 'Sports Sneakers',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
        description: 'Ideal for running or daily use.',
        currency: 'USD',
        category: 'Footwear'
    },
    {
        id: 4,
        name: 'Leather Jacket',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
        description: 'Classic and durable style.',
        currency: 'USD',
        category: 'Clothing'
    },
    {
        id: 5,
        name: 'Wrist Watch',
        price: 120.00,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        description: 'Elegant and water resistant.',
        currency: 'USD',
        category: 'Accessories'
    },
    {
        id: 6,
        name: 'Baseball Cap',
        price: 12.50,
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop',
        description: 'Stylish sun protection.',
        currency: 'USD',
        category: 'Accessories'
    },
    {
        id: 7,
        name: 'Urban Backpack',
        price: 35.00,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
        description: 'Spacious with laptop compartment.',
        currency: 'USD',
        category: 'Accessories'
    },
    {
        id: 8,
        name: 'Wool Scarf',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop',
        description: 'Keep warm in winter.',
        currency: 'USD',
        category: 'Clothing'
    }
]


export const MOCK_COMMENTS = [
    { user: 'Alice', rating: 5, text: 'Great quality, love it!' },
    { user: 'Bob', rating: 4, text: 'Fit is perfect but delivery was slow.' },
    { user: 'Charlie', rating: 5, text: 'Exceeded my expectations.' },
    { user: 'David', rating: 3, text: 'It is okay, nothing special.' }
]

export const getProducts = () => PRODUCTS

export const getProductById = (id: number) => {
    return PRODUCTS.find(p => p.id === id)
}
