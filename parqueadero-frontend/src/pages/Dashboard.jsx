import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:4000/api/usuarios",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUsuarios(response.data);

    } catch (error) {
      console.log("ERROR API:", error.response?.data || error.message);
    }

  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>🚗 Dashboard Parqueadero</h1>

      <button onClick={logout}>
        Cerrar sesión
      </button>

      {/* BOTON RECUPERAR */}
      <p
        onClick={() =>
          window.location.href = "/forgot-password"
        }
        style={{
          cursor: "pointer",
          color: "blue",
          marginTop: "15px"
        }}
      >
        ¿Olvidaste tu contraseña?
      </p>

      <h2>Usuarios</h2>

      <ul>
        {usuarios.map((u) => (
          <li key={u.id_usuario}>
            {u.nombre} - {u.email}
          </li>
        ))}
      </ul>

    </div>

  );

}

export default Dashboard;