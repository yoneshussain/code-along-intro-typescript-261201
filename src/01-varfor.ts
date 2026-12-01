// Del 1: Varför TypeScript?
//
// Det här är vanlig JavaScript. Den körs, men den har tre buggar.
// TypeScript hittar dem innan du kör koden. Hovra över de röda strecken i VS Code.

// 1. Ett värde från ett formulär är alltid en sträng
// TODO: avkommentera raderna nedan. Vad säger TypeScript? Vad hade JavaScript gjort?
const quantity: string = '2'; // som från input.value
const total = Number(quantity) * 39; // rött på quantity, behöver typkonvertera
console.log(total);

// 2. Ett stavfel i en egenskap
const product = { name: 'Kaffe', price: 39 };
// TODO: avkommentera. JavaScript ger undefined utan att säga något.
console.log(product.price);

// 3. En funktion som anropas fel
const formatPrice = (price: number) => `${price.toFixed(2)} kr`;
// TODO: avkommentera. Vad händer i JavaScript när toFixed anropas på en sträng?
console.log(formatPrice(39));

console.log('1.', product.name, formatPrice(product.price));
