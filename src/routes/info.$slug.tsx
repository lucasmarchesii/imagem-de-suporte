import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ProsePage } from "@/components/store/page-shell";
import { Button } from "@/components/ui/button";

type InfoPage = {
  title: string;
  description: string;
  body: ReactNode;
};

const contact = (
  <>
    <p>
      E-mail:{" "}
      <a
        className="font-bold text-primary hover:underline"
        href="mailto:lucasmarchesigomes82@gmail.com"
      >
        lucasmarchesigomes82@gmail.com
      </a>
    </p>
    <p>
      WhatsApp:{" "}
      <a
        className="font-bold text-primary hover:underline"
        href="https://wa.me/5527997156325"
        target="_blank"
        rel="noopener noreferrer"
      >
        27 99715-6325
      </a>
    </p>
  </>
);

const pages: Record<string, InfoPage> = {
  sobre: {
    title: "Sobre a Sekai Paper",
    description:
      "A curadoria anime da Sekai Paper para a volta às aulas.",
    body: (
      <>
        <p>
          A Sekai Paper seleciona achados de volta às aulas e vestuário com tema anime para você
          montar seu kit sem garimpar a internet inteira. A gente pesquisa, compara e indica os
          favoritos; ao clicar em comprar, você finaliza na loja parceira, onde acontecem
          pagamento, entrega, troca e garantia.
        </p>
        <p>
          Não produzimos nem vendemos diretamente: nosso trabalho é a curadoria. As imagens são
          do produto anunciado, com ajuste leve de imagem; itens ilustrativos podem variar. Confira sempre cor, medidas e detalhes antes de finalizar.
        </p>
        <h2>Contato</h2>
        {contact}
      </>
    ),
  },
  contato: {
    title: "Contato",
    description: "Fale com a Sekai Paper por e-mail ou WhatsApp.",
    body: (
      <>
        <p>
          Dúvida sobre um produto, sugestão ou link quebrado? Chama a gente. Para dúvidas sobre um
          pedido já feito (entrega, troca, reembolso), fale direto com a loja onde a compra foi
          finalizada, porque é ela quem vende e entrega.
        </p>
        {contact}
      </>
    ),
  },
  privacidade: {
    title: "Política de privacidade",
    description: "Como a Sekai Paper trata dados: sem venda direta e sem coleta de pagamento.",
    body: (
      <>
        <p>
          Este site é uma vitrine de curadoria com links de afiliado (#publi). Não vendemos produtos aqui, não coletamos dados de
          pagamento e não pedimos cadastro para navegar ou clicar nos produtos.
        </p>
        <h2>O que pode ser coletado</h2>
        <ul>
          <li>
            Cookies e dados básicos de medição de audiência, quando ativos, para entender visitas e
            cliques.
          </li>
          <li>
            Dados que você enviar voluntariamente por e-mail ou WhatsApp, usados só para responder
            ao contato.
          </li>
        </ul>
        <h2>Links externos</h2>
        <p>
          Ao clicar em comprar, você vai para a loja do anúncio, que
          tem a própria política de privacidade e processa a compra. Não controlamos o tratamento
          de dados feito por ela.
        </p>
        <h2>Seus direitos</h2>
        <p>
          Você pode pedir informações, correção ou exclusão dos dados de contato que nos enviou pelo
          e-mail{" "}
          <a
            className="font-bold text-primary hover:underline"
            href="mailto:lucasmarchesigomes82@gmail.com"
          >
            lucasmarchesigomes82@gmail.com
          </a>
          .
        </p>
      </>
    ),
  },
  termos: {
    title: "Termos de uso",
    description: "Regras de uso da vitrine Sekai Paper: recomendação, sem venda direta.",
    body: (
      <>
        <p>
          A Sekai Paper é uma vitrine de recomendação. Não há venda direta, carrinho ou checkout
          neste site: a compra, o pagamento, a entrega, a troca e a garantia acontecem na loja
          indicada em cada produto.
        </p>
        <ul>
          <li>
            Preços, disponibilidade, frete e condições podem mudar sem aviso prévio.
          </li>
          <li>Fotos são do produto anunciado, com ajuste leve de imagem; itens ilustrativos podem variar. Confira cor, medidas e descrição no anúncio.</li>
          <li>
            Não são produtos oficiais nem licenciados das franquias citadas; as marcas pertencem aos
            seus titulares.
          </li>
          <li>
            O conteúdo deste site é para uso pessoal; não copie textos e imagens para uso comercial
            sem autorização.
          </li>
        </ul>
        <h2>Contato</h2>
        {contact}
      </>
    ),
  },
  "aviso-de-afiliado": {
    title: "Aviso de afiliado",
    description:
      "Transparência: links de afiliado, comissão sem custo extra e compra na loja parceira.",
    body: (
      <>
        <p>
          #publi — A Sekai Paper participa de programas de afiliados. Ao comprar pelos links deste
          site, podemos receber comissão sem custo adicional para você. Preços e disponibilidade
          podem mudar sem aviso. Quem vende e entrega é a loja do anúncio; trocas e garantia são
          com ela. Não são produtos oficiais nem licenciados das franquias citadas.
        </p>
        <p>
          A comissão não muda o preço que você paga. Mesmo assim, compare sempre preço final, frete,
          prazo e avaliações do vendedor na página do produto antes de finalizar a compra.
        </p>
      </>
    ),
  },
};

export const Route = createFileRoute("/info/$slug")({
  loader: ({ params }) => {
    const page = pages[params.slug];
    if (!page) throw notFound();
    return { title: page.title, description: page.description };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Sekai Paper` : "Sekai Paper" },
      {
        name: "description",
        content: loaderData?.description ?? "Sekai Paper — volta às aulas no modo anime.",
      },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.title} — Sekai Paper` : "Sekai Paper",
      },
      { property: "og:description", content: loaderData?.description ?? "" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: InfoRoute,
  notFoundComponent: () => (
    <div className="container-store py-24 text-center">
      <p className="font-display text-3xl uppercase text-ink">Página não encontrada</p>
      <Button variant="manga" className="mt-6" asChild>
        <Link to="/">Voltar ao início</Link>
      </Button>
    </div>
  ),
});

function InfoRoute() {
  const { slug } = Route.useParams();
  const page = pages[slug];
  if (!page) return null;
  return (
    <ProsePage eyebrow="Sekai Paper" title={page.title} description={page.description}>
      {page.body}
    </ProsePage>
  );
}
