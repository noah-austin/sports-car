# Pit Wall

A personal IMSA companion app: learn how the series works, keep track of who
is racing, and follow the season. Built to be Rolex 24-ready by January 30,
2027.

## What's in it

- **Home** – live countdown to the green flag, a "Rolex ready" progress score, key dates
- **Learn** – ten short lessons (classes, spotting cars, driver ratings, BoP, cautions, points, how to watch, what to expect from the #03)
- **Classes** – GTP, LMP2, GTD Pro and GTD side by side
- **Grid** – the Rolex 24 entry list, filterable by class, searchable, with starred cars
- **Season** – all 11 rounds, which classes race where, Endurance Cup rounds
- **Glossary** – jargon translated, plus a quiz

Progress, starred cars and quiz scores are saved in the browser (localStorage).

## Run it

```sh
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Updating the data

Everything the app shows lives in `src/data.ts` (entries, schedule, lessons,
glossary, quiz). The entry list there is preliminary and partial — see
`DATA_NOTES` in that file for what is known to be missing.
