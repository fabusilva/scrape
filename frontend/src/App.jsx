import { useState } from "react";
import imagemdefault from "./assets/imagem.png";
import axios from "axios";
import "./App.css";

function App() {
  // ------------------- Mock de produtos -------------------
  // Serve para testar cenários onde os campos dos produtos podem vir vazios.
  // Descomente as linhas abaixo para usar o mock de produtos
  /*const productMock = [
    {
      "titulo": "Vídeo Game Retrô Game Stick Lite 4k Hdmi 64gb 20.000 Mil Jogos Com 2 Controles Sem Fio",
      "classificacao": "3,8 de 5 estrelas",
      "NAvaliacoes": "57",
      "urlImagem": "https://m.media-amazon.com/images/I/618BmYD9yRL._AC_UL320_.jpg"
    },
    {
      "titulo": "",
      "classificacao": "4,4 de 5 estrelas",
      "NAvaliacoes": "612",
      "urlImagem": "https://m.media-amazon.com/images/I/61H2jYyxqkL._AC_UL320_.jpg"
    },
    {
      "titulo": "Mini Console Retro Super 3D Games com 130 mil jogos + 2 Controles - Super 3D Games",
      "classificacao": "",
      "NAvaliacoes": "283",
      "urlImagem": "https://m.media-amazon.com/images/I/61W5mYyOq-L._AC_UL320_.jpg"
    },
    {
      "titulo": "TOYUTOYI Video Game Retro Premium + 114 Mil Jogos + 4 Controles + Atualizado",
      "classificacao": "4,4 de 5 estrelas",
      "NAvaliacoes": "",
      "urlImagem": "https://m.media-amazon.com/images/I/81WL9JS5wXL._AC_UL320_.jpg"
    },
    {
      "titulo": "Console de Jogos Portátil X7 Plus + de 1.000 Jogos + Fone de ouvido Cartão de Memória 8GB Console de Video Game Portátil de 5,1 polegadas - YODHE",
      "classificacao": "5,0 de 5 estrelas",
      "NAvaliacoes": "1",
      "urlImagem": ""
    },
    {
      "titulo": "",
      "classificacao": "",
      "NAvaliacoes": "",
      "urlImagem": ""
    }
  ]*/

  //const [products, setProducts] = useState(productMock);
  const [value, setValue] = useState("video game");
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState({ titulo: "", msg: "" });
  const [showMessage, setShowMessage] = useState(false);

  const findProducts = async (txt) => {
    try {
      console.log("Buscando produtos para:", txt);
      const response = await axios.get(
        "http://localhost:8000/api/scrape/" + txt
      );
      setProducts(response.data);
      handleMessage(response.status);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        handleMessage(error.response.status, error.response.data.error);
      } else {
        handleMessage(500);
      }
      console.error("Error fetching products:", error);
    }
  };

  const handleMessage = (status, text) => {
    if (status === 200) {
      setMessage({ titulo: "Sucesso", msg: text ?? "Busca finalizada!" });
    }
    if (status === 400) {
      setMessage({ titulo: "Erro", msg: text ?? "Falha na requisição" });
    }
    if (status === 500) {
      setMessage({ titulo: "Erro", msg: "Falha interno do servidor" });
    }
    if (status === 503) {
      setMessage({
        titulo: "Alerta",
        msg: text ?? "Serviço temporariamente indisponível",
      });
    }
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
      setMessage({ titulo: "", msg: "" });
    }, 5000);
  };

  return (
    <main className="body">
      <section className="search-container">
        <h1 className="title">Pesquise um produto</h1>

        {showMessage && (
          <div className={`message ${message.titulo.toLowerCase()}`}>
            <strong>{message.titulo}:</strong> {message.msg}
          </div>
        )}

        <div className="search">
          <input
            className="input-search"
            type="text"
            placeholder="Digite o nome do produto"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button className="button-search" onClick={() => findProducts(value)}>
            Buscar
          </button>
        </div>
      </section>

      <section className="products-list">
        {products.length !== 0 && (
          <h2 className="title-secondary">Lista de produtos</h2>
        )}
        <div className="products-container">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img
                src={
                  product.urlImagem !== "" ? product.urlImagem : imagemdefault
                }
                alt={product.titulo}
              />
              <h3>{index + 1}#</h3>
              <h4>{product.titulo !== "" ? product.titulo : "Sem título"}</h4>

              <div className="product-info">
                <p>
                  {product.classificacao !== ""
                    ? product.classificacao
                    : "Sem classificação"}
                </p>
                <p>
                  {product.NAvaliacoes !== "" ? product.NAvaliacoes : "Sem"}{" "}
                  Avaliações
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
