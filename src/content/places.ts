import type { PhotoKey } from "./photos";

/**
 * Todas as fotografias são reais, de lugares identificados, e vêm do Wikimedia
 * Commons com créditos (ver photos.ts e o rodapé). Nenhuma foto é repetida.
 * As fontes têm até 3200 px de largura; o Next serve a versão certa para cada tela.
 */

export type PlaceTag = "praia" | "cidade" | "serra";

export type Place = {
  slug: string;
  city: string;
  country: string;
  region: "Brasil" | "Exterior";
  tags: PlaceTag[];
  description: string;
  photo: PhotoKey;
  alt: string;
  position: string;
  /** Foto larga (2000 px) usada na página do destino; mesma foto e mesmo crédito do card. */
  wide: { src: string; width: number; height: number };
  intro: string;
  /** Referências gerais e bem conhecidas do lugar (sem preços, datas ou disponibilidade). */
  highlights: string[];
  goodFor: string[];
  note?: string;
  /** Orientação geral de planejamento (sem preços nem promessas de disponibilidade). */
  plan: { bestTime: string; stay: string; gettingThere: string };
  faq: { q: string; a: string }[];
};

export const destinations: Place[] = [
  {
    slug: "gramado",
    city: "Gramado",
    country: "Brasil",
    region: "Brasil",
    tags: ["serra"],
    description: "Serra Gaúcha, gastronomia e aconchego em cada esquina.",
    photo: "dest-gramado",
    alt: "Pedalinhos em forma de cisne no Lago Negro, cercado de pinheiros, em Gramado.",
    position: "50% 50%",
    wide: { src: "/images/fotos/wide/gramado-lago.jpg", width: 2000, height: 1333 },
    intro:
      "Na Serra Gaúcha, Gramado reúne arquitetura de inspiração europeia, jardins bem cuidados e uma gastronomia que faz parte do passeio. É um destino de clima de serra, bom para passear a pé e desacelerar.",
    highlights: [
      "Lago Negro, cercado de pinheiros, com passeio de pedalinho.",
      "O centro da cidade e a Rua Coberta, para caminhar, fazer compras e comer bem.",
      "Gastronomia local: chocolates, queijos, fondue e cafés.",
      "Canela, cidade vizinha, com parques e cascatas.",
      "O Natal Luz, evento de fim de ano que a cidade realiza todos os anos.",
    ],
    goodFor: ["Casais", "Famílias", "Descanso", "Gastronomia"],
    plan: {
      bestTime:
        "O inverno, de junho a agosto, é a época de frio e fondue. Do fim de outubro a janeiro, a cidade se enfeita para o Natal Luz. Nos dois períodos a procura é alta, então vale reservar cedo. Outono e primavera costumam ser mais tranquilos.",
      stay: "De 4 a 5 dias dão conta de Gramado e Canela com calma. Com uma semana, dá para incluir os vinhedos de Bento Gonçalves.",
      gettingThere:
        "Saindo de Carajás (CKS) ou Marabá (MAB), a viagem costuma ter pelo menos uma conexão. O desembarque mais comum é em Porto Alegre, e de lá são cerca de duas horas por estrada até a serra. Caxias do Sul também tem aeroporto e fica mais perto.",
    },
    faq: [
      { q: "Preciso alugar carro em Gramado?", a: "Não necessariamente. O centro se faz a pé, e há transporte e passeios para Canela. O carro ajuda quem quer circular pela serra no próprio ritmo." },
      { q: "Gramado é um bom destino com crianças?", a: "Sim. Há parques, o Lago Negro com pedalinhos e atrações cobertas para os dias de chuva ou frio." },
      { q: "Quando reservar para o Natal Luz?", a: "Com vários meses de antecedência, se possível. É um dos períodos mais procurados do ano, e as opções de hospedagem diminuem rápido." },
    ],
  },
  {
    slug: "maceio",
    city: "Maceió",
    country: "Brasil",
    region: "Brasil",
    tags: ["praia"],
    description: "Mar de cor turquesa, piscinas naturais e dias de descanso.",
    photo: "dest-maceio",
    alt: "Coqueiros inclinados sobre a praia de Pajuçara, com o mar claro e a orla ao fundo, em Maceió.",
    position: "50% 50%",
    wide: { src: "/images/fotos/wide/maceio.jpg", width: 2000, height: 1333 },
    intro:
      "Capital de Alagoas, Maceió é conhecida pelo mar de tons claros, pelas piscinas naturais e por uma orla urbana com quiosques, coqueiros e boa estrutura para passar o dia na praia.",
    highlights: [
      "Piscinas naturais de Pajuçara, que se visitam de jangada.",
      "Praias urbanas como Ponta Verde e Jatiúca.",
      "Praia do Francês e Barra de São Miguel, no litoral sul.",
      "Litoral norte de Alagoas, com destinos como Maragogi e São Miguel dos Milagres.",
      "Culinária alagoana, com frutos do mar e tapioca.",
    ],
    goodFor: ["Praia", "Famílias", "Casais", "Descanso"],
    plan: {
      bestTime:
        "De setembro a março costuma chover menos e o mar fica mais claro. De abril a agosto as chuvas são mais frequentes. Para as piscinas naturais, confira a tábua de marés: o passeio depende da maré baixa.",
      stay: "De 5 a 7 dias permitem aproveitar a orla e fazer passeios aos litorais sul e norte.",
      gettingThere:
        "Saindo de Carajás (CKS) ou Marabá (MAB), a viagem costuma ter pelo menos uma conexão. O aeroporto de Maceió fica na região metropolitana, e o trajeto até a orla costuma levar menos de uma hora, conforme o trânsito.",
    },
    faq: [
      { q: "Qual a melhor região para ficar em Maceió?", a: "Pajuçara, Ponta Verde e Jatiúca são as mais procuradas: ficam na orla e perto de restaurantes. Para sossego, há opções nas praias do litoral norte." },
      { q: "Dá para conhecer Maragogi na mesma viagem?", a: "Sim, em passeio de um dia ou dormindo por lá. O trajeto por estrada costuma levar entre duas e três horas." },
      { q: "As piscinas naturais funcionam todos os dias?", a: "Depende da maré e das condições do mar. Por isso vale deixar mais de um dia livre para o passeio." },
    ],
  },
  {
    slug: "cancun",
    city: "Cancún",
    country: "México",
    region: "Exterior",
    tags: ["praia"],
    description: "O azul do Caribe, areia clara e tempo para aproveitar o sol.",
    photo: "dest-cancun",
    alt: "Ondas turquesa quebrando em uma praia de areia clara, com hotéis ao fundo, em Cancún.",
    position: "50% 50%",
    wide: { src: "/images/fotos/wide/cancun.jpg", width: 2000, height: 1056 },
    intro:
      "No Caribe mexicano, Cancún tem praias de areia clara e mar azul-turquesa, além de servir de ponto de partida para conhecer a região da Riviera Maya e da Península de Yucatán.",
    highlights: [
      "A Zona Hotelera, faixa de praias e resorts à beira-mar.",
      "Isla Mujeres, ilha próxima, com praias calmas.",
      "Sítios arqueológicos maias da região, como Chichén Itzá e Tulum.",
      "Cenotes, poços naturais de água doce típicos de Yucatán.",
      "Gastronomia mexicana, dos tacos aos frutos do mar.",
    ],
    goodFor: ["Praia", "Casais", "Famílias", "Passeios culturais"],
    note: "Os documentos exigidos para entrar no México podem mudar. Confirme as regras oficiais antes de viajar.",
    plan: {
      bestTime:
        "De dezembro a abril o tempo costuma ser mais seco. A temporada de furacões no Caribe vai de junho a novembro. O sargaço, uma alga que chega às praias, aparece mais nos meses quentes e varia de ano para ano.",
      stay: "De 6 a 8 dias equilibram praia e passeios à Riviera Maya, como Tulum, Chichén Itzá e os cenotes.",
      gettingThere:
        "Saindo de Carajás (CKS) ou Marabá (MAB), a viagem costuma ter pelo menos uma conexão. O trecho internacional normalmente sai de um grande aeroporto, com conexão no Brasil ou em outro país. Se houver conexão no exterior, confira também as regras de trânsito desse país.",
    },
    faq: [
      { q: "Hotel all inclusive vale a pena em Cancún?", a: "Para quem quer passar mais tempo no hotel e controlar os gastos, costuma compensar. Para quem vai passear quase todos os dias, um hotel só com café da manhã pode fazer mais sentido." },
      { q: "É melhor ficar em Cancún ou em Playa del Carmen?", a: "Cancún concentra grandes resorts e praias largas. Playa del Carmen tem centro para caminhar e fica mais perto de Tulum. Também dá para dividir a estadia." },
      { q: "Brasileiro precisa de visto para o México?", a: "As regras já mudaram mais de uma vez nos últimos anos. Confirme a exigência atual no site oficial do consulado mexicano antes de comprar a passagem." },
    ],
  },
  {
    slug: "paris",
    city: "Paris",
    country: "França",
    region: "Exterior",
    tags: ["cidade"],
    description: "Museus, cafés e a silhueta inconfundível da Torre Eiffel.",
    photo: "dest-paris",
    alt: "Torre Eiffel e as pontes sobre o rio Sena, vistas do alto, em Paris.",
    position: "50% 50%",
    wide: { src: "/images/fotos/wide/paris.jpg", width: 2000, height: 1250 },
    intro:
      "Paris combina alguns dos museus e monumentos mais conhecidos do mundo com bairros charmosos, passeios ao longo do Sena e uma cultura de cafés e padarias que vale ser vivida sem pressa.",
    highlights: [
      "A Torre Eiffel e os jardins do Champ de Mars.",
      "O Museu do Louvre e outros museus da cidade.",
      "Montmartre e a Basílica do Sacré-Cœur, com vista para a cidade.",
      "O Arco do Triunfo e a avenida Champs-Élysées.",
      "Passeios de barco e a pé ao longo do Sena.",
    ],
    goodFor: ["Casais", "Cultura", "Gastronomia", "Primeira viagem à Europa"],
    note: "Os documentos exigidos para entrar na França e no espaço Schengen podem mudar. Confirme as regras oficiais antes de viajar.",
    plan: {
      bestTime:
        "A primavera, de abril a junho, e o começo do outono, em setembro e outubro, costumam ter clima ameno. O verão tem dias longos e mais movimento. O inverno é frio, com menos filas fora das festas de fim de ano.",
      stay: "De 5 a 7 dias permitem ver os principais pontos com calma e incluir um passeio a Versalhes.",
      gettingThere:
        "Saindo de Carajás (CKS) ou Marabá (MAB), a viagem costuma ter pelo menos uma conexão. O voo para a Europa normalmente parte de uma capital brasileira. Deixe uma boa folga entre o voo doméstico e o internacional.",
    },
    faq: [
      { q: "Preciso comprar ingressos com antecedência?", a: "Para a Torre Eiffel e o Louvre, sim, é o mais indicado. Os horários mais disputados costumam se esgotar." },
      { q: "Vale a pena alugar carro em Paris?", a: "Em geral, não. O metrô cobre bem a cidade. O carro só faz sentido se você for viajar pelo interior." },
      { q: "Dá para combinar Paris com outra cidade?", a: "Sim. Há trens rápidos para cidades como Londres, Bruxelas e Amsterdã, e voos curtos para o resto da Europa." },
    ],
  },
  {
    slug: "lisboa",
    city: "Lisboa",
    country: "Portugal",
    region: "Exterior",
    tags: ["cidade"],
    description: "Ladeiras, telhados alaranjados e miradouros sobre o rio Tejo.",
    photo: "dest-lisboa",
    alt: "Telhados alaranjados do bairro de Alfama e o rio Tejo ao fundo, em Lisboa.",
    position: "50% 50%",
    wide: { src: "/images/fotos/wide/lisboa.jpg", width: 2000, height: 1125 },
    intro:
      "Construída sobre colinas à beira do rio Tejo, Lisboa tem bairros históricos, miradouros, bondes amarelos e uma mesa farta. Por falar a mesma língua, é um destino europeu muito acolhedor para brasileiros.",
    highlights: [
      "Alfama e seus miradouros sobre os telhados e o rio Tejo.",
      "A Torre de Belém e o Mosteiro dos Jerónimos, em Belém.",
      "Os bondes históricos, como o elétrico 28.",
      "A Praça do Comércio e a região da Baixa.",
      "Sintra, cidade próxima, ideal para um dia de passeio.",
    ],
    goodFor: ["Cultura", "Gastronomia", "Casais", "Primeira viagem à Europa"],
    note: "Confirme as regras oficiais de entrada em Portugal antes de viajar.",
    plan: {
      bestTime:
        "De abril a junho e em setembro e outubro o clima costuma ser agradável para caminhar. Julho e agosto são quentes e mais movimentados. O inverno é ameno para os padrões europeus, com mais chuva.",
      stay: "De 4 a 5 dias dão conta de Lisboa e de um bate e volta a Sintra. Com 8 a 10 dias, dá para incluir o Porto.",
      gettingThere:
        "Saindo de Carajás (CKS) ou Marabá (MAB), a viagem costuma ter pelo menos uma conexão. Lisboa tem voos diretos a partir de várias capitais brasileiras, e é uma das portas de entrada mais usadas para a Europa.",
    },
    faq: [
      { q: "Lisboa é boa para a primeira viagem à Europa?", a: "Sim. O idioma ajuda, a cidade é fácil de percorrer com transporte público e há boas ligações com outros países." },
      { q: "Vale a pena incluir o Porto?", a: "Se você tiver 8 dias ou mais, sim. O trem entre as duas cidades leva cerca de três horas." },
      { q: "Que calçado levar?", a: "Um confortável e com sola aderente. A cidade tem muitas ladeiras, e a calçada portuguesa pode ser escorregadia." },
    ],
  },
  {
    slug: "buenos-aires",
    city: "Buenos Aires",
    country: "Argentina",
    region: "Exterior",
    tags: ["cidade"],
    description: "Tango, gastronomia e arquitetura em uma capital vibrante.",
    photo: "dest-buenos-aires",
    alt: "Praça de Maio e a Casa Rosada, vistas do alto com uma estátua em primeiro plano, em Buenos Aires.",
    position: "50% 50%",
    wide: { src: "/images/fotos/wide/buenos-aires.jpg", width: 2000, height: 1125 },
    intro:
      "Capital da Argentina, Buenos Aires é uma cidade de grandes avenidas, teatros, livrarias e uma vida noturna intensa. O tango, a carne e o café fazem parte da experiência.",
    highlights: [
      "A Praça de Maio e a Casa Rosada, no centro histórico.",
      "La Boca e a rua Caminito, com casas coloridas.",
      "O Teatro Colón, um dos teatros de ópera mais conhecidos do mundo.",
      "Recoleta e Palermo, bairros para passear e comer bem.",
      "Shows e aulas de tango.",
    ],
    goodFor: ["Cultura", "Gastronomia", "Casais", "Viagem internacional próxima"],
    note: "Confirme os documentos exigidos para entrar na Argentina antes de viajar.",
    plan: {
      bestTime:
        "De março a maio e de setembro a novembro as temperaturas costumam ser agradáveis. O verão é quente e úmido. O inverno é frio, mas raramente neva.",
      stay: "De 4 a 5 dias são suficientes para os principais bairros, um show de tango e um passeio ao delta do Tigre.",
      gettingThere:
        "Saindo de Carajás (CKS) ou Marabá (MAB), a viagem costuma ter pelo menos uma conexão. O voo para a Argentina normalmente sai de uma capital brasileira. A cidade tem dois aeroportos: Aeroparque, mais central, e Ezeiza, mais afastado.",
    },
    faq: [
      { q: "Brasileiro precisa de passaporte para a Argentina?", a: "Normalmente a carteira de identidade em bom estado é aceita para turismo; a CNH não substitui o RG. Confirme as regras atuais e o prazo de emissão exigido antes de viajar." },
      { q: "Em que bairro ficar em Buenos Aires?", a: "Palermo é bom para restaurantes e vida noturna, Recoleta é mais clássica, e o centro fica perto dos pontos históricos." },
      { q: "Buenos Aires é uma boa primeira viagem internacional?", a: "Sim. É perto do Brasil, o idioma é próximo do nosso e o roteiro cabe em poucos dias." },
    ],
  },
];

export const placeBySlug = (slug: string) => destinations.find((d) => d.slug === slug);

/** Rótulo usado para preencher o planejador. */
export const destinationLabel = (p: Place) => `${p.city}, ${p.country}`;
export const destinationLabels = destinations.map(destinationLabel);

/** Rótulos usados na lista de créditos do rodapé. */
export const photoLabels: Record<PhotoKey, string> = {
  "hero-noronha": "Abertura: Praia do Leão, Fernando de Noronha",
  "dest-gramado": "Gramado (Lago Negro)",
  "dest-maceio": "Maceió (Pajuçara)",
  "dest-cancun": "Cancún",
  "dest-paris": "Paris (Torre Eiffel)",
  "dest-lisboa": "Lisboa (Alfama)",
  "dest-buenos-aires": "Buenos Aires (Praça de Maio)",
  "gal-maldivas": "Maldivas",
  "gal-santorini": "Santorini",
};
