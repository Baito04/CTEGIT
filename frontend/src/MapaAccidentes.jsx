import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import axios from "axios";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./MapaAccidentes.css";

// Icono genérico
const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25,41],
  iconAnchor: [12,41],
  popupAnchor: [1,-34],
  shadowSize: [41,41]
});

// Regiones, provincias y ciudades
const regiones = {
  "Costa": {
    "Guayas": [
      "Guayaquil",
      "Durán",
      "Daule",
      "Milagro",
      "Samborondón",
      "Naranjal",
      "Balzar",
      "El Triunfo",
      "Yaguachi",
      "Pedro Carbo",
      "Salitre",
      "Playas",
      "Colimes",
      "Santa Lucía",
      "Lomas de Sargentillo",
      "Gral. Antonio Elizalde",
      "Palestina",
      "Simón Bolívar",
      "Naranjito",
      "Marcelino Maridueña",
      "Isidro Ayora",
      "Nobol",
      "Urbina Jado"
    ],
    "Santa Elena": [
      "Santa Elena",
      "La Libertad",
      "Salinas"
    ],
    "Esmeraldas": [
      "Esmeraldas",
      "Atacames",
      "Quinindé",
      "San Lorenzo",
      "Eloy Alfaro",
      "Muisne",
      "Río Verde"
    ],
    "Los Ríos": [
      "Babahoyo",
      "Quevedo",
      "Vinces",
      "Ventanas",
      "Puebloviejo",
      "Baba",
      "Palenque",
      "Montalvo",
      "Mocache",
      "Urdaneta",
      "Quinsaloma",
      "Valencia",
      "Buena Fe"
    ],
    "El Oro": [
      "Machala",
      "Pasaje",
      "Santa Rosa",
      "Huaquillas",
      "El Guabo",
      "Arenillas",
      "Zaruma",
      "Portovelo",
      "Piñas",
      "Balsas",
      "Marcabelí",
      "Las Lajas",
      "Chilla",
      "Atahualpa"
    ],
    "Manabí": [
      "Portoviejo",
      "Manta",
      "Chone",
      "Montecristi",
      "Jipijapa",
      "El Carmen",
      "Sucre",
      "Pedernales",
      "Bahía de Caráquez",
      "Jaramijó",
      "24 de Mayo",
      "Olmedo",
      "Bolívar",
      "Jama",
      "Junín",
      "Paján",
      "Pichincha",
      "Puerto López",
      "Rocafuerte",
      "San Vicente",
      "Santa Ana"
    ],
    "Santo Domingo de los Tsáchilas": [
      "Santo Domingo",
      "La Concordia"
    ]
  },
  "Sierra": {
    "Pichincha": [
      "Quito",
      "Cayambe",
      "Machachi",
      "Rumiñahui",
      "Mejía",
      "Pedro Moncayo",
      "Puerto Quito",
      "San Miguel de los Bancos",
      "Pedro Vicente Maldonado"
    ],
    "Imbabura": [
      "Ibarra",
      "Otavalo",
      "Cotacachi",
      "Antonio Ante",
      "Pimampiro",
      "San Miguel de Urcuquí"
    ],
    "Azuay": [
      "Cuenca",
      "Gualaceo",
      "Paute",
      "Girón",
      "Nabón",
      "Sígsig",
      "Santa Isabel",
      "Chordeleg",
      "El Pan",
      "Sevilla de Oro",
      "Guachapala",
      "Camilo Ponce Enríquez"
    ],
    "Bolívar": [
      "Guaranda",
      "Chillanes",
      "San Miguel",
      "Echeandía",
      "Caluma",
      "Las Naves",
      "Chimbo"
    ],
    "Cañar": [
      "Azogues",
      "Cañar",
      "La Troncal",
      "Biblián",
      "Déleg",
      "El Tambo",
      "Suscal"
    ],
    "Chimborazo": [
      "Riobamba",
      "Alausí",
      "Guano",
      "Chunchi",
      "Colta",
      "Guamote",
      "Pallatanga",
      "Penipe",
      "Cumandá",
      "Huigra",
      "Chimborazo"
    ],
    "Cotopaxi": [
      "Latacunga",
      "Pujilí",
      "Salcedo",
      "La Maná",
      "Saquisilí",
      "Pangua",
      "Sigchos"
    ],
    "Loja": [
      "Loja",
      "Saraguro",
      "Macará",
      "Catamayo",
      "Celica",
      "Zapotillo",
      "Cariamanga",
      "Calvas",
      "Gonzanamá",
      "Paltas",
      "Pindal",
      "Puyango",
      "Chaguarpamba",
      "Olmedo",
      "Sozoranga",
      "Espíndola"
    ],
    "Tungurahua": [
      "Ambato",
      "Baños",
      "Pelileo",
      "Píllaro",
      "Quero",
      "Mocha",
      "Cevallos",
      "Tisaleo",
      "Patate"
    ]
  },
  "Amazonía": {
    "Napo": [
      "Tena",
      "Archidona",
      "El Chaco",
      "Quijos",
      "Carlos Julio Arosemena Tola"
    ],
    "Orellana": [
      "Francisco de Orellana",
      "La Joya de los Sachas",
      "Loreto",
      "Aguarico"
    ],
    "Pastaza": [
      "Puyo",
      "Mera",
      "Santa Clara",
      "Arajuno"
    ],
    "Morona Santiago": [
      "Macas",
      "Sucúa",
      "Gualaquiza",
      "Huamboya",
      "Santiago",
      "Palora",
      "Limón Indanza",
      "Logroño",
      "Tiwintza",
      "Pablo Sexto",
      "San Juan Bosco",
      "Taisha"
    ],
    "Sucumbíos": [
      "Nueva Loja",
      "Lago Agrio",
      "Gonzalo Pizarro",
      "Shushufindi",
      "Cascales",
      "Putumayo",
      "Sucumbíos",
      "Cuyabeno"
    ],
    "Zamora Chinchipe": [
      "Zamora",
      "Yantzaza",
      "El Pangui",
      "Chinchipe",
      "Nangaritza",
      "Centinela del Cóndor",
      "Paquisha",
      "Yacuambi",
      "Palanda"
    ]
  },
  "Galápagos": {
    "Galápagos": [
      "Puerto Ayora",
      "Puerto Villamil",
      "Puerto Baquerizo Moreno",
      "San Cristóbal",
      "Santa Cruz",
      "Isabela"
    ]
  }

};

// Click en mapa para actualizar lat/lng
function ClickMap({ setLatLng }) {
  useMapEvents({
    click(e) {
      setLatLng({ lat: e.latlng.lat.toFixed(6), lng: e.latlng.lng.toFixed(6) });
    }
  });
  return null;
}

// Iconos por gravedad
const getIconByGravedad = (gravedad) => {
  let colorIcon;
  switch(gravedad){
    case "leve": colorIcon = "00FF00"; break;
    case "moderado": colorIcon = "FFA500"; break;
    case "grave": colorIcon = "FF0000"; break;
    default: return defaultIcon;
  }
  return new L.Icon({
    iconUrl: `https://chart.googleapis.com/chart?chst=d_map_pin_letter&chld=%E2%80%A2|${colorIcon}`,
    iconSize: [25,41],
    iconAnchor: [12,41],
    popupAnchor: [1,-34],
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    shadowSize: [41,41],
    shadowAnchor: [12,41]
  });
};

export default function MapaAccidentes() {
  const [accidentes, setAccidentes] = useState([]);
  const [form, setForm] = useState({ anio:"", region:"", provincia:"", ciudad:"", lat:"", lng:"", detalle:"", gravedad:"" });
  const [filtros, setFiltros] = useState({ anio:"", region:"", provincia:"", ciudad:"" });
  
  const [mapCenter] = useState([-1.8312,-78.1834]);
  const anos = [2020,2021,2022,2023,2024,2025];

  // Cargar accidentes
  const fetchAccidentes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/accidentes");
      setAccidentes(res.data);
    } catch(err){ console.error(err); }
  };
  useEffect(()=>{ fetchAccidentes(); },[]);

  const handleChange = e => {
    const { name, value } = e.target;
    const newForm = { ...form, [name]: value };
    if(name==="region") { newForm.provincia=""; newForm.ciudad=""; }
    if(name==="provincia") newForm.ciudad="";
    setForm(newForm);
  };

  const handleFiltros = e => setFiltros({...filtros,[e.target.name]:e.target.value});
  const resetFiltros = () => setFiltros({anio:"", region:"", provincia:"", ciudad:""});

  const registrarAccidente = async e => {
    e.preventDefault();
    if(!form.anio||!form.region||!form.provincia||!form.ciudad){ alert("Completa todos los campos"); return; }
    const accidente = { ...form, anio:parseInt(form.anio), lat:parseFloat(form.lat), lng:parseFloat(form.lng) };
    try {
      await axios.post("http://localhost:5000/api/accidentes", accidente);
      setForm({ anio:"", region:"", provincia:"", ciudad:"", lat:"", lng:"", detalle:"", gravedad:"" });
      fetchAccidentes();
    } catch(err){ console.error(err); alert("Error al registrar accidente"); }
  };

  const accidentesFiltrados = accidentes.filter(a =>
    (!filtros.anio||a.anio===parseInt(filtros.anio)) &&
    (!filtros.region||a.region===filtros.region) &&
    (!filtros.provincia||a.provincia===filtros.provincia) &&
    (!filtros.ciudad||a.ciudad===filtros.ciudad)
  );

  return (
    <div className="container">
      {/* Sidebar Registro */}
      <div className="sidebar">
        <h2>Registrar Accidente</h2>
        <form onSubmit={registrarAccidente}>
          <select name="anio" value={form.anio} onChange={handleChange}>
            <option value="">Selecciona Año</option>
            {anos.map(a=><option key={a} value={a}>{a}</option>)}
          </select>
          <select name="region" value={form.region} onChange={handleChange}>
            <option value="">Selecciona región</option>
            {Object.keys(regiones).map(r=><option key={r} value={r}>{r}</option>)}
          </select>
          <select name="provincia" value={form.provincia} onChange={handleChange} disabled={!form.region}>
            <option value="">Selecciona provincia</option>
            {form.region && Object.keys(regiones[form.region]).map(p=><option key={p} value={p}>{p}</option>)}
          </select>
          <select name="ciudad" value={form.ciudad} onChange={handleChange} disabled={!form.provincia}>
            <option value="">Selecciona ciudad</option>
            {form.region && form.provincia && regiones[form.region][form.provincia].map(c=><option key={c} value={c}>{c}</option>)}
          </select>
          
          <textarea name="detalle" value={form.detalle} onChange={handleChange} placeholder="Detalle del accidente (opcional)" rows="3"></textarea>
          <input type="number" step="0.000001" name="lat" value={form.lat} onChange={handleChange} placeholder="Latitud (click en el mapa)" />
          <input type="number" step="0.000001" name="lng" value={form.lng} onChange={handleChange} placeholder="Longitud (click en el mapa)" />
          <button type="submit">Guardar</button>
        </form>
      </div>

      {/* Mapa */}
      <div className="map-container">
        <MapContainer center={mapCenter} zoom={6} scrollWheelZoom style={{height:"100%", width:"100%"}}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <ClickMap setLatLng={({lat,lng})=>setForm({...form,lat,lng})} />
          {accidentesFiltrados.map((a,i)=>(
            <Marker
              key={i}
              position={[a.lat ?? 0, a.lng ?? 0]}
              icon={getIconByGravedad(a.gravedad)}
              eventHandlers={{
                
              }}
            >
              <Popup>
                <strong>{a.ciudad ?? "Sin ciudad"}</strong><br/>
                {a.provincia ?? "Sin provincia"} - {a.region ?? "Sin región"}<br/>
                Año: {a.anio ?? "Sin año"}<br/>
                {a.detalle ? <em>Detalle: {a.detalle}</em> : <em>Sin detalle</em>}<br/>
                {a.gravedad && <strong>Gravedad: {a.gravedad}</strong>}
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        
      </div>

      {/* Filtros */}
      <div className="filters-container">
        <h2>Filtrar Accidentes</h2>
        <select name="anio" value={filtros.anio} onChange={handleFiltros}>
          <option value="">Todos los años</option>
          {anos.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <select name="region" value={filtros.region} onChange={handleFiltros}>
          <option value="">Todas las regiones</option>
          {Object.keys(regiones).map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <select name="provincia" value={filtros.provincia} onChange={handleFiltros} disabled={!filtros.region}>
          <option value="">Todas las provincias</option>
          {filtros.region && Object.keys(regiones[filtros.region]).map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select name="ciudad" value={filtros.ciudad} onChange={handleFiltros} disabled={!filtros.provincia}>
          <option value="">Todas las ciudades</option>
          {filtros.region && filtros.provincia && regiones[filtros.region][filtros.provincia].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button type="button" onClick={resetFiltros}>Resetear filtros</button>
      </div>
    </div>
  );
}
