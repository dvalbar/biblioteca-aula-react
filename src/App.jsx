import { useState } from "react";
import { TarjetaLibro } from "./components/TarjetaLibro/TarjetaLibro";
import { libros } from "./datos";
import { Catalogo } from "./components/Catalogo/Catalogo";
import { Caja } from "./components/Caja/Caja";
import { Buscador } from "./components/Buscador/Buscador";
import { ListaLectura } from "./components/ListaLectura/ListaLectura";

import "./App.css";

function App() {
  // Texto del buscador. Vive en App porque es el antepasado común
  // más cercano de Buscador y Catalogo (hermanos).
  const [busqueda, setBusqueda] = useState("");

  // Array con los libros filtrados según la busqueda
  // Dato derivado: se recalcula en cada render, no necesita estado.
  const librosFiltrados = libros.filter((libro) =>
    libro.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  );

  // Lista de lectura: [{ id, titulo, leido }]
  const [lectura, setLectura] = useState([]);

  // Spread: crea un array nuevo (push no avisaría a React).
  function anadir(id, titulo) {
    setLectura([...lectura, { id, titulo, leido: false }]);
  }

  // map: copia el elemento con "leido" invertido si coincide el id.
  function cambiarLeido(id) {
    setLectura(
      lectura.map((item) =>
        item.id === id ? { ...item, leido: !item.leido } : item,
      ),
    );
  }

  // filter: se queda con todos menos el que se quita.
  function quitar(id) {
    setLectura(lectura.filter((item) => item.id !== id));
  }

  // Dato derivado: libros sin leer.
  const porLeer = lectura.filter((item) => !item.leido).length;

  // Mensaje según el caso. El orden importa: si miramos porLeer === 0
  // primero, la lista vacía también lo cumpliría.
  let mensaje;

  if (lectura.length === 0) {
    mensaje = "Todavía no has añadido ningún libro";
  } else if (porLeer === 0) {
    mensaje = "¡Has terminado tu lista!";
  } else {
    mensaje = `Te quedan ${porLeer} ${porLeer === 1 ? "libro" : "libros"} por leer`;
  }

  return (
    <main className="app">
      <h1>Biblioteca de aula</h1>
      {/* Caja pinta su children (lo que va entre sus etiquetas) */}
      <Caja titulo="Catálogo">
        {/* Hijo -> padre: Buscador llama a setBusqueda al escribir */}
        <Buscador onBuscar={setBusqueda} />
        <p>
          Mostrando {librosFiltrados.length} de {libros.length} libros
        </p>
        {/* Padre -> hijo: datos y funciones bajan por props */}
        <Catalogo
          libros={librosFiltrados}
          onAnadir={anadir}
          lectura={lectura}
        />
      </Caja>
      <br />
      <Caja titulo="Mi lista de lectura">
        <ListaLectura
          lectura={lectura}
          onCambiar={cambiarLeido}
          onQuitar={quitar}
        />
      </Caja>
      <p>{mensaje}</p>
    </main>
  );
}

export default App;
