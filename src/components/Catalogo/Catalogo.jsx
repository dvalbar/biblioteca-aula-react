import { TarjetaLibro } from "../TarjetaLibro/TarjetaLibro";

// Recibe el array filtrado (libros), la función onAnadir y la lista de lectura.
// Solo hace de intermediario: pinta tarjetas y reenvía lo que le llega de App.
export function Catalogo({ libros, onAnadir, lectura }) {
  // Retorno anticipado: si no hay libros, corta aquí y muestra un mensaje.
  if (libros.length === 0) {
    return <p className="vacio">No hay libros que coincidan.</p>;
  }

  return (
    <section className="catalogo">
      {/* map pinta una TarjetaLibro por libro.
          key={libro.id}: identifica cada elemento de la lista (sin ella,
          React avisa en la consola). Usamos el id, no el índice. */}
      {libros.map((libro) => (
        <TarjetaLibro
          key={libro.id}
          // Spread: pasa de golpe titulo, autor, paginas, disponible e id.
          // Es más corto, pero menos explícito que pasarlas una a una.
          {...libro}
          // Reenvía la función del padre (App) a cada tarjeta.
          onAnadir={onAnadir}
          // some devuelve true si el libro ya está en la lista de lectura.
          // La tarjeta lo usa para desactivar su botón.
          yaEnLista={lectura.some((item) => item.id === libro.id)}
        />
      ))}
    </section>
  );
}
