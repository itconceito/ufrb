export default function ErrorMessage({ message }) {
  return (
    <div className="status-box error">
      <p>⚠️ {message}</p>
    </div>
  );
}