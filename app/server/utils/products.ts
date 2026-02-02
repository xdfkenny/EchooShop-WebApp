export const PRODUCTS = [
    {
        id: 1,
        name: 'Basic Cotton T-Shirt',
        price: 15.99,
        image: 'https://placehold.co/400x400/png?text=Camiseta',
        description: 'Soft and comfortable t-shirt, 100% cotton.',
        currency: 'USD',
        category: 'Clothing'
    },
    {
        id: 2,
        name: 'Slim Fit Jeans',
        price: 39.99,
        image: 'https://placehold.co/400x400/png?text=Vaqueros',
        description: 'Modern slim fit jeans.',
        currency: 'USD',
        category: 'Clothing'
    },
    {
        id: 3,
        name: 'Sports Sneakers',
        price: 59.99,
        image: 'https://placehold.co/400x400/png?text=Zapatillas',
        description: 'Ideal for running or daily use.',
        currency: 'USD',
        category: 'Footwear'
    },
    {
        id: 4,
        name: 'Leather Jacket',
        price: 89.99,
        image: 'https://placehold.co/400x400/png?text=Chaqueta',
        description: 'Classic and durable style.',
        currency: 'USD',
        category: 'Clothing'
    },
    {
        id: 5,
        name: 'Wrist Watch',
        price: 120.00,
        image: 'https://placehold.co/400x400/png?text=Reloj',
        description: 'Elegant and water resistant.',
        currency: 'USD',
        category: 'Accessories'
    },
    {
        id: 6,
        name: 'Baseball Cap',
        price: 12.50,
        image: 'https://placehold.co/400x400/png?text=Gorra',
        description: 'Stylish sun protection.',
        currency: 'USD',
        category: 'Accessories'
    },
    {
        id: 7,
        name: 'Urban Backpack',
        price: 35.00,
        image: 'https://placehold.co/400x400/png?text=Mochila',
        description: 'Spacious with laptop compartment.',
        currency: 'USD',
        category: 'Accessories'
    },
    {
        id: 8,
        name: 'Wool Scarf',
        price: 18.00,
        image: 'https://placehold.co/400x400/png?text=Bufanda',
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
