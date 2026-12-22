// Gerado a partir dos metadados do Wikimedia Commons. Não edite à mão sem conferir a licença.
export type PhotoInfo = {
  src: string;
  width: number;
  height: number;
  credit: { author: string; license: string; licenseUrl: string; source: string };
};

export const photos = {
  "dest-buenos-aires": { src: "/images/fotos/dest-buenos-aires.jpg", width: 1440, height: 1800, credit: { author: "ProtoplasmaKid", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_Plaza_de_Mayo_02.jpg" } },
  "dest-cancun": { src: "/images/fotos/dest-cancun.jpg", width: 1351, height: 1689, credit: { author: "Autor não informado", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Canc%C3%BAn,_Q.R.,_MX.jpg" } },
  "dest-gramado": { src: "/images/fotos/dest-gramado-lago.jpg", width: 1600, height: 2000, credit: { author: "Yeuxpapilon", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Lago_Negro_Gramado.jpg" } },
  "dest-lisboa": { src: "/images/fotos/dest-lisboa.jpg", width: 1440, height: 1800, credit: { author: "Dale Cruse - 10M views from San Francisco, CA, USA", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Alfama_Rooftops_and_Tagus_River_View,_Lisbon_(54733698959).jpg" } },
  "dest-maceio": { src: "/images/fotos/dest-maceio.jpg", width: 1600, height: 2000, credit: { author: "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Praia_de_Paju%C3%A7ara_-_Macei%C3%B3_-_Alagoas_(13125463894).jpg" } },
  "dest-paris": { src: "/images/fotos/dest-paris.jpg", width: 1600, height: 2000, credit: { author: "Yann Caradec from Paris, France", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques,_Paris_ao%C3%BBt_2014_(2).jpg" } },
  "gal-maldivas": { src: "/images/fotos/gal-maldivas.jpg", width: 3200, height: 1802, credit: { author: "Martin Falbisoner", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Diamonds_Thudufushi_Beach_and_Water_Villas,_May_2017_-09.jpg" } },
  "gal-santorini": { src: "/images/fotos/gal-santorini.jpg", width: 3200, height: 1800, credit: { author: "Radek Kucharski from Warsaw, Poland", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:White_houses_of_Oia_on_Santorini_(52181448879).jpg" } },
  "hero-noronha": { src: "/images/fotos/hero-noronha.jpg", width: 3200, height: 2000, credit: { author: "Danilo de Castro", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Praia_do_Le%C3%A3o.jpg" } },
} as const satisfies Record<string, PhotoInfo>;

export type PhotoKey = keyof typeof photos;
