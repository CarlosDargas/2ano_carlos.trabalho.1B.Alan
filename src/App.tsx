import React, { useState } from 'react';
import './App.css';


interface Jogador {
  id: number;
  nome: string;
  imagem: string;
  gols: number;
  velocidade: number;
  drible: number;
  titulos: number;
  raridade: string;
}


const deck: Jogador[] = [
  {
    id: 1,
    nome: "Lionel Messi",
    imagem: "https://i.pinimg.com/236x/f6/88/20/f688205e7017c8e9bb12ae063240b75a.jpg",
    gols: 850,
    velocidade: 88,
    drible: 99,
    titulos: 43,
    raridade: "Lendário"
  },
  {
    id: 2,
    nome: "Cristiano Ronaldo",
    imagem: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiZyseFXvpNHqK-wyKY_YIx3G22wgetoZSqu1CrTbhE1jGTDxU60Eo90XJ4r9CUk_CbVm1n3SWytBD4CHNndnlRJSNtIIzQ7UUkpUoM3QfT6429hAycoAkRto-mTggDcxCMKXaxtA/s400/Cristiano_Ronaldo_Manchester_United.jpg",
    gols: 900,
    velocidade: 89,
    drible: 88,
    titulos: 35,
    raridade: "Lendário"
  },
  {
    id: 3,
    nome: "Neymar Jr",
    imagem: "https://http2.mlstatic.com/D_NQ_NP_716396-MLB79268246880_092024-O-quadro-decorativo-caricaturas-jogador-neymar-jr.webp",
    gols: 450,
    velocidade: 92,
    drible: 98,
    titulos: 25,
    raridade: "Raro"
  },
  {
    id: 4,
    nome: "Kylian Mbappé",
    imagem: "https://i.pinimg.com/1200x/9e/c5/5b/9ec55b776f91cabdcb66340a871b32a8.jpg",
    gols: 350,
    velocidade: 99,
    drible: 90,
    titulos: 15,
    raridade: "Raro"
  },
  {
    id: 5,
    nome: "Kevin De Bruyne",
    imagem: "https://i.pinimg.com/736x/20/1c/08/201c0886cdf49537ee94166d6170f1da.jpg",
    gols: 250,
    velocidade: 82,
    drible: 89,
    titulos: 18,
    raridade: "Raro"
  },
  {
    id: 6,
    nome: "Robert Lewandowski",
    imagem: "https://i.pinimg.com/564x/a0/04/88/a00488f8fabfd3165c66af8c3c609397.jpg",
    gols: 650,
    velocidade: 83,
    drible: 82,
    titulos: 28,
    raridade: "Lendário"
  },
  {
    id: 7,
    nome: "Vinícius Jr",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFWI5bXdEi-V96dKwBttIQhdd3djF7Zvykzw&s",
    gols: 150,
    velocidade: 96,
    drible: 94,
    titulos: 12,
    raridade: "Raro"
  },
  {
    id: 8,
    nome: "Erling Haaland",
    imagem: "https://i.pinimg.com/736x/98/59/d7/9859d738f0d2cb2da719e9310887ede9.jpg",
    gols: 280,
    velocidade: 94,
    drible: 75,
    titulos: 10,
    raridade: "Raro"
  },
  {
    id: 9,
    nome: "Luka Modrić",
    imagem: "https://i.pinimg.com/736x/cd/13/a2/cd13a25fb64740b1e2bb8225267eea1c.jpg",
    gols: 120,
    velocidade: 78,
    drible: 91,
    titulos: 30,
    raridade: "Lendário"
  },
  {
    id: 10,
    nome: "Ronaldinho Gaúcho",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoi9BpQPb5bWgklW2UdDWxLR8r_VGPHDMBkA&s",
    gols: 350,
    velocidade: 86,
    drible: 99,
    titulos: 22,
    raridade: "Lendário"
  }
];

 
const Card = ({ nome, imagem, gols, velocidade, drible, titulos, raridade }: Jogador) => {
  
  const getRarityColor = () => {
    switch(raridade) {
      case 'Lendário': return '#FFD700'; 
      case 'Raro': return '#C0C0C0';     
      default: return '#CD7F32';          
    }
  };

  return (
    <div className="card" style={{ borderColor: getRarityColor() }}>
      <div className="card-imagem-container">
        <img src={imagem} alt={nome} className="card-imagem" />
        <span className="card-raridade" style={{ backgroundColor: getRarityColor() }}>
          {raridade}
        </span>
      </div>
      
      <h3 className="card-nome">{nome}</h3>
      
      <div className="card-atributos">
        <div className="atributo">
          <span>⚽ Gols</span>
          <span className="atributo-valor">{gols}</span>
        </div>
        <div className="atributo">
          <span>⚡ Velocidade</span>
          <span className="atributo-valor">{velocidade}</span>
        </div>
        <div className="atributo">
          <span>🎯 Drible</span>
          <span className="atributo-valor">{drible}</span>
        </div>
        <div className="atributo">
          <span>🏆 Títulos</span>
          <span className="atributo-valor">{titulos}</span>
        </div>
      </div>
    </div>
  );
};

function App() {
  
  const [modo, setModo] = useState<'galeria' | 'duelo'>('galeria');
  const [pontosJogador1, setPontosJogador1] = useState(0);
  const [pontosJogador2, setPontosJogador2] = useState(0);
  
  
  const [cartasDuelo, setCartasDuelo] = useState(() => {
    
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    return [shuffled[0], shuffled[1]];
  });

  
  const sortearCartas = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setCartasDuelo([shuffled[0], shuffled[1]]);
  };

  
  const pontoJogador1 = () => setPontosJogador1(pontosJogador1 + 1);
  const pontoJogador2 = () => setPontosJogador2(pontosJogador2 + 1);
  const resetarPlacar = () => {
    setPontosJogador1(0);
    setPontosJogador2(0);
  };

  return (
    <div className="app">
      {/* Cabeçalho */}
      <header className="header">
        <div className="header-titulo">
          <h1>⚽ Super Trunfo - Futebol</h1>
          <button className="btn-reset" onClick={resetarPlacar}>
            🔄 Resetar Placar
          </button>
        </div>
        
        <div className="placar">
          <div className="jogador jogador1">
            <span className="jogador-nome">Jogador 1</span>
            <span className="jogador-pontos">{pontosJogador1}</span>
          </div>
          <div className="jogador jogador2">
            <span className="jogador-nome">Jogador 2</span>
            <span className="jogador-pontos">{pontosJogador2}</span>
          </div>
        </div>
      </header>

      {/* Painel de Ações */}
      <div className="painel-acoes">
        <button 
          className={`btn-modo ${modo === 'galeria' ? 'ativo' : ''}`}
          onClick={() => setModo('galeria')}
        >
          📸 Galeria
        </button>
        <button 
          className={`btn-modo ${modo === 'duelo' ? 'ativo' : ''}`}
          onClick={() => setModo('duelo')}
        >
          ⚔️ Duelo
        </button>
      </div>

      {/* Arena */}
      <main className="arena">
        {modo === 'galeria' ? (
          /* Modo Galeria - mostra todas as cartas */
          <div className="galeria">
            {deck.map((jogador) => (
              <Card 
                key={jogador.id}
                id={jogador.id}
                nome={jogador.nome}
                imagem={jogador.imagem}
                gols={jogador.gols}
                velocidade={jogador.velocidade}
                drible={jogador.drible}
                titulos={jogador.titulos}
                raridade={jogador.raridade}
              />
            ))}
          </div>
        ) : (
          
          <div className="duelo">
            <div className="cartas-duelo">
              <div className="carta-container">
                <span className="jogador-tag jogador1-tag">Jogador 1</span>
                <Card 
                  id={cartasDuelo[0].id}
                  nome={cartasDuelo[0].nome}
                  imagem={cartasDuelo[0].imagem}
                  gols={cartasDuelo[0].gols}
                  velocidade={cartasDuelo[0].velocidade}
                  drible={cartasDuelo[0].drible}
                  titulos={cartasDuelo[0].titulos}
                  raridade={cartasDuelo[0].raridade}
                />
                <button className="btn-ponto btn-ponto1" onClick={pontoJogador1}>
                  +1 Ponto
                </button>
              </div>

              <div className="carta-container">
                <span className="jogador-tag jogador2-tag">Jogador 2</span>
                <Card 
                  id={cartasDuelo[1].id}
                  nome={cartasDuelo[1].nome}
                  imagem={cartasDuelo[1].imagem}
                  gols={cartasDuelo[1].gols}
                  velocidade={cartasDuelo[1].velocidade}
                  drible={cartasDuelo[1].drible}
                  titulos={cartasDuelo[1].titulos}
                  raridade={cartasDuelo[1].raridade}
                />
                <button className="btn-ponto btn-ponto2" onClick={pontoJogador2}>
                  +1 Ponto
                </button>
              </div>
            </div>
            
            <button className="btn-sortear" onClick={sortearCartas}>
              🎲 Sortear Novas Cartas
            </button>
          </div>
        )}
      </main>

      {/* Rodapé */}
      <footer className="footer">
        <p>Total de cartas: {deck.length} | Clique nos botões para pontuar</p>
      </footer>
    </div>
  );
}

export default App;