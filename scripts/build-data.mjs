// Gera os GeoJSON de public/data a partir de fontes abertas:  npm run build:data
//
// - CAOP (Direção-Geral do Território), via github.com/nmota/caop_GeoJSON
// - Municípios espanhóis (IGN, CC BY 4.0), via geoBoundaries — só para Olivença
// - Natural Earth (domínio público) — territórios ultramarinos
// - OpenHistoricalMap (CC0) — Couto Misto
//
// As fronteiras medievais são obtidas pela união de concelhos atuais: seguem
// limites reais, mas continuam a ser uma aproximação (ver README).
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import mapshaper from 'mapshaper';
import buffer from '@turf/buffer';
import intersect from '@turf/intersect';

const CACHE = new URL('../node_modules/.cache/mapa-historico/', import.meta.url);
const OUT = new URL('../public/data/', import.meta.url);
const CAOP = 'https://raw.githubusercontent.com/nmota/caop_GeoJSON/master/geograficas';
const NATURAL_EARTH = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson';
const GEOBOUNDARIES =
  'https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen';

const SOURCES = {
  concelhos: `${CAOP}/ContinenteConcelhos.geojson`,
  acores: `${CAOP}/A%C3%A7ores/A%C3%A7oresIlhas.geojson`,
  madeira: `${CAOP}/Madeira/MadeiraIlhas.geojson`,
  espanha: `${GEOBOUNDARIES}/ESP/ADM3/geoBoundaries-ESP-ADM3_simplified.geojson`,
  paises: `${NATURAL_EARTH}/ne_10m_admin_0_countries.geojson`,
  estados: `${NATURAL_EARTH}/ne_10m_admin_1_states_provinces.geojson`,
  costa: `${NATURAL_EARTH}/ne_50m_coastline.geojson`,
  // Relação 2835764: Couto Misto, até 1868 (JSON do Overpass, não GeoJSON)
  coutoMisto: `https://overpass-api.openhistoricalmap.org/api/interpreter?data=${encodeURIComponent('[out:json];rel(2835764);out geom;')}`,
};

async function load(name) {
  const file = new URL(`${name}.geojson`, CACHE);
  if (!existsSync(file)) {
    const res = await fetch(SOURCES[name]);
    if (!res.ok) throw new Error(`${SOURCES[name]}: HTTP ${res.status}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
  }
  return JSON.parse(await readFile(file, 'utf8'));
}

const collection = (features) => ({ type: 'FeatureCollection', features });

/** Executa comandos mapshaper sobre um GeoJSON e devolve o resultado. */
async function shape(geojson, commands) {
  const out = await mapshaper.applyCommands(
    `-i in.json ${commands} -o out.json format=geojson geojson-type=FeatureCollection precision=0.0001`,
    { 'in.json': JSON.stringify(geojson) },
  );
  return JSON.parse(out['out.json']);
}

// ---------------------------------------------------------------- Continente

const RIBA_COA = ['ALMEIDA', 'FIGUEIRA DE CASTELO RODRIGO', 'SABUGAL'];
const LEIRIA_NORTE = [
  'ALVAIÁZERE', 'ANSIÃO', 'BATALHA', 'CASTANHEIRA DE PÊRA', 'FIGUEIRÓ DOS VINHOS',
  'LEIRIA', 'MARINHA GRANDE', 'PEDRÓGÃO GRANDE', 'POMBAL', 'PORTO DE MÓS',
];
const SANTAREM_NORTE = [
  'ALCANENA', 'CARTAXO', 'ENTRONCAMENTO', 'FERREIRA DO ZÊZERE', 'GOLEGÃ', 'OURÉM',
  'RIO MAIOR', 'SANTARÉM', 'TOMAR', 'TORRES NOVAS', 'VILA NOVA DA BARQUINHA',
];
const MEDIO_TEJO = ['ABRANTES', 'CONSTÂNCIA', 'MAÇÃO', 'SARDOAL'];
const BAIXO_ALENTEJO_SUL = ['ALJUSTREL', 'ALMODÔVAR', 'CASTRO VERDE', 'MÉRTOLA', 'OURIQUE'];
const ALEM_GUADIANA = ['BARRANCOS', 'MOURA', 'MOURÃO', 'SERPA'];
const FRONTEIRA_ELVAS = ['ALANDROAL', 'ARRONCHES', 'ELVAS'];
const BARLAVENTO = [
  'ALBUFEIRA', 'ALJEZUR', 'LAGOA', 'LAGOS', 'MONCHIQUE', 'PORTIMÃO', 'SILVES', 'VILA DO BISPO',
];

function buildSnapshots(concelhos) {
  const byDistrict = new Map();
  for (const { properties: p } of concelhos.features) {
    byDistrict.set(p.Distrito, [...(byDistrict.get(p.Distrito) ?? []), p.Concelho]);
  }
  const all = new Set([...byDistrict.values()].flat());
  const check = (name) => {
    if (!all.has(name)) throw new Error(`Concelho desconhecido: ${name}`);
    return name;
  };
  const districts = (...names) =>
    names.flatMap((n) => {
      if (!byDistrict.has(n)) throw new Error(`Distrito desconhecido: ${n}`);
      return byDistrict.get(n);
    });
  const minus = (set, ...lists) => {
    const out = new Set(set);
    lists.flat().forEach((n) => out.delete(check(n)));
    return out;
  };
  const plus = (set, ...lists) => new Set([...set, ...lists.flat().map(check)]);

  const entreMinhoEDouro = minus(districts('VIANA DO CASTELO', 'BRAGA', 'PORTO'), ['VILA NOVA DE GAIA']);
  const ateMondego = minus(
    districts('VIANA DO CASTELO', 'BRAGA', 'PORTO', 'VILA REAL', 'BRAGANÇA', 'AVEIRO', 'VISEU', 'GUARDA', 'COIMBRA'),
    RIBA_COA,
  );
  const linhaDoTejo = plus(ateMondego, districts('LEIRIA', 'LISBOA'), SANTAREM_NORTE, MEDIO_TEJO);
  const alentejo1166 = minus(
    plus(linhaDoTejo, districts('CASTELO BRANCO', 'SANTARÉM', 'SETÚBAL', 'ÉVORA', 'PORTALEGRE', 'BEJA')),
    BAIXO_ALENTEJO_SUL, ['CAMPO MAIOR'],
  );
  const depoisDe1191 = plus(linhaDoTejo, districts('CASTELO BRANCO'), ['ÉVORA']);
  const alentejoCompleto = minus(all, districts('FARO'), RIBA_COA, ['CAMPO MAIOR']);
  const comAlgarve = plus(alentejoCompleto, districts('FARO'));

  return {
    868: entreMinhoEDouro,
    1096: plus(ateMondego, LEIRIA_NORTE, SANTAREM_NORTE),
    1111: ateMondego,
    1139: plus(ateMondego, LEIRIA_NORTE),
    1147: linhaDoTejo,
    1166: alentejo1166,
    1189: plus(minus(alentejo1166, ALEM_GUADIANA, FRONTEIRA_ELVAS), BARLAVENTO),
    1191: depoisDe1191,
    1217: minus(
      plus(depoisDe1191, districts('SANTARÉM', 'SETÚBAL', 'ÉVORA'), ['AVIS', 'CRATO', 'GAVIÃO', 'NISA', 'PONTE DE SOR']),
      ['ALANDROAL', 'MOURÃO', 'REGUENGOS DE MONSARAZ'],
    ),
    1238: alentejoCompleto,
    1249: comAlgarve,
    1267: minus(comAlgarve, ALEM_GUADIANA, ['MARVÃO']),
    1297: plus(all, []),
    atual: plus(all, []),
  };
}

async function buildMainland() {
  const [concelhos, espanha] = await Promise.all([load('concelhos'), load('espanha')]);
  delete concelhos.crs;

  // Simplificar tudo junto mantém os limites partilhados iguais em todos os anos.
  const base = await shape(concelhos, '-simplify weighted 3% keep-shapes -clean -filter-fields Concelho,Distrito');
  const olivenca = espanha.features.filter((f) => ['Olivenza', 'Táliga'].includes(f.properties.shapeName));
  if (olivenca.length !== 2) throw new Error('Municípios de Olivença não encontrados');

  for (const [key, names] of Object.entries(buildSnapshots(base))) {
    const features = base.features.filter((f) => names.has(f.properties.Concelho));
    // As duas fontes não coincidem ao longo do Guadiana; gap-fill fecha a folga.
    const input = key === '1297' ? [...features, ...olivenca] : features;
    const gap = key === '1297' ? '-clean gap-fill-area=30km2 snap-interval=0.001' : '-clean';
    const result = await shape(collection(input), `${gap} -dissolve2`);
    await writeFile(
      new URL(`continente/${key}.geojson`, OUT),
      JSON.stringify(collection(result.features.map((f) => ({ type: 'Feature', properties: {}, geometry: f.geometry ?? f })))),
    );
  }
}

// ---------------------------------------------------------------- Ultramar

const COSTA_BRASIL_KM = 120;
const COSTAS = {
  'brasil-costa': ['Bahia', 'Espírito Santo', 'Rio de Janeiro', 'São Paulo'],
  'brasil-pernambuco': ['Pernambuco', 'Alagoas'],
  'brasil-nordeste': ['Ceará', 'Rio Grande do Norte', 'Paraíba', 'Sergipe'],
  'brasil-norte': ['Pará', 'Maranhão'],
  'brasil-sul': ['Paraná', 'Santa Catarina'],
};
const PAISES = {
  angola: 'AGO', mocambique: 'MOZ', guine: 'GNB', 'cabo-verde': 'CPV',
  'sao-tome': 'STP', timor: 'TLS', cisplatina: 'URY',
};

async function buildOverseas() {
  const [paises, estados, costa, acores, madeira] = await Promise.all(
    ['paises', 'estados', 'costa', 'acores', 'madeira'].map(load),
  );
  const features = [];
  const add = async (id, input, simplify) => {
    if (!input.length) throw new Error(`Sem geometria para ${id}`);
    const { features: [f] } = await shape(collection(input), `${simplify} -clean -dissolve2`);
    features.push({ type: 'Feature', properties: { id }, geometry: f.geometry ?? f });
  };

  for (const [id, code] of Object.entries(PAISES)) {
    await add(id, paises.features.filter((f) => f.properties.ADM0_A3 === code), '-simplify interval=1500 keep-shapes');
  }
  await add('acores', acores.features, '-simplify interval=200 keep-shapes');
  await add('madeira', madeira.features, '-simplify interval=200 keep-shapes');

  const brasil = estados.features.filter((f) => f.properties.adm0_a3 === 'BRA');
  // O Acre só foi integrado no Brasil em 1903.
  await add('brasil', brasil.filter((f) => f.properties.name !== 'Acre'), '-simplify interval=4000 keep-shapes');
  await add('goa', estados.features.filter((f) => f.properties.adm0_a3 === 'IND' && f.properties.name === 'Goa'), '-simplify interval=500 keep-shapes');

  const litoral = await shape(costa, '-clip bbox=-54,-30,-34,6 -simplify interval=8000 -dissolve');
  const faixa = buffer(litoral.features[0], COSTA_BRASIL_KM, { units: 'kilometers' });
  for (const [id, nomes] of Object.entries(COSTAS)) {
    const input = brasil.filter((f) => nomes.includes(f.properties.name));
    if (input.length !== nomes.length) throw new Error(`Estados em falta: ${nomes}`);
    const { features: [uniao] } = await shape(collection(input), '-simplify interval=4000 keep-shapes -clean -dissolve2');
    const estado = { type: 'Feature', properties: {}, geometry: uniao.geometry ?? uniao };
    await add(id, [intersect(collection([estado, faixa]))], '');
  }
  await writeFile(new URL('ultramar.geojson', OUT), JSON.stringify(collection(features)));
}

// ---------------------------------------------------------------- Couto Misto

/** Junta os segmentos de uma relação OSM num anel fechado. */
function closeRing(ways) {
  const same = (a, b) => a[0] === b[0] && a[1] === b[1];
  const pending = ways.slice(1);
  const ring = [...ways[0]];
  while (pending.length) {
    const end = ring.at(-1);
    const i = pending.findIndex((w) => same(w[0], end) || same(w.at(-1), end));
    if (i < 0) throw new Error('Limite do Couto Misto incompleto');
    const [way] = pending.splice(i, 1);
    ring.push(...(same(way[0], end) ? way : way.reverse()).slice(1));
  }
  if (!same(ring[0], ring.at(-1))) throw new Error('Limite do Couto Misto aberto');
  return ring;
}

// Limite sul dos «pastos mistos», a faixa que ficou em Portugal. Digitalizado da
// figura 1 de García Álvarez (2019), com um erro da ordem dos 100 m.
const PASTOS_MISTOS_SUL = [[-7.8433, 41.876], [-7.8354, 41.8762], [-7.8301, 41.8767], [-7.824, 41.8777], [-7.8187, 41.8754], [-7.8134, 41.8791], [-7.8103, 41.8808], [-7.805, 41.8801], [-7.8024, 41.8821]];

/** As duas partes do Couto Misto depois de 1864: a de Espanha e a de Portugal. */
async function buildCoutoMisto() {
  const [{ elements: [relation] }, concelhos] = await Promise.all([load('coutoMisto'), load('concelhos')]);
  const polygon = (ring, id) => ({
    type: 'Feature', properties: { id }, geometry: { type: 'Polygon', coordinates: [ring] },
  });

  // O limite do OpenHistoricalMap acaba na fronteira de 1864: é a parte espanhola.
  const ways = relation.members.filter((m) => m.type === 'way').map((m) => m.geometry.map((p) => [p.lon, p.lat]));
  const espanha = polygon(closeRing(ways), 'couto-espanha');

  // A norte e a oeste, a faixa portuguesa é recortada pela fronteira oficial.
  const [oeste] = PASTOS_MISTOS_SUL;
  const faixa = polygon([
    [oeste[0] - 0.002, 41.89], [oeste[0] - 0.002, oeste[1]], ...PASTOS_MISTOS_SUL,
    [-7.8013, 41.8833], [-7.8013, 41.89], [oeste[0] - 0.002, 41.89],
  ]);
  const montalegre = concelhos.features.find((f) => f.properties.Concelho === 'MONTALEGRE');
  const portugal = { ...intersect(collection([faixa, montalegre])), properties: { id: 'couto-portugal' } };

  const result = await shape(collection([espanha, portugal]), '-filter-islands min-area=0.05km2');
  await writeFile(new URL('couto-misto.geojson', OUT), JSON.stringify(result));
}

await mkdir(CACHE, { recursive: true });
await mkdir(new URL('continente/', OUT), { recursive: true });
await Promise.all([buildMainland(), buildOverseas(), buildCoutoMisto()]);
console.log('Dados gerados em public/data');
