import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/site";
import { formatPhone } from "@/lib/format";
import { abs } from "@/lib/seo";
import { contactHref } from "@/lib/whatsapp";

const path = "/privacidade";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a GRG Viagens trata os dados de quem usa o site e pede uma cotação pelo WhatsApp.",
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "GRG Viagens",
    url: abs(path),
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "GRG Viagens: agência de viagens" }],
  },
};

const sections: { title: string; paragraphs: string[] }[] = [
  {
    title: "O que o formulário faz",
    paragraphs: [
      "O pedido de cotação pergunta seu nome, a origem, o destino, as datas, a quantidade de viajantes e, se houver crianças, a idade delas. Orçamento, hospedagem e observações são opcionais.",
      "Essas respostas são usadas no seu próprio navegador para montar uma mensagem. O site não envia nem guarda o que você digitou. A GRG só recebe os dados quando você toca em enviar no WhatsApp.",
    ],
  },
  {
    title: "Como a GRG usa os dados que você envia",
    paragraphs: [
      "Os dados da conversa servem para responder ao seu contato, pesquisar opções e preparar a cotação. Se você confirmar a viagem, podem ser pedidos dados adicionais, como os dos documentos dos passageiros, necessários para as reservas.",
      "Para cotar e reservar, as informações necessárias podem ser compartilhadas com os fornecedores da viagem, como companhias aéreas, hotéis, locadoras e operadoras.",
      "Dados de crianças e adolescentes devem ser enviados apenas pelos pais ou responsáveis.",
    ],
  },
  {
    title: "Medição de acesso",
    paragraphs: [
      "O site usa a Vercel Analytics e o Vercel Speed Insights para contar visitas, cliques em botões e medir a velocidade das páginas, sem cookies de publicidade. Nenhum evento leva o que você digitou no formulário.",
      "Como em qualquer site, o serviço de hospedagem processa dados técnicos da conexão, como o endereço IP, para entregar as páginas e manter a segurança.",
    ],
  },
  {
    title: "Outros serviços",
    paragraphs: [
      "O WhatsApp e o Instagram têm as próprias políticas de privacidade, que valem quando você usa esses serviços.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      "A Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018) garante, entre outros, o direito de confirmar se há tratamento dos seus dados, acessá-los, corrigi-los e pedir a exclusão, nos casos previstos em lei.",
      "Para exercer esses direitos ou tirar dúvidas, fale com a GRG pelo WhatsApp informado abaixo.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main id="conteudo" className="bg-white pt-[calc(var(--header-h)+2rem)]">
      <div className="wrap pb-20 lg:pb-28">
        <Breadcrumbs items={[{ name: "Política de privacidade", path }]} />
        <h1 className="display mt-6 max-w-[20ch] text-[clamp(2.25rem,1rem+4.6vw,4.5rem)] text-abyss">
          Política de privacidade
        </h1>
        <p className="lead mt-6 max-w-[40rem] text-ink/90">
          Você pede a cotação sem criar cadastro, e nada é enviado sem a sua confirmação. Veja como os seus dados são
          tratados.
        </p>
        <div className="mt-12 max-w-[44rem]">
          {sections.map((s) => (
            <section key={s.title} className="border-t border-mist py-8">
              <h2 className="display text-[clamp(1.5rem,2.6vw,2rem)] text-abyss">{s.title}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-ink/90">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <div className="rounded-xl bg-paper px-5 py-5 text-ink/90">
            <p>
              Responsável: {siteConfig.name}, CNPJ {siteConfig.cnpj}. Contato:{" "}
              <a
                href={contactHref("Olá, GRG! Tenho uma dúvida sobre os meus dados pessoais.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-royal underline underline-offset-4"
              >
                WhatsApp {formatPhone(siteConfig.whatsappNumber)}
              </a>
              .
            </p>
            <p className="mt-2 text-sm text-ink/75">Atualizada em 22 de dezembro de 2026.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
