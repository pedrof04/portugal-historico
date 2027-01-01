# 🇵🇹 Portugal Through Time

<div align="center">
  <img src="public/icon.svg" alt="Portugal Through Time Icon" width="150" />
</div>

An interactive web map of Portugal's territorial evolution, from the **presúria of Portucale** (868) to the present day, including the Atlantic islands and the overseas empire.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black&style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=for-the-badge)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white&style=for-the-badge)
![GeoJSON](https://img.shields.io/badge/GeoJSON-Static%20Data-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-lightgrey?style=for-the-badge)

## 🗺️ What it does

Move through 35 key moments and watch the borders change: the battle of São Mamede in Guimarães (1128), the Reconquista, the treaties of Badajoz (1267) and Alcanizes (1297), the battle of Aljubarrota (1385), overseas expansion, the Lisbon earthquake (1755), the loss of Olivença (1801), Brazilian independence, the border treaty with Spain (1864), decolonisation and the handover of Macau (1999).

## ✨ Features

- Timeline with slider, year buttons and automatic playback
- Mainland, islands and world views
- Each moment has a short historical explanation
- Gains and losses highlighted, with the previous mainland border as a dashed line
- Click any territory for its dates and history
- Portuguese and English interface
- Light and dark themes, following the system until you choose one
- Fully static, no backend required

## 🛠️ Tech Stack

| Layer    | Technology                  |
| -------- | --------------------------- |
| Frontend | React + Vite                |
| Map      | Leaflet (via react-leaflet) |
| Data     | Static GeoJSON (mapshaper)  |
| Styling  | Plain CSS                   |

## 📂 Project Structure

```
portugal-historico/
├── public/data/
│   ├── continente/          # Mainland borders, one GeoJSON per change (generated)
│   ├── couto-misto.geojson  # Couto Misto in 1864 (generated)
│   └── ultramar.geojson     # Overseas shapes (generated)
├── scripts/build-data.mjs   # Generates public/data from open sources
├── src/
│   ├── i18n.js              # Interface strings and language choice
│   ├── theme.js             # Light and dark theme
│   ├── components/          # MapView, HistoryMap, Timeline
│   └── data/
│       ├── snapshots.js     # Timeline moments and texts
│       ├── territories.js   # Overseas territories and their dates
│       ├── en.js            # English translation of the texts
│       └── useGeoJson.js    # GeoJSON loading and cache
└── test/data.test.js        # Data consistency tests
```

## 🚀 Getting Started

```bash
git clone https://github.com/pedrof04/portugal-historico.git
cd portugal-historico
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

Other commands: `npm test` checks the data, and `npm run build:data` regenerates the GeoJSON files (downloads about 135 MB the first time).

## ⚠️ A note on historical accuracy

- **Before 1297**, mainland borders are **approximations**, built by merging present-day municipalities according to which towns were held at the time. Medieval frontiers were shifting zones, not lines, and sources disagree on some dates.
- **From 1297**, the mainland uses today's official limits, plus Olivença until 1801. In 1864 the map draws Couto Misto in its two parts: about 23 km² that went to Spain and a strip of about 1.5 km² kept by Portugal, whose southern limit was traced from a published map (error of around 100 m). The paper cites about 350 ha for that strip, from 19th-century surveys. The three divided villages are shown as points.
- **Overseas**, points mark cities, forts and trading posts. Areas use modern borders and do not imply effective control of the interior. The Brazilian coastal strip is schematic. The list covers the main possessions, not all of them.

## 📚 Sources

- Mainland and islands: [CAOP, Direção-Geral do Território](https://www.dgterritorio.gov.pt/), via [nmota/caop_GeoJSON](https://github.com/nmota/caop_GeoJSON)
- Olivença: Instituto Geográfico Nacional (CC BY 4.0), via [geoBoundaries](https://www.geoboundaries.org/)
- Overseas shapes: [Natural Earth](https://www.naturalearthdata.com/) (public domain)
- Couto Misto: [OpenHistoricalMap](https://www.openhistoricalmap.org/relation/2835764) (CC0), and the Portuguese strip traced from figure 1 of García Álvarez (2019)
- Base map: [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors

**Formation of the kingdom and mainland borders**

- [Portugal in the Reconquista](https://en.wikipedia.org/wiki/Portugal_in_the_Reconquista)
- [Timeline of Portuguese history (First Dynasty)](https://en.wikipedia.org/wiki/Timeline_of_Portuguese_history_(First_Dynasty)) and [(Second County)](https://en.wikipedia.org/wiki/Timeline_of_Portuguese_history_(Second_County))
- Battle of São Mamede (1128): [Infopédia](https://www.infopedia.pt/artigos/$batalha-de-s.-mamede), [Wikipedia](https://en.wikipedia.org/wiki/Battle_of_S%C3%A3o_Mamede)
- [Condado Portucalense](https://www.infopedia.pt/$condado-portucalense) (Infopédia)
- [Treaty of Badajoz (1267)](https://en.wikipedia.org/wiki/Treaty_of_Badajoz_(1267))
- Treaty of Alcanizes (1297): [Wikipedia](https://en.wikipedia.org/wiki/Treaty_of_Alca%C3%B1ices), [Hispanopedia](https://es.hispanopedia.com/wiki/Tratado_de_Alca%C3%B1ices)
- Battle of Aljubarrota (1385): [Infopédia](https://www.infopedia.pt/$batalha-de-aljubarrota), [Fundação Batalha de Aljubarrota](https://www.fundacao-aljubarrota.pt/en), [Cambridge](https://www.cambridge.org/core/books/journal-of-medieval-military-history/battle-of-aljubarrota-1385-a-reassessment/DD9D456BF914EDC14AC82D65C658A4D9) (abstract only)
- Lisbon earthquake (1755): A. C. Araújo, [The 1755 Lisbon Earthquake: the Catastrophe and the Reconstruction](https://storicamente.org/araujo_1755_lisbon_earthquake), *Storicamente*; [Infopédia](https://www.infopedia.pt/artigos/$terramoto-de-1755-e-reconstrucao-pombalina). Sources disagree on the death toll, so the map gives no figure
- [Olivenza](https://en.wikipedia.org/wiki/Olivenza) and [Treaty of Badajoz (1801)](https://en.wikipedia.org/wiki/Treaty_of_Badajoz_(1801))

**Overseas**

- [Evolution of the Portuguese Empire](https://en.wikipedia.org/wiki/Evolution_of_the_Portuguese_Empire)
- [Treaty of Lisbon (1668)](https://en.wikipedia.org/wiki/Treaty_of_Lisbon_(1668)) and [Marriage Treaty (1661)](https://en.wikipedia.org/wiki/Marriage_Treaty)
- [Dutch Brazil](https://en.wikipedia.org/wiki/Dutch_Brazil), [Treaty of Madrid (1750)](https://en.wikipedia.org/wiki/Treaty_of_Madrid_(13_January_1750)) and [Cisplatina](https://en.wikipedia.org/wiki/Cisplatina)
- [Colónia do Sacramento](https://www.infopedia.pt/artigos/$colonia-do-sacramento) (Infopédia)
- [Anglo-Portuguese Treaty of 1891](https://en.wikipedia.org/wiki/Anglo-Portuguese_Treaty_of_1891) and [Kionga Triangle](https://en.wikipedia.org/wiki/Kionga_Triangle)
- [Independência das Colónias Portuguesas em África](https://www.infopedia.pt/$independencia-das-colonias-portuguesas-em) (Infopédia)

**Academic sources used to review the data**

- J. Varandas, [Operações militares ao tempo de D. Sancho II: a luta pelo Alentejo (1226-1241)](https://projetos.dhlab.fcsh.unl.pt/files/original/b9ad1b13ce94b906dd3c774ff2e8753989e7b9ad.pdf), *Revista Portuguesa de História Militar*: Alentejo and eastern Algarve
- A. R. Marques, [O Convento do Carmo de Moura: uma questão de fronteira](https://doi.org/10.21747/0871164X/hist15_1a2), *História. Revista da FLUP*, 2025: Moura and Serpa, 1232–1297
- J. García Álvarez, [El Tratado hispano-portugués de Límites de 1864 y la extinción del Couto Mixto](https://bage.age-geografia.es/ojs/index.php/bage/article/download/2798/2609), *Boletín de la AGE*, 82, 2019: 1864 border
- J. M. Azevedo e Silva, [Mazagão. De Marrocos para a Amazónia](https://impactum-journals.uc.pt/rhsc/article/download/15463/10626/68493), *Revista de História da Sociedade e da Cultura*, 1, 2001: Morocco
- Z. Biedermann, [The Portuguese Estado da Índia (Empire in Asia)](https://discovery.ucl.ac.uk/10118027/1/Biedermann%20ORE%20Estado%20da%20India%202020.pdf), *Oxford Research Encyclopedia*, 2020: Hormuz, Goa, Malacca, Malabar, Ceylon, Hooghly
- H. Hägerdal, [Lords of the Land, Lords of the Sea](https://library.oapen.org/bitstream/20.500.12657/34566/1/408241.pdf), KITLV, 2012: Solor, Ambon, Tidore and Timor
- J. M. Flores, [Entre bandel e colónia: o regresso dos portugueses a Hugli](https://livros.fcsh.unl.pt/cham/catalog/download/177/321/1306?inline=1), CHAM: Hooghly
- P. Aranha, [From Meliapor to Mylapore, 1662–1749](https://www.cambridge.org/core/books/portuguese-and-lusoasian-legacies-in-southeast-asia-15112011-vol-1/from-meliapor-to-mylapore-16621749-the-portuguese-presence-in-sao-tome-between-the-qutb-shahi-conquest-and-its-incorporation-into-british-madras/AB6BDD36A8B8E274C5B090A72E8CB3DF) (abstract only): São Tomé de Meliapor
- *Encyclopaedia of Portuguese Expansion* (NOVA FCSH): [Cannanore](https://eve.fcsh.unl.pt/en/places/cannanore), [Calicut](https://eve.fcsh.unl.pt/en/places/calicute), [Ceylon](https://eve.fcsh.unl.pt/en/places/ceylon), [Chaul](https://eve.fcsh.unl.pt/en/places/chaul), [Diu](https://eve.fcsh.unl.pt/en/places/diu), [Bombay](https://eve.fcsh.unl.pt/en/places/mumbai), [Nagasaki](https://eve.fcsh.unl.pt/en/places/city-nagasaki), [Socotra](https://eve.fcsh.unl.pt/en/places/socotra-island), [Arguin](https://eve.fcsh.unl.pt/en/places/arguin-island), [Morocco](https://eve.fcsh.unl.pt/index.php/en/node/5282), [Sena](https://eve.fcsh.unl.pt/index.php/en/node/5019), [Tete](https://eve.fcsh.unl.pt/index.php/en/node/5020)

Sources still disagree on some dates: Azamor (1513 or 1514), Mazagão (1502 or 1514) and Alcácer-Ceguer and Arzila (1549–1550, or 1560). Also Cranganor (1661 or 1662) and the end of Solor (1636 or later). The dates for Ternate, Bahrain, Muscat, Negapatão, Quilon's first fort, Macau, and Dadra and Nagar Haveli still rely on Wikipedia and other general sources.

## 🧭 Roadmap

- [x] Review the main dates against academic sources (Alentejo, Moura and Serpa, Morocco, Sena and Tete, 1864)
- [x] Show the 1864 border adjustments
- [x] English version of the interface
- [x] Review the outposts in Asia against academic sources (exceptions listed under Sources)
- [x] Draw the area of Couto Misto

## 📄 License

Released under the [MIT License](LICENSE). Made for educational purposes. Map data and tiles belong to their respective sources, listed above.

---

<div align="center">
  <sub>Made by <a href="https://pedroferreira.fun">Pedro Ferreira</a></sub>
</div>
