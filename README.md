# Nata Supply

Site institucional da Nata Supply — abastecimento para estabelecimentos em Resende
e região: alimentos, bebidas e insumos para bar, restaurante, mercado e padaria,
num pedido só.

## Rodar localmente

```bash
python serve.py
```

Ou dois cliques em `iniciar.bat`. → http://localhost:3020

Site estático: não há build, dependência ou processo de instalação. `serve.py` é um
servidor de desenvolvimento com o tipo MIME correto para os arquivos servidos.

## Páginas

| arquivo | conteúdo |
|---|---|
| `index.html` | início — processo, categorias atendidas, chamada final |
| `cotacao.html` | solicitar cotação (abre com o formulário) |
| `parceiro.html` | cadastro de parceiro (abre com o formulário) |
| `planos.html` | modelos de parceria |
| `repasse.html` | política de repasse ao parceiro |

## Estrutura

```
assets/
  css/      estilos e declarações de fonte
  fonts/    Inter e Space Grotesk auto-hospedadas
  icons/    ícones de app e apple-touch
  img/      fotos das categorias (créditos em CREDITOS.json)
  js/       site.js (contatos) · formulario.js · scene-and-animations.js
  vendor/   bibliotecas de terceiros
marca/      logo em SVG, favicon e sistema de cor
```

## Onde mexer em quê

- **Contato (WhatsApp, e-mail, redes):** `assets/js/site.js` e o rodapé das páginas.
- **Cor:** `marca/SISTEMA-DE-COR.md` traz a paleta com o contraste já medido. Cor
  nova sem passar por lá tende a reprovar em acessibilidade.
- **Formulários:** `assets/js/formulario.js`. Ambos entregam por WhatsApp com
  prefixo `[COTACAO]` / `[PARCEIRO]`.
- **Cena de fundo e animações:** `assets/js/scene-and-animations.js`.

## Publicação

Hospedagem estática. Com o Netlify, basta conectar o repositório: `netlify.toml`
já traz a configuração (sem build, publicação da raiz e cabeçalhos de segurança).

## Pendências

- Nav sem menu no celular — os links do topo somem abaixo de 768px.
- Textos dos modelos de parceria a revisar com a empresa.
- Prazos da política de repasse a confirmar contra a operação real.
