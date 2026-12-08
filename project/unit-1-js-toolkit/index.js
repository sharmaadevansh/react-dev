import { initialCart } from "./data.js";
import { addItem, removeItemById } from "./utils.js";

console.log("1. starting cart items:", initialCart.length);

const newCart = addItem(initialCart, { id: 4, name: "mouse", price: 800, qty: 1 });
console.log("2. After adding Mouse, newCart length:", newCart.length);

const cartWithoutTwo = removeItemById(newCart, 2);
console.log("4. After removing ID 2:", cartWithoutTwo);
