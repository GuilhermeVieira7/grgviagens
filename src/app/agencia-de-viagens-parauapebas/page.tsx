import type { Metadata } from "next";
import { RegionPage } from "@/components/RegionPage";
import { destinations } from "@/content/places";
import { abs } from "@/lib/seo";

const path = "/agencia-de-viagens-parauapebas";

export const metadata: Metadata = {
  title: "Agência de viagens em Parauapebas e região",
  description:
    "Vai viajar saindo de Parauapebas, Canaã dos Carajás ou Marabá? A GRG Viagens cota passagens, hospedagem e pacotes pelo WhatsApp, com atendimento humano.",
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "GRG Viagens",
    url: abs(path),
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "GRG Viagens: agência de viagens" }],
  },
};

export default function LocalAgency() {
  return (
    <RegionPage
      path={path}
      whatsappMessage="Olá, GRG! Sou da região de Parauapebas e quero cotar uma viagem."
      crumb="Agência em Parauapebas"
      eyebrow="Parauapebas e região de Carajás"
      h1="Agência de viagens em Parauapebas"
      intro="Quem sai do sudeste do Pará conhece o desafio: menos opções de voo, conexões e horários que nem sempre combinam. A GRG Viagens atende Parauapebas, Canaã dos Carajás, Marabá e cidades próximas, compara as saídas possíveis e monta a viagem com você, do primeiro contato ao embarque."
      places={destinations}
      points={[
        { title: "Carajás ou Marabá?", text: "O aeroporto de Carajás (CKS) fica em Parauapebas, e o de Marabá (MAB) é a alternativa por estrada. Vale comparar os dois pelo custo total, incluindo o deslocamento até o aeroporto." },
        { title: "Belém como ponto de partida", text: "Em algumas viagens, sair de Belém amplia as opções de voo. Conte se você aceita essa alternativa para que ela entre na cotação." },
        { title: "Atenção às conexões", text: "Prefira trechos na mesma reserva e com tempo de folga entre os voos. Isso reduz o risco de perder a conexão, principalmente em viagens internacionais." },
        { title: "Folgas e escalas de trabalho", text: "Se a sua escala muda, informe as datas possíveis e se há flexibilidade. A cotação já sai com as combinações que cabem na sua folga." },
      ]}
      faq={[
        { q: "Como funciona o atendimento da GRG em Parauapebas?", a: "O atendimento é feito pelo WhatsApp (94) 99909-9386. Você conta o que procura, recebe as opções com valores e condições e decide com calma." },
        { q: "A GRG atende Canaã dos Carajás e Marabá?", a: "Sim. A agência atende toda a região e também viajantes que saem de outras cidades." },
        { q: "A agência é registrada?", a: "Sim. A GRG Viagens é cadastrada no Cadastur, o cadastro de prestadores de serviços turísticos do Ministério do Turismo, com o CNPJ 69.217.621/0001-28." },
        { q: "Posso pedir só a passagem?", a: "Sim. Passagens, hospedagem, passeios e locação de veículos podem ser cotados separadamente ou em um pacote." },
      ]}
    />
  );
}
