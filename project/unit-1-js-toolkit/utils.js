export const addItem = (cart, newItem) => [...cart, newItem];

export const removeItemById = (cart, idToRemove) => {
    return cart.filter((item) => item.id !== idToRemove);
};