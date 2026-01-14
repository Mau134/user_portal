export default function IOSInput({ placeholder, value, onChange, type="text" }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "14px",
        borderRadius: "12px",
        border: "1px solid #d1d1d6",
        marginBottom: "12px",
        fontSize: "16px"
      }}
    />
  );
}
