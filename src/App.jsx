import Portada from "./components/Portada.jsx";
import Presentacion from "./components/Presentacion.jsx";
import Padrinos from "./components/Padrinos.jsx";
import FechaYLugares from "./components/FechaYLugares.jsx";
import MapaIlustrado from "./components/MapaIlustrado.jsx";
import Itinerario from "./components/Itinerario.jsx";
import Contador from "./components/Contador.jsx";
import DressCode from "./components/DressCode.jsx";
import LluviaBendiciones from "./components/LluviaBendiciones.jsx";
import FotoRomantica from "./components/FotoRomantica.jsx";
import Confirmacion from "./components/Confirmacion.jsx";
export default function App() {
  return (
    <>
      <Portada />
      <Presentacion />
      <Padrinos />
      <FechaYLugares />
      <MapaIlustrado />
      <Itinerario />
      <DressCode />
      <LluviaBendiciones />
      <FotoRomantica />
      <Confirmacion />
      <Contador />
    </>
  );
}