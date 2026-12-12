# Elektro Pasek (`www.elektropasek.eu`)

Minimalistický, technicky čistý jednostránkový web pro **Petra Paska (Elektro Pasek)** — projektování FVE 100+ kW, BESS, nabíjecích stanic, silnoproudu a reálné elektromontáže.

## Spuštění lokálně

```bash
npm install
npm run dev
```

Vývojový server běží na `http://localhost:5174`.

## Build pro nasazení

```bash
npm run build
```

Výstup v adresáři `dist/` lze nasadit zdarma na **Vercel**, **Cloudflare Pages** nebo libovolný statický hosting s automatickým HTTPS pro `www.elektropasek.eu`.

## Pozdější doplnění fotek realizací

Sekce s fotkami byla na přání dočasně vynechána — jakmile budou k dispozici vlastní fotky z realizací, stačí je vložit do `public/img/` a přidat sekci galerie do `index.html`.
