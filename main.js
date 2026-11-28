const { createApp } = Vue;

createApp({
  data() {
    return {
      contador: 0,
      menuAberto: false,
      // Cenário C — Vitrine + Carrinho
      produtos: [
        { id: 1, nome: 'Caderno', preco: 15.00, icone: '📒' },
        { id: 2, nome: 'Apontador', preco: 1.20, icone: '✏️' },
        { id: 3, nome: 'Estojo', preco: 8.50, icone: '👝' }
      ],
      carrinho: []
    };
  },
  methods: {
    adicionarCarrinho(p) { this.carrinho.push(p); },
    removerCarrinho(idx) { this.carrinho.splice(idx, 1); }
  }
}).mount('#app');
