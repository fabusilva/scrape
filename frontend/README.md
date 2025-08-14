# Frontend - Scrape de Produtos

Frontend do projeto utilizando **React** e **Vite**, com **JavaScript**, rodando com **Bun**.  
Permite buscar produtos por palavra-chave e exibir os resultados de forma clara.

## Tecnologias

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)
- [Bun](https://bun.sh/)

## Funcionalidades

- Campo de entrada para inserir a palavra-chave da pesquisa.
- Botão para iniciar a busca de produtos.
- Exibição dos resultados em cards com:
  - Imagem do produto
  - Título
  - Classificação
  - Número de avaliações
- Mensagens de status da busca:
  - **Sucesso**: fundo verde
  - **Erro**: fundo vermelho
  - **Alerta**: fundo amarelo
- Mensagens desaparecem automaticamente após 5 segundos.

## Instalação

- Clone o repositório

  ```bash
  git clone https://github.com/fabusilva/scrape.git
  ```

- Entre na pasta do projeto

  ```bash
  cd frontend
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

  > Após executar `bun run dev`, o projeto estará disponível em:  
  > [http://localhost:5173/](http://localhost:5173/)
