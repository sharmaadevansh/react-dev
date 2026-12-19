// Named export: can be imported using { initialCart }
export const initialCart = [
    { id: 1, name: "Mechanical Keyboard", price: 3500, qty: 1, meta: { category: "Hardware", inStock: true } },
    { id: 2, name: "USB-C Hub", price: 1200, qty: 2, meta: { category: "Accessories", inStock: true } },
    { id: 3, name: "Monitor Stand", price: 2200, qty: 1, meta: { category: "Desk", inStock: false } }
];

export const studentProfile = {
    id: 101,
    name: "Aarav",
    course: "INT252",
    address: {
        city: "Jalandhar",
        state: "Punjab"
    }
};