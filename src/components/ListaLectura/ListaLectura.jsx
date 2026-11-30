export function ListaLectura({ lectura, onCambiar, onQuitar }) {
  return (
    <ul className="lista-lectura">
      {lectura.map((item) => (
        <li key={item.id} className="item-lectura">
          <span
            style={{ textDecoration: item.leido ? "line-through" : "none" }}
          >
            {item.titulo}
          </span>
          <input type="text" placeholder="Nota" />
          <label>
            <input
              type="checkbox"
              checked={item.leido}
              onChange={() => onCambiar(item.id)}
            />
            Leído
          </label>
          <button className="btn btn-quitar" onClick={() => onQuitar(item.id)}>
            Quitar
          </button>
        </li>
      ))}
    </ul>
  );
}
