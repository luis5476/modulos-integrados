import { useState } from "react";
import axios from "axios";

function FormularioVehiculo() {

  const [placa, setPlaca] = useState("");
  const [tipo, setTipo] = useState("");
  const [marca, setMarca] = useState("");
  const [color, setColor] = useState("");

  const [ingreso, setIngreso] = useState(null);
  const [pago, setPago] = useState(null);

  // ==========================
  // REGISTRAR VEHICULO
  // ==========================
  const registrarVehiculo = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      console.log(payload);

      // REGISTRAR VEHICULO
      const responseVehiculo = await axios.post(

        "http://localhost:4000/api/vehiculos",

        {
          placa,
          tipo,
          marca,
          color,
          id_usuario: payload.id
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      const idVehiculo = responseVehiculo.data.id_vehiculo;

      // CREAR INGRESO
      const responseIngreso = await axios.post(

        "http://localhost:4000/api/ingresos",

        {
          id_vehiculo: idVehiculo
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setIngreso(responseIngreso.data);

      alert(
        `✅ Vehículo ingresado correctamente
        
Espacio asignado:
${responseIngreso.data.id_espacio}`
      );

    } catch (error) {

      console.log("ERROR COMPLETO:");
      console.log(error);

      console.log("DATA:");
      console.log(error.response?.data);

      console.log("MYSQL:");
      console.log(error.response?.data?.error);

      alert("❌ Error al registrar");

    }

  };

  // ==========================
  // REGISTRAR SALIDA
  // ==========================
  const registrarSalida = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.put(

        `http://localhost:4000/api/ingresos/salida/${ingreso.id_ingreso}`,

        {},

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setPago(response.data);

      alert("✅ Salida registrada");

    } catch (error) {

      console.log(error.response?.data || error);

      alert("❌ Error en salida");

    }

  };

  return (

    <div>

      <h2>Ingresar Vehículo</h2>

      <form onSubmit={registrarVehiculo}>

        <input
          type="text"
          placeholder="Placa"
          value={placa}
          onChange={(e) => setPlaca(e.target.value)}
        />

        <br /><br />

        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >

          <option value="">
            Seleccione tipo
          </option>

          <option value="carro">
            Carro
          </option>

          <option value="moto">
            Moto
          </option>

          <option value="bicicleta">
            Bicicleta
          </option>

        </select>

        <br /><br />

        <input
          type="text"
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Ingresar al Parqueadero
        </button>

      </form>

      {/* PARQUEO ACTIVO */}

      {
        ingreso && (

          <div style={{ marginTop: "20px" }}>

            <h3>🚗 Parqueo Activo</h3>

            <p>
              <strong>Ingreso:</strong>
              {" "}
              {ingreso.id_ingreso}
            </p>

            <p>
              <strong>Espacio:</strong>
              {" "}
              {ingreso.id_espacio}
            </p>

            <button onClick={registrarSalida}>
              Registrar Salida
            </button>

          </div>

        )
      }

      {/* PAGO */}

      {
        pago && (

          <div style={{ marginTop: "20px" }}>

            <h3>💰 Pago Generado</h3>

            <p>
              <strong>Horas:</strong>
              {" "}
              {pago.horas}
            </p>

            <p>
              <strong>Total:</strong>
              {" "}
              ${pago.total}
            </p>

          </div>

        )
      }

    </div>

  );

}

export default FormularioVehiculo;