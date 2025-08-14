import jsdom from "jsdom";
import axios from "axios";
import { Product } from "../core/product.entity";
import {
  BadRequestError,
  BaseError,
  ServiceUnavailableError,
} from "../core/error";
const { JSDOM } = jsdom;

export class FindProductService {
  async execute(keyword: string): Promise<Product[]> {
    try {
      // Monta a URL da pesquisa, codificando caracteres especiais. Ex: "celular samsung" vira "celular%20samsung"
      const url = `https://www.amazon.com.br/s?k=${encodeURIComponent(
        keyword
      )}`;
      // Faz a requisição HTTP para a Amazon
      const response = await axios.get(url, {
        // Evita tenta bloqueio por bot da Amazon
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8",
          "Accept-Language": "pt-BR,pt;q=0.9",
          "Accept-Encoding": "gzip, deflate, br",
          Referer: "https://www.amazon.com.br/",
          DNT: "1",
          "Upgrade-Insecure-Requests": "1",
        },
      });
      // Lança erro caso a requisição seja inválida
      // Não tratei o erro 404 (conteúdo não encontrado) pois se o conteúdo não for encontrado, não significa que a requisição falhou, apenas que não há produtos para a pesquisa
      if (response.status === 400) {
        throw new BadRequestError("Falha na busca de produtos");
      }
      // Utiliza o JSDOM para manipular o HTML e extrair os produtos
      const dom = new JSDOM(response.data);
      const document = dom.window.document;

      // Seleciona os elementos que contêm os produtos
      // Os elementos foram identificados através do inspetor do navegador, verificando a estrutura HTML da página de resultados da Amazon
      const productElements = document.querySelectorAll(
        'div[role="listitem"][data-asin]:not([data-asin=""])'
      );

      const products: Product[] = [];
      // extrai as informações necessária para construir cada produto
      productElements.forEach((p) => {
        // Verifica se o elemento contém informação valida caso contrário atribui uma string vazia
        const titulo = p.querySelector("h2 span")?.textContent?.trim() || "";
        const classificacao =
          p.querySelector("span.a-icon-alt")?.textContent?.trim() || "";
        const NAvaliacoes =
          p
            .querySelector("a.a-link-normal .a-size-base")
            ?.textContent?.trim() || "";
        const urlImagem =
          p.querySelector("img.s-image")?.getAttribute("src") || "";

        // adiciona o produto ao array de produtos
        products.push(
          new Product(titulo, classificacao, NAvaliacoes, urlImagem)
        );
      });

      return products;
    } catch (error: any) {
      // Repassa erros personalizados já tratados
      if (error instanceof BaseError) {
        throw error;
      }
      // Trata erros de requisição inválida ou serviço indisponível
      if (error.code === "ECONNABORTED" || error.response?.status === 503) {
        throw new ServiceUnavailableError(
          "Amazon está indisponível no momento"
        );
      }
      // Lança um erro genérico se não for um erro conhecido
      console.error("Error fetching products:", error);
      throw new Error("Failed to fetch products");
    }
  }
}
