import { useState } from "react";
import Tabla from "./Tabla";

export default function App() {
const [numero, setNumero] = useState("");
const [limite, setLimite] = useState("");
const [tabla, setTabla] = useState([]);

function cambiarNumero(e) {
setNumero(e.target.value);
}

function cambiarLimite(e) {
setLimite(e.target.value);
}

function generarTabla() {
let Numero = parseInt(numero);
let Limite = parseInt(limite);
let Resultados = [];

if (Numero <= 0 || Limite <= 0) {
alert("Por favor ingrese solo números positivos y mayores a 0");
return;
}

for (let i = 1; i <= Limite; i++) {
Resultados.push(Numero + " x " + i + " = " + (Numero * i));
}

setTabla(Resultados);
}

return (
<>
<h3 className="display-6">Tabla de Multiplicar</h3>
<input type="text" placeholder="Número" value={numero} onChange={cambiarNumero}/>
<input type="text" placeholder="Hasta dónde" value={limite} onChange={cambiarLimite}/>
<button onClick={generarTabla}>Generar</button>
<Tabla data={tabla}/>
</>
);
}
