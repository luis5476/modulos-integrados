import { useState } from "react";
import axios from "axios";
import { Routes, Route, useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";
import ForgotPassword from "./pages/ForgotPassword";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardUser from "./pages/DashboardUser";
import ResetPassword from "./pages/ResetPassword";

function AppContenido() {

  const [email, setEmail] = useState("");
  const [contrasena, setContrasena] = useState("");

  const [documento, setDocumento] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [emailRegistro, setEmailRegistro] = useState("");
  const [contrasenaRegistro, setContrasenaRegistro] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:4000/api/usuarios/login",
        { email, contrasena }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));

      if (res.data.usuario.tipo_usuario === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

    } catch (error) {
      console.log(error);
      alert("❌ Error en login");
    }
  };

  const registrar = async () => {
    try {
      await axios.post(
        "http://localhost:4000/api/usuarios/register",
        {
          documento,
          nombre,
          apellido,
          telefono,
          email: emailRegistro,
          contrasena: contrasenaRegistro
        }
      );

      alert("✅ Usuario registrado");

    } catch (error) {
      console.log(error);
      alert("❌ Error al registrar");
    }
  };

  return (
    <Routes>

      <Route path="/admin" element={<DashboardAdmin />} />
      <Route path="/user" element={<DashboardUser />} />
<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

<Route
  path="/reset-password/:token"
  element={<ResetPassword />}
/>

      <Route
        path="/"
        element={
          <div style={containerStyle}>

            <div style={cardStyle}>

              {/* LOGO (SOLO UNA VEZ) */}
              <img src={logo} alt="logo" style={logoStyle} />

              <h1> Parqueadero Ejecutivo</h1>

              <h2>Iniciar Sesión</h2>

              <input
                style={inputStyle}
                type="email"
                placeholder="Correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                style={inputStyle}
                type="password"
                placeholder="Contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
              />

              <button style={buttonStyle} onClick={login}>
  Ingresar
</button>

<p
  onClick={() => navigate("/forgot-password")}
  style={{
    cursor: "pointer",
    color: "blue",
    marginTop: "10px",
    textDecoration: "underline"
  }}
>
  ¿Olvidaste tu contraseña?
</p>

<hr />

              <h2>Registrarse</h2>

              <input style={inputStyle} placeholder="Documento" onChange={(e) => setDocumento(e.target.value)} />
              <input style={inputStyle} placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
              <input style={inputStyle} placeholder="Apellido" onChange={(e) => setApellido(e.target.value)} />
              <input style={inputStyle} placeholder="Teléfono" onChange={(e) => setTelefono(e.target.value)} />
              <input style={inputStyle} placeholder="Correo" onChange={(e) => setEmailRegistro(e.target.value)} />
              <input style={inputStyle} placeholder="Contraseña" onChange={(e) => setContrasenaRegistro(e.target.value)} />

              <button style={buttonStyle} onClick={registrar}>
                Registrarse
              </button>

            </div>

          </div>
        }
      />

    </Routes>
  );
}

export default AppContenido;

/* ========================= */
/* ESTILOS */
/* ========================= */

const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#E5E7EB"
};

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  width: "350px",
  textAlign: "center",
  boxShadow: "0 6px 20px rgba(0,0,0,0.2)"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "10px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  background: "#e28f2f",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer"
};

const logoStyle = {
  width: "90px",
  height: "90px",
  objectFit: "contain",
  marginBottom: "10px"
};