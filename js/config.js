/* =========================================================
   VÉRTICE — Configuração geral
   ⚠️ SUBSTITUIR ANTES DO LANÇAMENTO
   Enquanto placeholder = true, estes dados aparecem no site
   com um contorno vermelho tracejado.
   ========================================================= */
window.VERTICE_CONFIG = {
  // Email para pedidos de orçamento (aparece em destaque no fundo de todas as páginas)
  quoteEmail: "orcamentos@SEU-DOMINIO.pt",
  // Email geral
  email: "ola@SEU-DOMINIO.pt",

  // WhatsApp em formato internacional, só dígitos (ex.: 351912345678)
  whatsapp: "351900000000",
  phoneDisplay: "+351 900 000 000",

  // Mudar para false depois de preencher os dados reais
  placeholder: true,

  // Opcional: endpoint para receber o formulário (Formspree, Getform...).
  // Vazio = o formulário abre o email do visitante já preenchido.
  formEndpoint: "",

  // Notícias automáticas do blogue (função da Vercel em /api/news)
  newsEndpoint: "/api/news",

  socials: [
    { name: "Instagram", url: "https://instagram.com/SUBSTITUIR" },
    { name: "LinkedIn",  url: "https://linkedin.com/company/SUBSTITUIR" },
    { name: "Behance",   url: "https://behance.net/SUBSTITUIR" }
  ]
};
