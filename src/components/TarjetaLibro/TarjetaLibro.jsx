// 1. Crea TarjetaLibro, que reciba titulo, autor, paginas y disponible desestructurados en los
// parámetros. Dale a disponible el valor por defecto true.
// 2. Desde App, pinta dos tarjetas a mano con datos de libros[0] y libros[1]. En la segunda no pases
// disponible.

export function TarjetaLibro({
  id,
  titulo,
  autor,
  paginas,
  disponible = true,
  onAnadir,
  yaEnLista,
}) {
  const tituloMayus = titulo.toUpperCase();

  return (
    <article className={`tarjeta ${!disponible ? "tarjeta-prestada" : ""}`}>
      <h3>{tituloMayus}</h3>
      <p className="autor">{autor}</p>
      <p className="paginas">{paginas} páginas</p>
      <p className={`estado ${disponible ? "estado-ok" : "estado-no"}`}>
        {disponible ? "Disponible" : "Prestado"}
      </p>
      {paginas < 200 && <span className="etiqueta">Lectura corta</span>}
      <button
        className="btn"
        disabled={!disponible || yaEnLista}
        onClick={() => onAnadir(id, titulo)}
      >
        Añadir a mi lista
      </button>
    </article>
  );
}
