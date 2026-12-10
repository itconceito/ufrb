export default function Loading({ message = 'Carregando dados...' }) {
  return (
    <div className="status-box">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}