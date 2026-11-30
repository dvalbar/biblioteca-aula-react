import { useState } from "react";
import { TarjetaLibro } from "./components/TarjetaLibro/TarjetaLibro";
import { libros } from "./datos";
import { Catalogo } from "./components/Catalogo/Catalogo";
import { Caja } from "./components/Caja/Caja";
import { Buscador } from "./components/Buscador/Buscador";
import { ListaLectura } from "./components/ListaLectura/ListaLectura";

import "./App.css";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const librosFiltrados = libros.filter((libro) =>
    libro.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  ); // Array con los libros filtrados según la busqueda
  const [lectura, setLectura] = useState([]);

  function anadir(id, titulo) {
    setLectura([...lectura, { id, titulo, leido: false }]);
  }

  function cambiarLeido(id) {
    setLectura(
      lectura.map((item) =>
        item.id === id ? { ...item, leido: !item.leido } : item,
      ),
    );
  }

  function quitar(id) {
    setLectura(lectura.filter((item) => item.id !== id));
  }

  const porLeer = lectura.filter((item) => !item.leido).length;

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
      <Caja titulo="Catálogo">
        <Buscador onBuscar={setBusqueda} />
        <p>
          Mostrando {librosFiltrados.length} de {libros.length} libros
        </p>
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
