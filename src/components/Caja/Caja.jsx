// Caja es genérica: no sabe nada de libros.
// Pinta un título y children (lo que va entre <Caja> y </Caja>).
export function Caja({ titulo, children }) {
  return (
    <div className="caja">
      <h2 className="caja-titulo">{titulo}</h2>
      {/* Aquí se pinta el contenido que el padre pone dentro de la Caja */}
      {children}
    </div>
  );
}
