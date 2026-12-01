// Crea Catalogo, que reciba el array como prop libros y pinte una TarjetaLibro por libro con map.

import { TarjetaLibro } from "../TarjetaLibro/TarjetaLibro";

// Recibe el array filtrado, la función onAnadir y la lista de lectura.
// Solo hace de intermediario: pinta tarjetas y reenvía lo que le llega de App.
export function Catalogo({ libros, onAnadir, lectura }) {
  // Retorno anticipado: si no hay libros, corta aquí y muestra un mensaje.
  if (libros.length === 0) {
    return <p>No hay libros que coincidan.</p>;
  }

  return (
    <section>
      {/* map pinta una TarjetaLibro por libro.
          key={libro.id} identifica cada elemento (sin ella, React avisa en la consola). */}
      {libros.map((libro) => (
        // <TarjetaLibro
        //   key={libro.id}
        //   titulo={libro.titulo}
        //   autor={libro.autor}
        //   paginas={libro.paginas}
        //   disponible={libro.disponible}
        // />

        // Spread: pasa de golpe todas las propiedades del libro.
        // onAnadir: reenvía la función de App a cada tarjeta.
        // yaEnLista: some devuelve true si el libro ya está en la lista de lectura.
        <TarjetaLibro
          key={libro.id}
          {...libro}
          onAnadir={onAnadir}
          yaEnLista={lectura.some((item) => item.id === libro.id)}
        /> // Usando spread (...)
      ))}
    </section>
  );
}
