function Cabecalho() {
  return <h1>Sobre mim</h1>;
}

function Informações() {
  return <ul>
      <li>Arthur</li>
      <li>17 anos</li>
      <li>Basquete</li>
    </ul>;
}

function Botao() {
  return <button>Entrar em contato</button>;
}

function App() {
  return (
    <div className="caixa">
      <Cabecalho/>
      <Informações/>
      <Botao/>
    </div>
  );
}

export default App;
