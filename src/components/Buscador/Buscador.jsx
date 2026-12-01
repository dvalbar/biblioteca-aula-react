// Buscador no tiene estado propio: solo avisa al padre (App) de lo que se escribe.
// onBuscar es una función que App le pasa (en realidad, setBusqueda).
export function Buscador({ onBuscar }) {
  return (
    <input
      type="text"
      placeholder="Buscar por título..."
      // Hijo -> padre: en cada cambio, e.target.value es el texto actual del input.
      // La flecha evita que onBuscar se ejecute al pintar; solo se llama al escribir.
      onChange={(e) => onBuscar(e.target.value)}
    />
  );
}
