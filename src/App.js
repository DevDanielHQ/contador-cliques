import React, { useState } from "react";
import Botao from "./components/Botao";
import Display from "./components/Display";
import "./App.css";

function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const resetar = () => setContador(0);

  return (
    <div className="container">
      <h1>🔢 Contador de Cliques</h1>
      <Display valor={contador} />
      <div className="botoes">
        <Botao onClick={incrementar}>Clique Aqui</Botao>
        <Botao onClick={resetar}>Resetar</Botao>
      </div>

      {contador >= 10 && <p className="mensagem">👏 Você já clicou bastante!</p>}
      <footer className="rodape">Autor: Daniel Nascimento</footer>
    </div>
  );
}

export default App;
