/* ============================================================
   COMO ADICIONAR UM PROJETO
   ------------------------------------------------------------
   1. Copie a imagem do projeto para a pasta  imagens/
   2. Copie um bloco { ... } de uma das listas abaixo, cole no
      FIM da lista e troque os textos.  Não esqueça da vírgula
      entre os blocos.

   LISTA 1 (projetos): cards grandes que "empilham" ao rolar.
   LISTA 2 (projetosExtras): cards pequenos só com imagem e título.
   ============================================================ */

// ---------- LISTA 1: projetos em destaque ----------
const projetos = [

    
    {
        categoria: "e-commerce",
        titulo: "Amazon Products & Customer Reviews",
        descricao: "Análise de produtos e avaliações da Amazon utilizando SQL e Power BI, explorando categorias, preços, descontos e indicadores de satisfação dos clientes.",
        imagem: "imagens/amazon-dashboard.png",
        alt: "Dashboard de análise de produtos e avaliações da Amazon",
        links: [
            {
                texto: "Abrir dashboard →",
                url: "https://app.powerbi.com/view?r=eyJrIjoiYmQ1MGE1YjctMmRmZi00ZjZlLWE5YTgtMTM5ZmZhOGJjZDM5IiwidCI6IjgzZWE2ZGJmLTkzYTQtNGZmNy05NTk4LTNhZDA4NWIwNWU4MyJ9"
            },
            {
                texto: "README no GitHub ↗",
                url: "https://github.com/MatheusFernandesCarillo/amazon-products-reviews-analysis"
            }
        ]
    }
,
    {
        categoria: "marketing",                  // aparece em "01 · marketing" (a numeração é automática)
        titulo: "Mídia Digital",
        descricao: "ROI, funil de conversão e benchmarking de marcas, com Star Schema e DAX.",
        imagem: "imagens/dash5.png",
        alt: "Painel de mídia digital",
        links: [
            { texto: "Abrir dashboard →",   url: "https://app.powerbi.com/view?r=eyJrIjoiYWE4NWQ0NmUtZDk5OS00MTdlLTk3MmYtODUyNWM4NzllYmFhIiwidCI6IjgzZWE2ZGJmLTkzYTQtNGZmNy05NTk4LTNhZDA4NWIwNWU4MyJ9" },
            { texto: "README no GitHub ↗", url: "https://github.com/MatheusFernandesCarillo/media-performance-dashboard" }
        ]
    },
    {
        categoria: "varejo",
        titulo: "Vendas de Supermercado",
        descricao: "Vendas por período, filial, clientes, produtos e desempenho financeiro.",
        imagem: "imagens/dash4.png",
        alt: "Painel de vendas",
        links: [
            { texto: "Abrir dashboard →",    url: "pages/dashboards-powerbi/dashboard-vendas-bi.html" },
            { texto: "Análise completa →",   url: "pages/dashboards-analisados/dashboard-supermercado.html" }
        ]
    },
    {
        categoria: "imobiliário",
        titulo: "Mercado Imobiliário",
        descricao: "Tendências de mercado, perfil de clientes e benchmark competitivo.",
        imagem: "imagens/dash3.png",
        alt: "Painel imobiliário",
        links: [
            { texto: "Abrir dashboard →", url: "https://app.powerbi.com/view?r=eyJrIjoiMDk4YWJiODAtOTg5OS00ZWQ3LTk0MjgtNzQ4NWQzZjk0ZGI5IiwidCI6IjgzZWE2ZGJmLTkzYTQtNGZmNy05NTk4LTNhZDA4NWIwNWU4MyJ9&pageName=ReportSection&navContentPaneEnabled=false" }
        ]
    }
    // ,{ ...novo projeto aqui... }
];

// ---------- LISTA 2: projetos menores (Python etc.) ----------
const projetosExtras = [
    {
        titulo: "Análise de Jogos · Python ↗",
        imagem: "imagens/dash1.png",
        alt: "Dashboard de análise de jogos",
        url: "https://matheusfernandescarillo.github.io/analise-jogos"
    },
    {
        titulo: "Animes (MyAnimeList) · Python ↗",
        imagem: "imagens/dash2.png",
        alt: "Dashboard de análise de animes (MyAnimeList)",
        url: "https://matheusfernandescarillo.github.io/analise-animes"
    }
    // ,{ ...novo projeto aqui... }
];

/* ============================================================
   A PARTIR DAQUI NÃO PRECISA MEXER
   ============================================================ */

// Cores dos cards grandes (se acabarem, volta ao primeiro). Cada um: fundo, borda, cor do texto.
const paletas = [
    { fundo: "#11142a", borda: "#2b3158", texto: "#aab2c8" },
    { fundo: "#1a1424", borda: "#4a3050", texto: "#bdb3c9" },
    { fundo: "#101d20", borda: "#28494c", texto: "#a9c2c3" },
    { fundo: "#1b1a10", borda: "#4d4a28", texto: "#c2c0a0" },
    { fundo: "#1a1414", borda: "#502e2e", texto: "#c9b3b3" }
];

function renderizarProjetos() {
    const destaque = document.getElementById('projetos-destaque');
    if (destaque) {
        destaque.innerHTML = projetos.map((p, i) => {
            const c = paletas[i % paletas.length];
            const num = String(i + 1).padStart(2, '0');
            return `
<article style="position: sticky; top: ${24 + i * 24}px; background: ${c.fundo}; border: 1px solid ${c.borda}; border-radius: 24px; padding: 32px; display: flex; flex-wrap: wrap; align-items: center; gap: 32px; box-shadow: 0 -12px 40px rgba(0,0,0,0.5)">
<div style="flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
<div style="font-family: 'JetBrains Mono', monospace; color: #c6f432">${num} · ${p.categoria}</div>
<h3 style="margin: 0; font-family: Sora, sans-serif; font-size: 28px; line-height: 1.2">${p.titulo}</h3>
<p style="margin: 0; color: ${c.texto}">${p.descricao}</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px 24px">${(p.links || []).map(l => `<a href="${l.url}" style="padding: 10px 0; font-weight: 600">${l.texto}</a>`).join('')}</div>
</div>
<img src="${p.imagem}" alt="${p.alt || p.titulo}" style="flex: 1.8 1 440px; min-width: 0; width: 100%; height: auto; border-radius: 14px">
</article>`;
        }).join('');
    }

    const extras = document.getElementById('projetos-extras');
    if (extras) {
        extras.innerHTML = projetosExtras.map(p => `
<a class="rev" href="${p.url}" style="flex: 1 1 320px; min-width: 0; color: #eef1fa; display: flex; flex-direction: column; gap: 12px">
<img src="${p.imagem}" alt="${p.alt || p.titulo}" style="display: block; width: 100%; height: auto; border-radius: 18px">
<span style="font-family: Sora, sans-serif; font-weight: 600; font-size: 20px">${p.titulo}</span>
</a>`).join('');
    }
}

document.addEventListener('DOMContentLoaded', renderizarProjetos);
