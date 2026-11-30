import { useState } from "react";
import { TarjetaLibro } from "./components/TarjetaLibro/TarjetaLibro";
import { libros } from "./datos";
import { Catalogo } from "./components/Catalogo/Catalogo";
import { Caja } from "./components/Caja/Caja";

import "./App.css";

function App() {
  return (
    <>
      <Caja titulo="Catálogo">
        <Catalogo libros={libros} />
      </Caja>
    </>
  );
}

export default App;
