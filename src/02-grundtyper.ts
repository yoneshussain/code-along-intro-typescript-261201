// Del 2: Grundtyper

// 1. TypeScript härleder typen (inference). Hovra över variablerna.
const cafe = 'Kaféet';
let guests = 12;
guests = guests + 1;
// TODO: vilken typ har cafe och guests? Varför är cafe inte bara string?
// TODO: försök sätta guests = 'många'. Vad händer?

// 2. Ange typen själv (annotation)
// TODO: skapa let isOpen: boolean = true och let rating: number.
//       Logga rating innan du gett den ett värde. Vad säger TypeScript?

const isOpen: boolean = true;
let rating: number;
if (isOpen) {
  rating = 4.5;
} else {
  rating = 4;
}
console.log(rating);

// 3. any stänger av kontrollen
// TODO: skapa let anything: any = 'kaffe' och anropa anything.toFixed(2).
//       Får du något fel? Vad händer när du kör? Vad säger ESLint?

const anything: number = 102.32323;
anything.toFixed(2);

// 4. null och undefined med strict
// TODO: skriv let note: string = null. Vad säger TypeScript?
//       Ändra till let note: string | null = null.
let note: string | null = null;
console.log(note);
note = 'någonting';
console.log(note);

console.log('2.', cafe, guests);
