// Crea Catalogo, que reciba el array como prop libros y pinte una TarjetaLibro por libro con map.

import { TarjetaLibro } from "../TarjetaLibro/TarjetaLibro";

export function Catalogo({ libros }) {
  // Retorno anticipado
  if (libros.length === 0) {
    return <p>No hay libros que coincidan.</p>;
  }

  return (
    <section>
      {libros.map((libro) => (
        // <TarjetaLibro
        //   key={libro.id}
        //   titulo={libro.titulo}
        //   autor={libro.autor}
        //   paginas={libro.paginas}
        //   disponible={libro.disponible}
        // />

        <TarjetaLibro key={libro.id} {...libro} /> // Usando spread (...)
      ))}
    </section>
  );
}
