// 1. Crea TarjetaLibro, que reciba titulo, autor, paginas y disponible desestructurados en los
// parámetros. Dale a disponible el valor por defecto true.
// 2. Desde App, pinta dos tarjetas a mano con datos de libros[0] y libros[1]. En la segunda no pases
// disponible.

export function TarjetaLibro({
  titulo = titulo.toUpperCase(),
  autor,
  paginas,
  disponible = true,
}) {
  const tituloMayus = titulo.toUpperCase();

  return (
    <>
      <div>
        <h3>{tituloMayus}</h3>
        <p>{autor}</p>
        <p>{paginas} páginas</p>
        <p style={{ color: disponible ? "green" : "gray" }}>
          {disponible ? "Disponible" : "Prestado"}
        </p>
        {paginas < 200 && <span>Lectura corta</span>}
      </div>
      <br />
    </>
  );
}
