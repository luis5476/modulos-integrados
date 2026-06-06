import { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ResetPassword() {

  const { token } = useParams();

  const navigate = useNavigate();

  const [nuevaContrasena, setNuevaContrasena] =
    useState("");

  const cambiarPassword = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        `http://localhost:4000/api/usuarios/reset-password/${token}`,

        {
          nuevaContrasena
        }

      );

      alert(
        "✅ Contraseña actualizada"
      );

      navigate("/");

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  return (

    <div style={{ padding: "40px" }}>

      <h1>🔒 Nueva Contraseña</h1>

      <form onSubmit={cambiarPassword}>

        <input
          type="password"
          placeholder="Nueva contraseña"
          value={nuevaContrasena}
          onChange={(e) =>
            setNuevaContrasena(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Guardar
        </button>

      </form>

    </div>

  );

}

export default ResetPassword;