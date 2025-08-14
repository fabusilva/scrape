# Backend

Projeto backend desenvolvido com **Express**, **TypeScript** e rodando com **Bun**.  
Inclui o uso de **Axios**, **JSdom** e suporte a **CORS**.

## Tecnologias

- [Express](https://expressjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Bun](https://bun.sh/)
- [Axios](https://axios-http.com/)
- [JSdom](https://github.com/jsdom/jsdom)
- [CORS](https://www.npmjs.com/package/cors)

## Instruções

- Configure um projeto Bun com as dependências necessárias (**express**, **axios** e **jsdom**).
- Escreva um script usando o **Axios** para buscar o conteúdo da página de resultados de pesquisa da Amazon para uma determinada palavra-chave.
- Use **JSDOM** para analisar o conteúdo HTML e extrair os seguintes detalhes para cada listagem de produto na primeira página:
  - Título do produto
  - Classificação (estrelas de cinco)
  - Número de avaliações
  - URL da imagem do produto
- Crie um endpoint `/api/scrape` onde uma solicitação **GET** com um parâmetro de consulta `keyword=yourKeyword` inicia o processo de extração e retorna os dados extraídos no formato **JSON**.

## Instalação

- Clone o repositório

  ```bash
  git clone https://github.com/fabusilva/scrape.git
  ```

- Entre na pasta do projeto

  ```bash
  cd backend
  ```

- Instale as dependências com Bun

  ```bash
  bun install
  ```

- Inicie o servidor de desenvolvimento

  ```bash
  bun run dev
  ```

  Ou

  ```bash
  bun dev
  ```

## Estrutura do Projeto

O projeto segue os princípios da **Clean Architecture**, adaptados conforme a necessidade da aplicação.

```bash
backend/
├─ src/
│ ├─ app/
│ │ └─ find-product.service.ts # Contém a lógica de negócio para buscar produtos (use case)
│ ├─ core/
│ │ ├─ error.ts # Definição de erros personalizados do sistema
│ │ └─ product.entity.ts # Entidade Product
│ ├─ infra/
│ │ ├─ find-product.controller.ts # Controller que recebe requisições HTTP e chama o service correspondente
│ │ └─ product.router.ts # Define as rotas relacionadas a produtos
│ └─ server.ts # Configuração do servidor Express e middlewares
├─ .gitignore
├─ bun.lock
├─ index.ts # Arquivo de entrada do Bun, que importa e inicia o servidor
├─ package.json
└─ tsconfig.json
```

## Documentação da rota da aplicação

**Base URL:** `http://localhost:8000/api/`

### Resposta genérica esperada com dados do produto

```json
[
  {
    "titulo": "Tilibra 305421 Universitário 10 Matérias Zip - Caderno Espiral, Capa Dura, 160 Folhas, Preto",
    "classificacao": "4,8 de 5 estrelas",
    "NAvaliacoes": "27.681",
    "urlImagem": "https://m.media-amazon.com/images/I/41MAVv4bJPL._AC_UL320_.jpg"
  },
  {
    "titulo": "Confetti - Caderno Escolar 1/4 80 Folhas Capa Bronze",
    "classificacao": "4,7 de 5 estrelas",
    "NAvaliacoes": "2.992",
    "urlImagem": "https://m.media-amazon.com/images/I/713IGORS9fL._AC_UL320_.jpg"
  },
  {
    "titulo": "Tilibra - Caderno Espiral Capa Flexível 1/4 Zip Preto 48 Folhas",
    "classificacao": "4,6 de 5 estrelas",
    "NAvaliacoes": "883",
    "urlImagem": "https://m.media-amazon.com/images/I/51YNoo6JiRL._AC_UL320_.jpg"
  }
]
```

### Buscar produto pela keyword

```http
  GET http://localhost:8000/api/scrape/**colocar keyword**
```

| Parâmetro | Tipo     | Local    | Descrição                        |
| --------- | -------- | -------- | -------------------------------- |
| `keyword` | `string` | `params` | **Obrigatório**. Nome do produto |

### Erros esperados pela aplicação

| Código | Descrição                            | Quando ocorre                                                                 |
| ------ | ------------------------------------ | ----------------------------------------------------------------------------- |
| 400    | Requisição inválida                  | Quando o parâmetro `keyword` é inválida ou a requisição axios falha           |
| 500    | Erro interno do servidor             | Quando ocorre uma falha não tratada durante a execução do service             |
| 503    | Serviço temporariamente indisponível | Quando a Amazon ou o serviço externo está fora do ar ou bloqueia a requisição |

#### 503 - Serviço temporariamente indisponível

```json
{
  "error": "Amazon está indisponível no momento"
}
```

#### 500 - Erro interno do servidor

```json
{
  "error": "Falha interna no servidor"
}
```

#### 400 - Requisição inválida

```json
{
  "error": "Keyword deve ser fornecida."
}
```

```json
{
  "error": "Falha na busca de produtos"
}
```
