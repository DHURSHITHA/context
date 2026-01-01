import logo from './logo.svg';
import './App.css';
import { useContext } from 'react';
import NavBar from './components/NavBar';
import Home from './components/Home';
import { ThemeContext } from './context/ThemeContext';
function App() {
  const {theme}=useContext(ThemeContext);
  return (
    <div className="App">
      <NavBar/>
      <Home />
    </div>
  );
}

export default App;
