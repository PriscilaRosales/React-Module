function Button({
  label = "Enviar",
  disabled = false,
  variant = "primary", // primary | secondary | danger
}) {
  const palette = {
    primary: "#2563eb",   // azul
    secondary: "#6b7280", // gris
    danger: "#dc2626",    // rojo
  };

  // si está deshabilitado, color gris, si no, usa el color de la variante
  const bg = disabled ? "#9aa0a6" : (palette[variant] ?? palette.primary);

  return (
    <button
      type="button"
      disabled={disabled}
      style={{
        backgroundColor: bg,
        color: "white",
        padding: "8px 16px",
        border: "none",
        borderRadius: "6px",
        marginTop: "10px",
        width: "100%",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.8 : 1,
      }}
    >
      {label}
    </button>
  );
}

export default Button;
