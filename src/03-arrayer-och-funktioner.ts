// Del 3: Arrayer och funktioner

// 1. Arrayer
const prices = [39, 49, 29];
// TODO: hovra över prices. Försök prices.push('gratis'). Vad händer?
// TODO: skapa en tom array const names: string[] = [] och lägg till två namn.

const names: string[] = [];
names.push('Yones');

// 2. Parametrar och returtyp
// TODO: skriv const sum = (numbers: number[]): number => ... med reduce.
//       Ta bort : number efter parentesen. Vet TypeScript fortfarande returtypen?

function sum(numbers: number[]): number {
  return numbers.reduce((sum, item) => sum + item, 0);
}
console.log(sum(prices));

// 3. Valfria parametrar och standardvärden
// TODO: skriv const greet = (name: string, greeting?: string) => ...
//       Vilken typ har greeting inuti funktionen? Hovra.
// TODO: skriv om med ett standardvärde: greeting = 'Hej'.

function greetOptional(name: string, greeting?: string) {
  if (greeting) {
    console.log(`${greeting} ${name}`);
  } else {
    console.log(`${name}`);
  }
}

console.log(greetOptional("yones"))

// 4. void: en funktion som inte returnerar något
// TODO: skriv const logPrice = (price: number): void => { console.log(price); }

console.log('3.', prices);
