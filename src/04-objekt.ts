// Del 4: Objekt, type och interface

// 1. TypeScript härleder objektets form
const coffee = { id: 'kaffe', name: 'Kaffe', price: 39 };
// TODO: hovra över coffee. Försök coffee.price = '39'.

// 2. Ge formen ett namn med type
// TODO: skriv type Product = { id: string; name: string; price: number; category: string };
// TODO: skapa en Product utan category. Vad säger TypeScript?
// TODO: gör category valfri med ?.

type Product = {
  readonly id: string;
  name: string;
  price: number;
  category: string;
};

const bun: Product = {
  id: '11',
  name: 'bun',
  price: 45,
  category: 'sweets',
};

console.log(bun);

// 3. readonly
// TODO: gör id till readonly id: string. Försök ändra id efteråt.

// 4. Samma sak med interface
// TODO: skriv interface Customer { name: string; email: string; }
//       och interface Member extends Customer { memberSince: number; }

interface Customer {
  name: string;
  email: string;
}

interface Member extends Customer {
  memberSince: number;
}

const customer: Member = {
  name: 'Sandra',
  email: 'sandra@sandra.com',
  memberSince: 2025,
};

// 5. Funktioner som tar emot objekt
// TODO: skriv const formatProduct = (product: Product): string => ...
//       Anropa den med ett objekt som har en egenskap för mycket. Vad händer?

function formatProduct(product: Product): string {
  return `${product.name}: ${product.price}`;
}

console.log(formatProduct(bun));
console.log(customer);

console.log('4.', coffee);
