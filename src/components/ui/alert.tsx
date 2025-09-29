// Simple alert component for PR test

export function Alert({ message }: { message: string }) {
  return (
    <div style={{ padding: "1rem", background: "#ffeeba", color: "#856404", borderRadius: "4px", margin: "1rem 0" }}>
      <strong>Alert:</strong> {message}
    </div>
  );
}
