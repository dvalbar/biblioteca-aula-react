export function Caja({ titulo, children }) {
  return (
    <div style={{ border: "1px solid black", padding: "1rem" }}>
      <h2>{titulo}</h2>
      {children}
    </div>
  );
}
