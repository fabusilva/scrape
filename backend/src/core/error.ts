// Classe base para erros personalizados que podem ocorrer na aplicação
export class BaseError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message); // Mensagem de erro
    this.statusCode = statusCode; // Define o código HTTP padrão (500 se não informado)
  }
}

export class BadRequestError extends BaseError {
  constructor(message: string = "Requisição inválida") {
    super(message, 400); // Passa mensagem e código 400 para BaseError
  }
}

export class ServiceUnavailableError extends BaseError {
  constructor(message = "Serviço temporariamente indisponível") {
    super(message, 503); // Passa mensagem e código 503 para BaseError
  }
}
