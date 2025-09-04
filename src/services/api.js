const FAKE_STORE_API = 'https://fakestoreapi.com';

export const getProducts = async () => {
    try {
        const response = await fetch(`${FAKE_STORE_API}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        return await response.json();
    } catch (error) {
        throw new Error(error.message);
    }
};