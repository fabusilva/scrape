// Entidade que representa um produto
export class Product {
  public titulo: string;
  public classificacao: string;
  public NAvaliacoes: string;
  public urlImagem: string;

  constructor(
    titulo: string,
    classificacao: string,
    NAvaliacoes: string,
    urlImagem: string
  ) {
    this.titulo = titulo;
    this.classificacao = classificacao;
    this.NAvaliacoes = NAvaliacoes;
    this.urlImagem = urlImagem;
  }
}
