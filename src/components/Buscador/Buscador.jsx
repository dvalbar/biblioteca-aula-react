// Buscador no tiene estado propio: solo avisa al padre (App).
// onBuscar es una función que App le pasa (en realidad, setBusqueda).
export function Buscador({ onBuscar }) {
  return (
    <input
      type="text"
      placeholder="Buscar por título..."
      // Hijo -> padre: e.target.value es el texto actual del input.
      // La flecha evita que onBuscar se ejecute al pintar.
      onChange={(e) => onBuscar(e.target.value)}
    />
  );
}
