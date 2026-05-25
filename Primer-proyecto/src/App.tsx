import { useState, useEffect } from 'react'; 
import { Character } from './types/character.types';
import { getCatalogoAPI } from './services/characterService'; 
import { GridResultados } from './components/GridResultados';
import './index.css'; 

function App() {
  
  const [characters, setCharacters] = useState<Character[]>([]);
  const [busqueda, setBusqueda] = useState<string>('');

  useEffect(() => {
    
    const cargarPersonajes = async () => {
      const datos = await getCatalogoAPI();
      setCharacters(datos);
    };
    
    cargarPersonajes();
  }, []); 

  
  const personajesFiltrados = characters.filter(char =>
    char.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="app-container">
      <header>
        <h1>Explorador de Rick and Morty</h1>
        <input 
          type="text" 
          placeholder="Buscar personaje..." 
          value={busqueda}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBusqueda(e.target.value)} 
        />
      </header>

      <main>
        <GridResultados characters={personajesFiltrados} />
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} - Gabriela Vazquez Pilon</p>
      </footer>
    </div>
  );
}

export default App;