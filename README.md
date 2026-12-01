# Introduktion till TypeScript

Code-along i fyra delar. Vi tar ett Vite-projekt med TypeScript och går från "varför" till grundtyper, arrayer, funktioner och objekt.

## Kom igång

```bash
npm install
npm run dev
```

Öppna adressen som Vite skriver ut och ha DevTools (F12) öppet med **Console** synlig. De röda strecken i VS Code är TypeScript som säger ifrån, innan något har körts. Hovra över dem.

Varje fil i `src/` har numrerade steg och `TODO`. Gör dem i ordning, och **gissa innan du kör**.

```bash
npm run typecheck   # tsc: hittar typfel i hela projektet
npm run lint        # ESLint
npm run check       # båda
```

## Så skapades projektet

Samma kommandon som ni använder i u06 och projektet:

```bash
npm create vite@latest mitt-projekt -- --template vanilla-ts
cd mitt-projekt
npm install -D typescript@~6.0.3
npm install -D eslint @eslint/js typescript-eslint
```

Vite installerar TypeScript 7, men typescript-eslint stöder än så länge bara TypeScript upp till 6.0. Utan den tredje raden stoppar npm med `ERESOLVE could not resolve` när du installerar ESLint. Felmeddelandet föreslår `--force`, men gör inte det: då installeras ett ESLint-paket som inte fungerar med din TypeScript-version.

## Del 1: Varför TypeScript?

`src/01-varfor.ts`. Tre buggar som JavaScript släpper igenom: en sträng från ett formulär, ett stavfel i en egenskap och ett anrop med fel typ.

## Del 2: Grundtyper

`src/02-grundtyper.ts`

1. TypeScript härleder typen (inference).
2. Ange typen själv (annotation).
3. `any` stänger av kontrollen.
4. `null` och `undefined` med strict.

## Del 3: Arrayer och funktioner

`src/03-arrayer-och-funktioner.ts`. Typade arrayer, parametrar och returtyp, valfria parametrar och standardvärden, `void`.

## Del 4: Objekt, type och interface

`src/04-objekt.ts`. `type`, valfria egenskaper med `?`, `readonly`, `interface` och `extends`, och funktioner som tar emot objekt.

## Extra: strict

`tsconfig.json` säger inget om `strict`, men sedan TypeScript 6 är strict på som standard. Lägg till `"strict": false` under `compilerOptions` och kör `npm run typecheck`. Vilka fel försvinner? Ta bort raden igen.

## Begrepp

| Begrepp | Betyder |
|---|---|
| Inference | TypeScript räknar ut typen själv |
| Annotation | Du skriver typen: `let rating: number` |
| `any` | Stänger av typkontrollen. Undvik |
| `type` | Ger en typ ett namn |
| `interface` | Beskriver ett objekts form, och kan utökas med `extends` |
| `?` | Valfri egenskap eller parameter |
| `readonly` | Går inte att ändra efter att objektet skapats |
| `void` | Funktionen returnerar ingenting |
| `tsc` | TypeScript-kompilatorn, som kontrollerar typerna |

## Efter passet

- [Total TypeScript, Beginner's TypeScript](https://www.totaltypescript.com/tutorials/beginners-typescript)
- [Övningar på codington.io](https://codington.io/typescript)
