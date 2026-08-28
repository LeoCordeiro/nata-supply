# Nata Supply — sistema de cor medido

Cores medidas por frequência de pixel na arte da marca, não estimadas.

## Paleta da marca

| papel | hex | presença na arte |
|---|---|---|
| verde-mata | `#013522` | 84,8% — é a cor da marca, não um fundo neutro |
| off-white | `#FAF5EE` | 8,8% |
| laranja | `#FC5D0B` | 5,6% |



## Contraste medido (WCAG 2.1)

| par | ratio | AA texto | AA grande |
|---|---|---|---|
| off-white sobre verde | 12,62 | ✅ | ✅ |
| verde sobre off-white | 12,62 | ✅ | ✅ |
| laranja sobre verde | 4,38 | ❌ | ✅ |
| verde sobre laranja | 4,38 | ❌ | ✅ |
| **laranja sobre off-white** | **2,89** | ❌ | ❌ |
| **off-white sobre laranja** | **2,89** | ❌ | ❌ |

### O achado que estrutura o layout

**O laranja da marca reprova como texto nos dois fundos da marca.** E off-white
sobre laranja reprova também — ou seja, **botão laranja não pode ter texto branco**.

Consequências, não sugestões:
- laranja `#FC5D0B` = acento gráfico e superfície. Nunca texto de leitura.
- botão laranja → texto **verde-mata** `#013522`, mínimo 18px bold (4,38 passa só como texto grande)
- par de trabalho para todo texto: off-white sobre verde, ou verde sobre off-white

### Acentos de texto derivados (mesmo matiz H=20)

| token | hex | sobre | ratio |
|---|---|---|---|
| laranja-claro | `#FF8648` | verde `#013522` | 5,71 ✅ |
| laranja-fundo | `#B24208` | off-white `#FAF5EE` | 5,27 ✅ |

## Arquivos

| arquivo | uso |
|---|---|
| `logo.svg` | selo completo, quadrado |
| `logo-simbolo.svg` | símbolo solto — **só sobre verde** |
| `logo-selo.svg` | símbolo em selo verde — **para fundo claro** |
| `logo-simbolo-claro.svg` | símbolo com a fita em verde, para papel sem selo |
| `favicon.svg` | favicon |

Sobre fundo claro o símbolo solto **desaparece**: a fita é `#FAF5EE` e o papel
também. Em base clara usa-se o selo.
