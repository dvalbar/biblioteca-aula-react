// Recibe los datos del libro por props (desestructuradas).
// disponible vale true por defecto si el padre no la pasa.
// onAnadir (función del padre) y yaEnLista (booleano) vienen de Catalogo.
export function TarjetaLibro({
  id,
  titulo,
  autor,
  paginas,
  disponible = true,
  onAnadir,
  yaEnLista,
}) {
  // No se modifica la prop: se crea una variable nueva derivada de ella.
  const tituloMayus = titulo.toUpperCase();

  return (
    <article className={`tarjeta ${!disponible ? "tarjeta-prestada" : ""}`}>
      <h3>{tituloMayus}</h3>
      <p className="autor">{autor}</p>
      <p className="paginas">{paginas} páginas</p>
      {/* Ternarios: cambian la clase (color) y el texto según disponible */}
      <p className={`estado ${disponible ? "estado-ok" : "estado-no"}`}>
        {disponible ? "Disponible" : "Prestado"}
      </p>
      {/* &&: la etiqueta solo se pinta si tiene menos de 200 páginas */}
      {paginas < 200 && <span className="etiqueta">Lectura corta</span>}
      {/* Se desactiva si está prestado o ya está en la lista.
          La flecha evita que onAnadir se ejecute al pintar: solo al hacer clic. */}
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
