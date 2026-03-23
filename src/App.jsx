import React, { useState } from "react";
import "./App.css";
function App() {
 const [nombre, setNombre] = useState("");
 const [edad, setEdad] = useState("");
 const [carnet, setCarnet] = useState("");
 const [estudiantes, setEstudiantes] = useState([]);
 const agregarEstudiante = () => {
   if (nombre === "" || edad === "" || carnet === "") {
     alert("Completa todos los campos");
     return;
   }
   const nuevoEstudiante = {
     nombre,
     edad,
     carnet,
   };
   setEstudiantes([...estudiantes, nuevoEstudiante]);
   // Limpiar inputs
   setNombre("");
   setEdad("");
   setCarnet("");
 };
 return (
<div className="container">
<h2>Registro de Estudiantes</h2>
<input
       type="text"
       placeholder="Nombre"
       value={nombre}
       onChange={(e) => setNombre(e.target.value)}
     />
<input
       type="number"
       placeholder="Edad"
       value={edad}
       onChange={(e) => setEdad(e.target.value)}
     />
<input
       type="text"
       placeholder="Carnet"
       value={carnet}
       onChange={(e) => setCarnet(e.target.value)}
     />
<button onClick={agregarEstudiante}>Agregar</button>
<h3>Listado:</h3>
     {estudiantes.map((est, index) => (
<div key={index} className="item">
         Nombre: {est.nombre} | Edad: {est.edad} | Carnet: {est.carnet}
</div>
     ))}
</div>
 );
}
export default App;