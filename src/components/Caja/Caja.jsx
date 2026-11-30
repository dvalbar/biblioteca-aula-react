export function Caja({ titulo, children }) {
  return (
    <div className="caja">
      <h2 className="caja-titulo">{titulo}</h2>
      {children}
    </div>
  );
}
