# Prof. Dr. Danilo Lovisaro do Nascimento

Site institucional e acadêmico. Professor universitário de Direito.

## Stack

HTML estático puro, sem build, sem framework, sem npm. Deploy direto na Vercel.

- `index.html` e demais páginas, cada uma com o CSS inline no `<head>`
- `assets/js/main.js` — reveal ao rolar, menu mobile, filtro da biblioteca e formulário
- `assets/fonts/` — Lora (títulos) e Inter (texto), self-hosted, `font-display: optional`
- `assets/img/` — retratos, selo da marca e favicon

O CSS está inline dentro de cada página de propósito: eliminou o bloqueio de
renderização e levou o Lighthouse mobile de 94 para 100. Para alterar estilo,
edite o bloco `<style>`. Como o site tem sete páginas, uma mudança de estilo
precisa ser replicada em todas, ou o CSS volta a ser um arquivo externo.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home com retrato em destaque e as últimas seis publicações |
| `biografia.html` | Biografia, formação, atuação profissional e carreira acadêmica |
| `producao-cientifica.html` | Livros, capítulos, artigos, trabalhos apresentados e Lattes |
| `biblioteca.html` | Materiais para download, com filtro por categoria e sem cadastro |
| `galeria.html` | Registro de eventos, conferências, podcasts e premiações |
| `publicacoes.html` | Lista completa de publicações, em formato de blog |
| `contato.html` | Formulário de contato e canais diretos |

## Performance

Lighthouse mobile, throttle real de dispositivo (`--throttling-method=devtools`):

| Página | Perf | A11y | Práticas | SEO |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 100 |
| Biblioteca | 100 | 100 | 100 | 100 |
| Publicações | 100 | 100 | 100 | 100 |
| Galeria | 100 | 100 | 100 | 100 |
| Produção científica | 100 | 100 | 100 | 100 |

Regras que sustentam o número, não quebre sem medir de novo:
- `font-display: optional` em todos os `@font-face`, é o que segura o CLS em zero
- `width` e `height` explícitos em toda imagem, ou `aspect-ratio` no CSS
- `loading="lazy"` abaixo da dobra, nunca no retrato do hero
- preload apenas das duas fontes críticas
- watchdog de 3 s no `<head>`: se o JS não sinalizar, a classe `.js` cai e todo o
  conteúdo escondido por animação aparece

## Formulário de contato

Não há backend. O formulário monta a mensagem e abre o cliente de e-mail do
visitante (`mailto:`), enviando para o endereço definido no atributo
`data-contact-form` da tag `<form>`, em `contato.html`.

Para envio automático sem depender do cliente de e-mail, trocar por um serviço
de formulário (Formspree, Web3Forms ou similar). É uma linha no `main.js`.

## Pendências antes de publicar

Todo o conteúdo textual é um rascunho estruturado, escrito para dar forma ao
site. Precisa ser revisado e substituído pelas informações reais:

1. **Biografia**: datas, instituições de formação e cargos exercidos.
2. **Produção científica**: títulos reais de livros, artigos e trabalhos, além do
   link do Currículo Lattes (hoje aponta para `#`).
3. **Biblioteca**: os arquivos para download ainda não existem. Subir os PDFs e
   apresentações em `assets/downloads/` e apontar os links.
4. **Publicações**: os seis textos são exemplos. Substituir por conteúdo real.
5. **Galeria**: apenas três fotos disponíveis. Os três espaços restantes estão
   reservados e devem receber fotos de eventos.
6. **E-mail de contato**: hoje está `contato@danilolovisaro.com.br`, que é uma
   suposição. Confirmar o endereço real.
7. **Domínio**: definir e configurar.
