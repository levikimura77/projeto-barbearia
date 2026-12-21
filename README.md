# Corte Nobre

**Estilo é identidade.** Corte Nobre é o site demonstrativo de uma barbearia premium fictícia em Recife, Pernambuco. O projeto reúne catálogo de serviços, equipe, galeria de cortes, apresentação do espaço e uma simulação de agendamento.

## Como rodar

Use **Node.js 24** e **pnpm 11**, as versões usadas na validação do projeto. Abra o terminal na pasta do projeto e execute:

```bash
pnpm install
pnpm dev
```

Abra o endereço indicado no terminal, normalmente [http://localhost:5173](http://localhost:5173).

Para gerar e conferir a versão de produção:

```bash
pnpm build
pnpm preview
```

O build verifica o TypeScript e gera os arquivos estáticos em `dist/`. O comando `pnpm preview` abre um servidor local para conferir essa versão.

## Publicação

O projeto inclui um workflow para publicar no GitHub Pages. Veja o [passo a passo de publicação](PUBLICACAO.md) para criar o repositório, ativar o Pages e enviar atualizações.

## Como usar o site

- **Serviços** — filtre o catálogo por categoria e clique em **Agendar** para abrir o formulário com o serviço selecionado.
- **Agendamento** — escolha serviço, barbeiro, data e horário. Preencha os contatos, revise o resumo e confirme a simulação.
- **Galerias** — as fotos de **Estilo em detalhe** e **Conheça a casa** deslizam automaticamente. Use a pausa, as setas ou o gesto lateral no celular. Clique em uma foto para ampliá-la. Com a preferência de movimento reduzido ativa, a navegação é manual.
- **Clube Premium** — consulte os benefícios e as condições da assinatura de R$ 99,90 por mês e simule o interesse.

## Onde personalizar

| O que editar | Arquivo ou pasta |
| --- | --- |
| Serviços, preços, equipe, horários, galeria, contatos e perguntas frequentes | [`src/data.ts`](src/data.ts) |
| Cores, tipografia e layout | [`src/styles.css`](src/styles.css) |
| Logotipos, símbolo e favicon | [`public/brand/`](public/brand/) |
| Fotografias em WebP | [`public/images/`](public/images/) |
| Título, descrição e metadados para compartilhamento | [`index.html`](index.html) |

Para habilitar o envio pelo WhatsApp, preencha `business.whatsapp` em `src/data.ts` com o número comercial autorizado no formato `55 + DDD + número`, somente dígitos. Use `business.instagram`, `business.address`, `business.route`, `business.mapLink` e `business.mapEmbed` para configurar o perfil e a localização.

A demonstração usa horários ilustrativos e simula reservas e interesse no clube. O formulário mantém os dados apenas enquanto está aberto. Uma operação comercial exige integração com uma agenda real e revisão dos dados de contato. O bloqueio de indexação está configurado em [`index.html`](index.html) e [`public/robots.txt`](public/robots.txt). O [sitemap](public/sitemap.xml) recebe o endereço oficial do Pages durante a publicação.

## Tecnologia e identidade

O site foi feito com React, TypeScript, Vite e Lucide. Usa Barlow Condensed nos títulos, Inter Variable nos textos e uma paleta de preto e branco com detalhes em vermelho e azul. Os prompts das fotografias geradas para o projeto estão em [`IMAGENS.md`](IMAGENS.md).

A sequência institucional e os contadores tiveram como referência a [TROIS Barbearia](https://www.troisbarbearia.com.br/). O contraste e a apresentação dos serviços foram inspirados na [Barbearia Hermanos](https://barbeariahermanos.com.br/).

