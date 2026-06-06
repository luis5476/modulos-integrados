import FormularioVehiculo from "../components/FormularioVehiculo";
import logo from "../assets/logo.png";

function DashboardUser() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
const nombre = usuario?.nombre;

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";

  };

  return (

    <div style={containerStyle}>

      {/* HEADER */}
      <div style={headerStyle}>

        <div style={tituloContainer}>

          <img
            src={logo}
            alt="Logo"
            style={logoStyle}
          />
<h1 style={tituloStyle}>
  BIENVENIDO {nombre}
</h1>
        </div>

        <button
          onClick={logout}
          style={buttonStyle}
        >
          Cerrar sesión
        </button>

      </div>

      <hr style={{ marginBottom: "30px" }} />


      {/* FORMULARIO */}
      <div style={formContainer}>

        <h2 style={{ color: "#1e3a8a" }}>
          Registrar Vehículo
        </h2>

        <FormularioVehiculo />

      </div>

      {/* FOOTER */}
      <footer style={footerStyle}>

        <div>

          <h3 style={{ margin: 0 }}>
            🚗 Parqueadero Ejecutivo
          </h3>

          <p style={{ marginTop: "10px" }}>
            Sistema de gestión y control de parqueaderos
          </p>

        </div>

        <div style={{ textAlign: "right" }}>

          <p>📍 Medellín - Colombia</p>

          <p>📞 +57 3014421730</p>

          <p>✉️ soporte@parqueadero.com</p>

        </div>

      </footer>

    </div>

  );

}

/* ========================= */
/* ESTILOS */
/* ========================= */

const containerStyle = {
  background: "#E5E7EB",
  minHeight: "100vh",
  padding: "30px"
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  marginBottom: "20px"
};

const tituloContainer = {
  display: "flex",
  alignItems: "center",
  gap: "15px"
};

const logoStyle = {
  width: "80px",
  height: "80px",
  objectFit: "contain"
};

const tituloStyle = {
  color: "#1e3a8a",
  fontSize: "38px",
  fontWeight: "bold",
  margin: 0
};

const buttonStyle = {
  padding: "12px 20px",
  borderRadius: "12px",
  border: "none",
  background: "#e28f2f",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "15px",
  transition: "0.3s"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: "20px",
  marginBottom: "30px"
};

const cardStyle = {
  background: "#e28f2f",
  color: "black",
  padding: "25px",
  borderRadius: "18px",
  textAlign: "center",
  boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
  transition: "0.3s"
};

const formContainer = {
  background: "white",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
  marginTop: "20px"
};

const footerStyle = {
  marginTop: "50px",
  background: "#1e3a8a",
  color: "white",
  padding: "30px",
  borderRadius: "15px",
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
};

export default DashboardUser;