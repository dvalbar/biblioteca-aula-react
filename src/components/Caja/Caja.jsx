// Caja es un componente genérico: no sabe nada de libros.
// Recibe un título y children (lo que se escribe entre <Caja> y </Caja>)
// y lo pinta dentro de un recuadro. Por eso se reutiliza para el catálogo
// y para la lista de lectura.
export function Caja({ titulo, children }) {
  return (
    <div className="caja">
      <h2 className="caja-titulo">{titulo}</h2>
      {/* Aquí se pinta el contenido que el padre pone dentro de la Caja.
          Si quitáramos esta línea, el recuadro saldría vacío. */}
      {children}
    </div>
  );
}
