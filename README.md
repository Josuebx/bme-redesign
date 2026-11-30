# Byggmester Evensen – redesign (Astro)

Forside + to undersider (Tjenester, Om oss). Innhold, bilder, farger og typografi er hentet fra byggmesterevensen.no.

## Kjør lokalt
npm install
npm run dev      # http://localhost:4321

## Bygg
npm run build    # statiske filer i dist/

## Vercel
Importer repoet i Vercel – Astro oppdages automatisk (build: `npm run build`, output: `dist`).

## Struktur
- src/data/site.js – alt innhold (tjenester, prosjekter, ansatte, priser, kontakt)
- src/styles/global.css – farger, typografi, knapper og felles komponenter
- src/components – Header (meny), Footer, Person (karikatur ved hover), SongPlayer, YouTube
- src/pages – index, tjenester/, om-oss/
