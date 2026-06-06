import { useState } from "react";
import axios from "axios";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const enviar = async (e) => {

    e.preventDefault();

    try {

  const response = await axios.post(
    "http://localhost:4000/api/usuarios/forgot-password",
    { email }
  );

  window.open(response.data.link, "_blank");

} catch (error) {

  alert(
    error.response?.data?.message
  );

}

  };

  return (

    <div style={{ padding: "40px" }}>

      <h1>🔑 Recuperar Contraseña</h1>

      <form onSubmit={enviar}>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br /><br />

        <button type="submit">
          Recuperar
        </button>

      </form>

    </div>

  );

}

export default ForgotPassword;