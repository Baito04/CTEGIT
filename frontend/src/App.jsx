import './App.css'
import MapaAccidentes from "./MapaAccidentes";
// 🚨 IMPORTANT: Replace 'path/to/your/image1.png' and 'path/to/your/image2.png'
// with the actual path to your images.
import logo1 from './assets/cte.jpeg' 
import logo2 from './assets/oiat.png'


function App() {
  return (
    <div>
      <div className="header-container">
        {/* First Image */}
        <img src={logo1} className="header-logo logo-left" alt="Logo 1" />
        
        {/* Centered Title */}
        <h1 style={{ textAlign: "center" }}>SISTEMA DE INFORMACIÓN GEOREFERENCIADA DE SINIESTROS DE TRÁNSITO A NIVEL NACIONAL DE LA OFICINA DE INVESTIGACIÓN DE ACCIDENTES DE TRÁNSITO(OIAT)</h1>
        
        {/* Second Image */}
        <img src={logo2} className="header-logo logo-right" alt="Logo 2" />
      </div>
      <MapaAccidentes />
    </div>
  );
}

export default App;