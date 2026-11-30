export function Buscador({ onBuscar }) {
  return (
    <input
      type="text"
      placeholder="Buscar por título..."
      onChange={(e) => onBuscar(e.target.value)}
    />
  );
}
