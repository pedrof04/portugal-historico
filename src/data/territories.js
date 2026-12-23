// Territórios ultramarinos e respetivos períodos [início, fim[ (fim em falta = até hoje).
// `at`: marcador [lat, lng]; `shape`: id da geometria em public/data/ultramar.geojson.
// `within`: território maior em que este foi integrado — não conta como perda.
export const TERRITORIES = [
  // Ilhas atlânticas
  { id: 'madeira', name: 'Madeira', at: [32.75, -17], shape: 'madeira', periods: [[1420]], note: 'Povoamento a partir de c. 1420. Região autónoma desde 1976.' },
  { id: 'acores', name: 'Açores', at: [38.5, -28], shape: 'acores', periods: [[1439]], note: 'Povoamento a partir de 1439. Região autónoma desde 1976.' },
  { id: 'cabo-verde', name: 'Cabo Verde', at: [15.1, -23.6], shape: 'cabo-verde', periods: [[1460, 1975]], note: 'Descoberto c. 1460 e povoado a partir de 1462. Independente a 5 de julho de 1975.' },
  { id: 'sao-tome', name: 'São Tomé e Príncipe', at: [0.25, 6.6], shape: 'sao-tome', periods: [[1470, 1975]], note: 'Independente a 12 de julho de 1975.' },
  { id: 'ano-bom', name: 'Ano Bom e Fernando Pó', at: [3.5, 8.7], periods: [[1474, 1778]], note: 'Cedidos a Espanha pelos tratados de 1777–1778.' },

  // Norte de África
  { id: 'ceuta', name: 'Ceuta', at: [35.89, -5.31], periods: [[1415, 1640]], note: 'Manteve-se com Espanha em 1640; cedência reconhecida em 1668.' },
  { id: 'alcacer-ceguer', name: 'Alcácer-Ceguer', at: [35.85, -5.56], periods: [[1458, 1550]] },
  { id: 'tanger', name: 'Tânger', at: [35.78, -5.81], periods: [[1471, 1662]], note: 'Entregue a Inglaterra no dote de Catarina de Bragança.' },
  { id: 'arzila', name: 'Arzila', at: [35.47, -6.03], periods: [[1471, 1550], [1577, 1589]] },
  { id: 'azamor', name: 'Azamor', at: [33.29, -8.34], periods: [[1513, 1541]] },
  { id: 'mazagao', name: 'Mazagão', at: [33.26, -8.5], periods: [[1514, 1769]], note: 'Última praça portuguesa em Marrocos.' },
  { id: 'safim', name: 'Safim', at: [32.3, -9.24], periods: [[1508, 1541]] },
  { id: 'agadir', name: 'Santa Cruz do Cabo de Gué (Agadir)', at: [30.42, -9.6], periods: [[1505, 1541]] },

  // África ocidental
  { id: 'arguim', name: 'Arguim', at: [20.6, -16.45], periods: [[1455, 1638]], note: 'Feitoria e forte tomados pelos holandeses.' },
  { id: 'cacheu', name: 'Cacheu', at: [12.27, -16.17], within: 'guine', periods: [[1588, 1886]] },
  { id: 'bissau', name: 'Bissau', at: [11.86, -15.58], within: 'guine', periods: [[1696, 1707], [1753, 1886]] },
  { id: 'ziguinchor', name: 'Ziguinchor', at: [12.57, -16.27], periods: [[1645, 1888]], note: 'Cedida a França pela convenção de 1886 e entregue em 1888.' },
  { id: 'guine', name: 'Guiné Portuguesa', at: [12, -15], shape: 'guine', periods: [[1886, 1974]], note: 'Fronteiras fixadas com França em 1886. Independência proclamada em 1973 e reconhecida em 1974.' },
  { id: 'mina', name: 'São Jorge da Mina', at: [5.08, -1.35], periods: [[1482, 1637]], note: 'Fortaleza tomada pelos holandeses.' },
  { id: 'axim', name: 'Axim', at: [4.87, -2.24], periods: [[1515, 1642]] },
  { id: 'ajuda', name: 'São João Baptista de Ajudá', at: [6.36, 2.09], periods: [[1680, 1961]], note: 'Ocupada pelo Daomé, atual Benim, em 1961.' },
  { id: 'luanda', name: 'Luanda', at: [-8.81, 13.23], within: 'angola', periods: [[1576, 1641], [1648, 1885]], note: 'Sob ocupação holandesa entre 1641 e 1648.' },
  { id: 'benguela', name: 'Benguela', at: [-12.58, 13.4], within: 'angola', periods: [[1617, 1641], [1648, 1885]] },
  { id: 'angola', name: 'Angola', at: [-12.3, 17.5], shape: 'angola', periods: [[1885, 1975]], note: 'Inclui Cabinda. Limites definidos entre 1885 e 1891; independente a 11 de novembro de 1975.' },

  // África oriental
  { id: 'quiloa', name: 'Quíloa', at: [-8.96, 39.5], periods: [[1505, 1512]] },
  { id: 'mombaca', name: 'Mombaça', at: [-4.06, 39.68], periods: [[1593, 1698], [1728, 1729]], note: 'O Forte Jesus foi tomado pelos omanitas em 1698.' },
  { id: 'sofala', name: 'Sofala', at: [-20.15, 34.72], within: 'mocambique', periods: [[1505, 1891]] },
  { id: 'ilha-mocambique', name: 'Ilha de Moçambique', at: [-15.03, 40.73], within: 'mocambique', periods: [[1507, 1891]] },
  { id: 'zambeze', name: 'Sena e Tete', at: [-16.16, 33.59], within: 'mocambique', periods: [[1561, 1891]], note: 'Documentadas desde 1561; podem ser algumas décadas mais antigas.' },
  { id: 'lourenco-marques', name: 'Lourenço Marques', at: [-25.97, 32.58], within: 'mocambique', periods: [[1781, 1891]], note: 'Presídio fundado em 1781–1782, após a expulsão dos austríacos da baía.' },
  { id: 'mocambique', name: 'Moçambique', at: [-17.5, 36.5], shape: 'mocambique', periods: [[1891, 1975]], note: 'Limites fixados pelo tratado luso-britânico de 1891. Independente a 25 de junho de 1975.' },
  { id: 'quionga', name: 'Triângulo de Quionga', at: [-10.58, 40.5], within: 'mocambique', periods: [[1916, 1975]], note: 'Tomado à Alemanha em 1916 e atribuído a Portugal em 1919.' },

  // Médio Oriente
  { id: 'ormuz', name: 'Ormuz', at: [27.06, 56.46], periods: [[1515, 1622]], note: 'Perdida para persas e ingleses.' },
  { id: 'mascate', name: 'Mascate', at: [23.61, 58.59], periods: [[1507, 1650]], note: 'Tomada pelos omanitas em janeiro de 1650.' },
  { id: 'barem', name: 'Barém', at: [26.2, 50.55], periods: [[1521, 1602]], note: 'Tomado pelos persas em 1602.' },
  { id: 'socotora', name: 'Socotorá', at: [12.5, 53.9], periods: [[1507, 1511]], note: 'Fortaleza desmantelada por ordem do rei em 1511.' },

  // Índia e Ceilão
  { id: 'diu', name: 'Diu', at: [20.71, 70.98], periods: [[1535, 1961]], note: 'Fortaleza autorizada pelo sultão do Guzerate. Resistiu a dois grandes cercos, em 1538 e 1546.' },
  { id: 'damao', name: 'Damão', at: [20.41, 72.83], periods: [[1559, 1961]], note: 'Ocupada a 2 de fevereiro de 1559 por D. Constantino de Bragança.' },
  { id: 'dadra', name: 'Dadrá e Nagar Aveli', at: [20.2, 73.05], periods: [[1783, 1954]], note: 'Resultou do tratado de 1779 com os Maratas: Nagar Aveli em 1783 e Dadrá em 1785.' },
  { id: 'bacaim', name: 'Baçaim', at: [19.33, 72.81], periods: [[1535, 1739]], note: 'Conquistada pelos Maratas.' },
  { id: 'bombaim', name: 'Bombaim', at: [18.95, 72.83], periods: [[1534, 1665]], note: 'Prometida a Inglaterra no dote de Catarina de Bragança (1661); a entrega só se concretizou em 1665.' },
  { id: 'chaul', name: 'Chaul', at: [18.55, 72.93], periods: [[1521, 1740]], note: 'Cedida em 1740, na sequência da invasão marata.' },
  { id: 'goa-cidade', name: 'Goa', at: [15.5, 73.91], within: 'goa', periods: [[1510, 1788]], note: 'Capital do Estado da Índia.' },
  { id: 'goa', name: 'Goa', at: [15.4, 74], shape: 'goa', periods: [[1788, 1961]], note: 'Alargada pelas Novas Conquistas, no século XVIII. Ocupada pela Índia em dezembro de 1961.' },
  { id: 'cananor', name: 'Cananor', at: [11.87, 75.37], periods: [[1501, 1663]], note: 'Feitoria desde 1501 e fortaleza desde 1505. Tomada pelos holandeses.' },
  { id: 'calecute', name: 'Calecute', at: [11.25, 75.77], periods: [[1513, 1525]], note: 'Fortaleza destruída após a rutura com o Samorim.' },
  { id: 'cranganor', name: 'Cranganor', at: [10.22, 76.2], periods: [[1536, 1662]], note: 'Tomada pelos holandeses.' },
  { id: 'cochim', name: 'Cochim', at: [9.97, 76.24], periods: [[1501, 1663]], note: 'Feitoria desde 1501 e fortaleza desde 1503. Tomada pelos holandeses.' },
  { id: 'coulao', name: 'Coulão', at: [8.88, 76.6], periods: [[1502, 1661]], note: 'Ocupada por holandeses entre 1658 e 1659 e perdida de vez em dezembro de 1661.' },
  { id: 'negapatao', name: 'Negapatão', at: [10.77, 79.84], periods: [[1507, 1658]], note: 'Tomada pelos holandeses.' },
  { id: 'meliapor', name: 'São Tomé de Meliapor', at: [13.03, 80.28], periods: [[1523, 1662], [1687, 1749]], note: 'Conquistada por Golconda em 1662, mas a comunidade portuguesa manteve-se. Integrada na Madrasta britânica em 1749.' },
  { id: 'ceilao', name: 'Ceilão (Colombo e Jafanapatão)', at: [6.93, 79.85], periods: [[1518, 1524], [1551, 1658]], note: 'Primeira fortaleza em Colombo em 1518, abandonada em 1524. Domínio do litoral a partir de 1597; o reino de Cândia manteve-se independente.' },
  { id: 'hugli', name: 'Hugli', at: [22.9, 88.4], periods: [[1579, 1632]], note: 'Povoação informal, fora da administração do Estado da Índia. Tomada pelos Mogóis.' },

  // Extremo Oriente
  { id: 'malaca', name: 'Malaca', at: [2.19, 102.25], periods: [[1511, 1641]], note: 'Tomada pelos holandeses.' },
  { id: 'ternate', name: 'Ternate', at: [0.79, 127.36], periods: [[1522, 1575]], note: 'Fortaleza rendida ao sultão de Ternate.' },
  { id: 'tidore', name: 'Tidore', at: [0.68, 127.4], periods: [[1578, 1605]], note: 'Tomada pelos holandeses.' },
  { id: 'amboino', name: 'Amboíno', at: [-3.7, 128.18], periods: [[1576, 1605]], note: 'Tomado pelos holandeses.' },
  { id: 'solor', name: 'Solor', at: [-8.47, 123], periods: [[1566, 1613], [1630, 1636]], note: 'Fortaleza dos dominicanos, tomada pelos holandeses em 1613 e reocupada em 1630. As fontes divergem sobre o abandono final.' },
  { id: 'nagasaqui', name: 'Nagasáqui', at: [32.75, 129.87], periods: [[1570, 1639]], note: 'Entreposto comercial, não uma colónia. Os portugueses foram expulsos em 1639.' },
  { id: 'macau', name: 'Macau', at: [22.19, 113.54], periods: [[1557, 1999]], note: 'Entregue à China a 20 de dezembro de 1999.' },
  { id: 'timor-costa', name: 'Timor', at: [-8.55, 125.57], within: 'timor', periods: [[1642, 1859]], note: 'Governadores próprios desde 1702, com sede em Lifau e, a partir de 1769, em Díli.' },
  { id: 'timor', name: 'Timor Português', at: [-8.8, 125.9], shape: 'timor', periods: [[1859, 1975]], note: 'Limites acordados com os Países Baixos em 1859. Invadido pela Indonésia em 1975; independente em 2002.' },

  // América do Sul
  { id: 'porto-seguro', name: 'Porto Seguro (Terra de Vera Cruz)', at: [-16.45, -39.06], within: 'brasil-costa', periods: [[1500, 1534]], note: 'Local do desembarque de Cabral, em abril de 1500.' },
  { id: 'brasil-costa', name: 'Brasil: capitanias do litoral', shape: 'brasil-costa', within: 'brasil', periods: [[1534, 1750]], note: 'Extensão aproximada da ocupação costeira.' },
  { id: 'brasil-pernambuco', name: 'Brasil: Pernambuco', shape: 'brasil-pernambuco', within: 'brasil', periods: [[1534, 1630], [1654, 1750]], note: 'Sob ocupação holandesa entre 1630 e 1654.' },
  { id: 'brasil-nordeste', name: 'Brasil: Nordeste', shape: 'brasil-nordeste', within: 'brasil', periods: [[1600, 1634], [1654, 1750]], note: 'Ocupado pelos holandeses, por fases, até 1654.' },
  { id: 'brasil-norte', name: 'Brasil: Maranhão e Grão-Pará', shape: 'brasil-norte', within: 'brasil', periods: [[1616, 1750]] },
  { id: 'brasil-sul', name: 'Brasil: litoral sul', shape: 'brasil-sul', within: 'brasil', periods: [[1660, 1750]] },
  { id: 'brasil', name: 'Brasil', shape: 'brasil', periods: [[1750, 1822]], note: 'Limites aproximados, com base nas fronteiras atuais sem o Acre. A ocupação efetiva do interior era muito desigual.' },
  { id: 'sacramento', name: 'Colónia do Sacramento', at: [-34.47, -57.84], periods: [[1680, 1777]], note: 'Mudou várias vezes de mãos até à cedência a Espanha em 1777.' },
  { id: 'cisplatina', name: 'Cisplatina (Uruguai)', shape: 'cisplatina', periods: [[1817, 1822]], note: 'Ocupada em 1816–1817 e anexada em 1821. Passou para o Brasil independente.' },
];

const byId = new Map(TERRITORIES.map((t) => [t.id, t]));

export const heldIn = (territory, year) =>
  territory.periods.some(([from, to = Infinity]) => from <= year && year < to);

/** O território, ou aquele em que foi integrado, pertencia a Portugal nesse ano. */
const coveredIn = (territory, year) =>
  heldIn(territory, year) || (territory.within ? coveredIn(byId.get(territory.within), year) : false);

const isAncestorHeld = (territory, year) =>
  territory.within ? coveredIn(byId.get(territory.within), year) : false;

/** Territórios detidos em `year` e os perdidos desde `previousYear`. */
export function territoriesAt(year, previousYear) {
  const held = TERRITORIES.filter((t) => heldIn(t, year)).map((t) => ({
    ...t,
    status: previousYear !== undefined && !heldIn(t, previousYear) ? 'novo' : 'mantido',
  }));
  const lost =
    previousYear === undefined
      ? []
      : TERRITORIES.filter(
          (t) => heldIn(t, previousYear) && !coveredIn(t, year) && !isAncestorHeld(t, previousYear),
        ).map((t) => ({ ...t, status: 'perdido' }));
  return [...held, ...lost];
}

export const formatPeriods = (periods, since) =>
  periods.map(([from, to]) => (to ? `${from}–${to}` : `${since} ${from}`)).join('; ');
