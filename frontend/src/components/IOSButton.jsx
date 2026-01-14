export default function IOSButton({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "14px",
        borderRadius: "14px",
        border: "none",
        background: "#007AFF",
        color: "#fff",
        fontSize: "17px",
        fontWeight: "600"
      }}
    >
      {text}
    </button>
  );
}
