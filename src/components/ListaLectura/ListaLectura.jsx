// Recibe la lista y dos funciones del padre (App). No tiene estado propio:
// solo pinta y avisa a App cuando el usuario hace algo.
export function ListaLectura({ lectura, onCambiar, onQuitar }) {
  return (
    <ul className="lista-lectura">
      {/* map pinta un <li> por elemento. La key debe ser el id, no el índice.

          PASO 9 (por qué no el índice): con key={indice}, al quitar el primer
          libro, el segundo pasa a tener el índice 0. React ve que la key 0
          sigue existiendo, reutiliza ese <li> y su input (que conserva lo
          escrito) y solo cambia el título. Resultado: las notas se desplazan
          al libro equivocado. Con key={item.id}, la key identifica al libro y
          no su posición, así cada nota sigue con su libro. */}
      {lectura.map((item) => (
        <li key={item.id} className="item-lectura">
          {/* Ternario en el estilo: tacha el título si está leído */}
          <span
            style={{ textDecoration: item.leido ? "line-through" : "none" }}
          >
            {item.titulo}
          </span>

          {/* Input sin estado (sin value): se usa solo para el experimento de la key */}
          <input type="text" placeholder="Nota" />

          {/* checked lee el estado; onChange avisa a App para que lo cambie.
              La flecha evita que se ejecute al pintar. */}
          <label>
            <input
              type="checkbox"
              checked={item.leido}
              onChange={() => onCambiar(item.id)}
            />
            Leído
          </label>

          {/* Avisa a App para que quite este libro (con filter) */}
          <button className="btn btn-quitar" onClick={() => onQuitar(item.id)}>
            Quitar
          </button>
        </li>
      ))}
    </ul>
  );
}
