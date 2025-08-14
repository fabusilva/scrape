# Resolução de Teste

Este repositório contém a resolução de um teste prático para o processo seletivo da vaga Trainee | Desenvolvedor Full Stack Júnior.

O projeto está dividido em dois diretórios principais:

**frontend/** → Aplicação web para interação com o usuário.

**backend/** → API responsável pela raspagem e fornecimento dos dados.

Cada diretório possui seu próprio README com instruções específicas para instalação e execução.
Para rodar o projeto, abra cada pasta e siga as orientações correspondentes.

## Instruções do Desafio

Objetivo:
Criar um script simples para extrair listagens de produtos da Amazon da primeira página de resultados de pesquisa para uma determinada palavra-chave.

## Requisitos da Tarefa

- Backend/API (Bun):

  - Configure um projeto Bun com as dependências necessárias (express, axios e JSDOM).
  - Escreva um script usando o Axios para buscar o conteúdo da página de resultados de pesquisa da Amazon para uma determinada palavra-chave.
  - Use JSDOM para analisar o conteúdo HTML e extrair os seguintes detalhes para cada listagem de produto na primeira página:
    - Título do produto
    - Classificação (estrelas de cinco)
    - Número de avaliações
    - URL da imagem do produto
  - Crie um endpoint /api/scrape onde uma solicitação GET com um parâmetro de consulta ?keyword=yourKeyword inicia o processo de extração e retorna os dados extraídos no formato JSON.

- Frontend (HTML, CSS, JavaScript simples com Vite):
  - Desenvolva uma página web simples com:
    - Um campo de entrada para inserir a palavra-chave de pesquisa.
    - Um botão para iniciar o processo de raspagem.
  - Crie um estilo para que a página da web seja amigável ao usuário e apresentável.
  - Implemente JavaScript para fazer uma chamada AJAX para o endpoint do backend quando o botão for clicado e exibir os resultados formatados de forma limpa na página.

- Documentação:
  - Forneça comentários em seu código para esclarecer sua lógica e processo.
  - Inclua um arquivo README.md com as instruções de configuração e execução

- Considerações:
  - Certifique-se de lidar com erros com elegância tanto no backend quanto no frontend.
  - Forneça instruções claras sobre como executar o aplicativo.
  - Quanto mais limpo e funcional for o código, melhor.
