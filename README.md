# Pit Wall

A personal IMSA companion app for the WeatherTech SportsCar Championship:
learn how the series works, keep track of who is racing, and follow the
season round by round.

## What's in it

- **Home** – countdown to the next race, your learning progress, cars you follow, season storylines
- **Learn** – ten short lessons (classes, spotting cars, driver ratings, BoP, sprint vs endurance, cautions, points, how to watch, who's who)
- **Classes** – GTP, LMP2, GTD Pro and GTD side by side
- **Grid** – the entry list, filterable by class, searchable, with starred cars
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
