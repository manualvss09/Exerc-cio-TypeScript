export interface Produto {
    categoria: string;
    quantidade: number;
  }
  
  export const contaEstoque = (produtos: Produto[]): Record<string, number> => {
    const produtosAcc = produtos.reduce((acc, produto) => {
      acc[produto.categoria] = (acc[produto.categoria] || 0) + produto.quantidade;
      return acc;
    }, {});
    return produtosAcc;
  };
    

