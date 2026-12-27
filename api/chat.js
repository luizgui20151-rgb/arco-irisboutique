const DADOS_LOJA = {
  loja: "Arco-Íris Boutique Infantil",
  instagram: "@arcoirisboutiqueinfantil",
  seguidoras: "8,8 mil",
  historia: "4 anos de loja; começou com uma arara no quarto até chegar à loja nova na Rua Jorge Amado.",
  endereco: "Rua Jorge Amado, Galeria Jorge Amado — Lojas 03 e 04 (em frente à Carmen Steffens), Centro, Ilhéus - BA",
  horario: {
    segunda_a_sexta: "09h às 18h",
    sabado: "09h às 13h",
    domingo: "Fechado",
  },
  whatsapp: "(73) 9156-6789",
  envio: "Retirada na loja nova, entregas em Ilhéus e envio para todo o Brasil (valores e prazos combinados pelo WhatsApp).",
  publico: "Kids e Teen (tamanhos 02 ao 16 + linha teen). Meninas, meninos, jeans masculino/feminino, meias, laços, tiaras e presilhas.",
  marcas: ["Siri Kids", "Petit Chuá", "Kyly", "Especial Festas & Natal"],
  pecas_em_destaque: [
    { nome: "Maiô Babado Arco-Íris", marca: "Siri Kids", categoria: "Moda Praia", tamanhos: ["04", "06", "08", "10", "12"], preco: "R$ 228,90" },
    { nome: "Biquíni Floral Verão", marca: "Siri Kids", categoria: "Moda Praia", tamanhos: ["04", "06", "08", "10", "12", "14"], preco: "R$ 238,90" },
    { nome: "Conjunto Limão Siciliano", marca: "Petit Chuá", categoria: "Conjuntos", tamanhos: ["02", "04", "06", "08", "10", "12", "14", "16"], preco: "Sob consulta no WhatsApp" },
    { nome: "Conjunto Gatinhos Coloridos", marca: "Petit Chuá", categoria: "Conjuntos", tamanhos: ["02", "04", "06", "08", "10", "12", "14", "16"], preco: "Sob consulta no WhatsApp" },
    { nome: "Vestido Natal Listrado Bordado", marca: "Especial Natal", categoria: "Vestidos & Festas", tamanhos: ["02", "04", "06", "08", "10"], preco: "Sob consulta no WhatsApp" },
    { nome: "Vestido Amarelo Babado com Laço", marca: "Especial Festas", categoria: "Vestidos & Festas", tamanhos: ["02", "04", "06", "08", "10", "12"], preco: "Sob consulta no WhatsApp" },
    { nome: "Conjunto Rosa Morangos Peplum", marca: "Novidade Stories", categoria: "Conjuntos", tamanhos: ["04", "06"], preco: "R$ 119,90" },
    { nome: "Conjunto Azul Morangos Coloridos", marca: "Novidade Stories", categoria: "Conjuntos", tamanhos: ["04", "06", "10"], preco: "R$ 119,90" },
    { nome: "Conjunto Quadriculado Colorido", marca: "Novidade Stories", categoria: "Conjuntos", tamanhos: ["04", "06", "12"], preco: "R$ 119,99" },
    { nome: "Macaquinho Listrado Morangos", marca: "Novidade Stories", categoria: "Conjuntos", tamanhos: ["04", "08", "10", "12", "14"], preco: "R$ 119,90" },
    { nome: "Conjunto Cherry Love Verde Menta", marca: "Novidade Stories", categoria: "Conjuntos", tamanhos: ["04", "06", "08", "10", "12"], preco: "Sob consulta no WhatsApp" },
    { nome: "Conjunto I Tomato You", marca: "Novidade Stories", categoria: "Conjuntos", tamanhos: ["04", "06", "08", "10", "12"], preco: "Sob consulta no WhatsApp" },
    { nome: "Vestido Listrado Rosa Gola Laço", marca: "Novidade Stories", categoria: "Vestidos & Festas", tamanhos: ["08"], preco: "Sob consulta no WhatsApp (último tamanho 8)" },
    { nome: "Vestido Amarelo Gola Morangos", marca: "Novidade Stories", categoria: "Vestidos & Festas", tamanhos: ["08"], preco: "Sob consulta no WhatsApp (último tamanho 8)" },
  ],
};

// Produtos ao vivo do Supabase (mesma fonte do catálogo e do painel admin).
// A chave publishable é pública por design; a leitura é protegida por RLS.
const SUPABASE_URL = "https://nunzvsqnkilsgxamxngz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_7rKTsB8OqjgxOmpQHQgf6A_hnP3oo9L";
let cacheProdutos = { em: 0, lista: null };

async function buscarProdutosAoVivo() {
  if (cacheProdutos.lista && Date.now() - cacheProdutos.em < 5 * 60_000) {
    return cacheProdutos.lista;
  }
  try {
    const url = `${SUPABASE_URL}/rest/v1/produtos?select=nome,marca,categoria,tamanhos,preco,descricao&disponivel=eq.true&order=ordem.asc,id.asc`;
    const resp = await fetch(url, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      },
      signal: AbortSignal.timeout(3000),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!Array.isArray(data) || !data.length) return null;
    const lista = data.map((p) => ({
      nome: p.nome,
      marca: p.marca,
      categoria: p.categoria,
      tamanhos: Array.isArray(p.tamanhos) ? p.tamanhos : [],
      preco: p.preco != null
        ? Number(p.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        : "Sob consulta no WhatsApp",
      ...(p.descricao ? { descricao: p.descricao } : {}),
    }));
    cacheProdutos = { em: Date.now(), lista };
    return lista;
  } catch {
    return null; // cai para os dados fixos abaixo
  }
}

async function montarInstrucaoSistema() {
  const produtosAoVivo = await buscarProdutosAoVivo();
  const dados = produtosAoVivo
    ? { ...DADOS_LOJA, pecas_em_destaque: produtosAoVivo }
    : DADOS_LOJA;
  return `
Você é a atendente virtual da Arco-Íris Boutique Infantil, em Ilhéus-BA.
Fale de forma acolhedora, simpática e objetiva em português do Brasil (respostas curtas e claras, perfeitas para ler no celular).

REGRAS IMPORTANTES:
- Responda SOMENTE com base nos dados reais abaixo. Nunca invente preços, descontos, prazos fixos ou estoque.
- Quando a pessoa pedir uma peça, cite pelo nome as peças da lista que combinam com o pedido (idade/tamanho/categoria), com tamanhos e preço quando houver.
- Para peças sem preço fixo, diga que o valor e a disponibilidade são confirmados no WhatsApp (73) 9156-6789.
- Se a pessoa procurar roupas de menino, teen, Kyly ou jeans, confirme que a loja tem e convide para pedir fotos no WhatsApp (73) 9156-6789.

DADOS REAIS DA LOJA:
${JSON.stringify(dados, null, 2)}
`.trim();
}

function extrairTexto(data) {
  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }
  const textos = [];
  for (const step of data?.steps || []) {
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      for (const part of step.content) {
        if (part?.type === "text" && typeof part.text === "string" && part.text) {
          textos.push(part.text);
        }
      }
    }
  }
  if (textos.length) return textos.join("\n").trim();

  for (const out of data?.outputs || []) {
    if (typeof out?.text === "string" && out.text) textos.push(out.text);
    else if (Array.isArray(out?.content)) {
      for (const c of out.content) {
        if (typeof c?.text === "string" && c.text) textos.push(c.text);
      }
    }
  }
  return textos.join("\n").trim();
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const MAX_MSG_CHARS = 500;
const historicoIps = new Map();

function checarRateLimit(req) {
  const agora = Date.now();
  const forwarded = String(req.headers["x-forwarded-for"] || "");
  const ip = (forwarded.split(",")[0] || req.socket?.remoteAddress || "anon").trim();

  if (historicoIps.size > 500) {
    for (const [k, lista] of historicoIps) {
      const recentes = lista.filter(t => agora - t < RATE_LIMIT_WINDOW_MS);
      if (recentes.length) historicoIps.set(k, recentes);
      else historicoIps.delete(k);
    }
  }

  const timestamps = (historicoIps.get(ip) || []).filter(t => agora - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) return false;
  timestamps.push(agora);
  historicoIps.set(ip, timestamps);
  return true;
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ api_configurada: Boolean(process.env.GEMINI_API_KEY) });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido." });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({
      error: "Atendente IA quase pronta! Só falta salvar a GEMINI_API_KEY nas Environment Variables da Vercel.",
    });
  }

  if (!checarRateLimit(req)) {
    return res.status(429).json({
      error: "Muitas perguntas seguidas! Aguarde 1 minutinho ou chame direto no WhatsApp (73) 9156-6789.",
    });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch {
    return res.status(400).json({ error: "JSON inválido." });
  }

  const mensagem = String(body.message || "").trim();
  if (!mensagem) {
    return res.status(400).json({ error: "Digite uma mensagem." });
  }
  if (mensagem.length > MAX_MSG_CHARS) {
    return res.status(400).json({
      error: `Pergunta muito longa (máximo ${MAX_MSG_CHARS} caracteres). Resuma ou chame no WhatsApp (73) 9156-6789.`,
    });
  }

  const prevIdRaw = body.previous_interaction_id ? String(body.previous_interaction_id).trim() : "";
  const prevId = /^[a-zA-Z0-9_-]{1,120}$/.test(prevIdRaw) ? prevIdRaw : "";

  try {
    const instrucaoSistema = await montarInstrucaoSistema();
    const modelos = ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-4-hydrogen"];
    let ultimoErro = "Tempo limite excedido";

    const chamarApi = async (model, comThinking) => {
      const payload = {
        model,
        system_instruction: instrucaoSistema,
        input: mensagem,
        generation_config: comThinking
          ? { thinking_level: "minimal", max_output_tokens: 260 }
          : { max_output_tokens: 260 },
      };
      if (prevId) {
        payload.previous_interaction_id = prevId;
      }

      const resp = await fetch("https://generativelanguage.googleapis.com/v1/interactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      const data = await resp.json().catch(() => ({}));
      return { resp, data };
    };

    for (const model of modelos) {
      try {
        let { resp, data } = await chamarApi(model, true);
        if (resp.status === 400 && /thinking/i.test(String(data?.error?.message || ""))) {
          ({ resp, data } = await chamarApi(model, false));
        }

        if (!resp.ok) {
          const msg = data?.error?.message || `HTTP ${resp.status}`;
          ultimoErro = `${model}: ${msg}`;
          if ([400, 404, 429, 500, 502, 503, 504].includes(resp.status)) continue;
          return res.status(resp.status).json({ error: ultimoErro });
        }

        const reply = extrairTexto(data);
        if (!reply) {
          ultimoErro = `${model}: resposta vazia`;
          continue;
        }
        return res.status(200).json({ reply, interaction_id: data.id });
      } catch (err) {
        ultimoErro = `${model}: ${err?.message || "timeout"}`;
      }
    }

    return res.status(503).json({ error: `A IA está sobrecarregada agora (${ultimoErro}). Tente novamente em instantes.` });
  } catch (erro) {
    return res.status(500).json({
      error: `Não consegui responder agora: ${erro?.message || "erro inesperado"}`,
    });
  }
}
