export default function App() {
  const openWhatsApp = () => {
    const phone = "918827837963"; 
    const message = "Hello!";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.location.href = url;
  };

  return (
    <div 
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#dfdfdfff"
      }}
    >
      <button
        onClick={openWhatsApp}
        style={{
          padding: "14px 24px",
          fontSize: "18px",
          cursor: "pointer",
          borderRadius: "8px",
          background: "#25D366",
          border: "none",
          color: "white",
          fontWeight: "600"
        }}
      >
        WhatsApp Me
      </button>
    </div>
  );
}
