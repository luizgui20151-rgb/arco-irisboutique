# 🌈 Arco-Íris Boutique Infantil — Catálogo & Atendente IA

Site real desenvolvido para a **Arco-Íris Boutique Infantil** (Ilhéus-BA), unindo design editorial de boutique, catálogo interativo com sacola pro WhatsApp e uma **Atendente Virtual com IA (Gemini)** protegida via Serverless Function na Vercel.

🔗 **Site no ar:** [https://arcoiris-boutique.vercel.app](https://arcoiris-boutique.vercel.app)

![Preview do site Arco-Íris Boutique Infantil](docs/preview.png)

## ✨ Funcionalidades

- **Vitrine editorial & Deck 3D interativo** com as peças reais da loja.
- **Status ao vivo no fuso de Ilhéus (`America/Bahia`)** — mostra se a loja está aberta ou fechada (Seg–Sex 09h–18h | Sáb 09h–13h).
- **Catálogo interativo (14 peças reais)** com filtro por categoria, busca em tempo real, **filtro por tamanho (`02` ao `16`)** e modal **Quick-View**.
- **Sacola persistente (`localStorage`)** com escolha de retirada/entrega/envio e disparo organizado direto para o WhatsApp da loja.
- **Consultora rápida em 15 segundos** para clientes buscando opções masculinas, teen, Kyly ou presentes.
- **Atendente IA integrada (`/api/chat`)** usando a **Gemini Interactions API** (`gemini-3.1-flash-lite` com fallback automático e memória multi-turn), respondendo em ~2–3s com base nos dados reais da loja.
- **Segurança aplicada:** chave `GEMINI_API_KEY` guardada exclusivamente como variável secreta no servidor (Vercel), **rate limit** por IP (10 req/min), validação de tamanho (500 caracteres) e escaping HTML.
- **SEO Local & Acessibilidade:** dados estruturados `JSON-LD` (`ClothingStore`), Open Graph para prévia rica no WhatsApp, `:focus-visible`, ARIA e `prefers-reduced-motion`.

## 🛠️ Tecnologias

- **Front-end:** HTML5, CSS3 e JavaScript puro (zero build pesado)
- **Back-end / IA:** Vercel Serverless Function (`api/chat.js`) + Google Gemini Interactions API
- **Hospedagem:** Vercel

## 🔒 Variáveis de Ambiente

Apenas 1 variável é necessária na Vercel (nunca commitar chaves no repositório):

```env
GEMINI_API_KEY=sua_chave_do_google_ai_studio
```

## 🚀 Rodando localmente

Basta abrir `index.html` no navegador ou subir com `vercel dev` para testar também a rota `/api/chat`.
