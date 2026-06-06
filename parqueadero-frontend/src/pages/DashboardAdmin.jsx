import { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import logo from "../assets/logo.png";


function DashboardAdmin() {

  // ==========================
  // ESTADOS
  // ==========================
  const [datos, setDatos] = useState(null);

  const [vehiculos, setVehiculos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [vehiculosSistema, setVehiculosSistema] = useState([]);
  const [espacios, setEspacios] = useState([]);

  const [busqueda, setBusqueda] = useState("");

  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  const [reporteFechas, setReporteFechas] = useState([]);
  const [reporteTipo, setReporteTipo] = useState([]);
  const [reporteUsuario, setReporteUsuario] = useState([]);

  const [reporteMes, setReporteMes] = useState([]);
  const [reporteAnio, setReporteAnio] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [frecuentes, setFrecuentes] = useState([]);
  const [promedio, setPromedio] = useState(0);

  // ==========================
  // TOKEN
  // ==========================
  const getToken = () => localStorage.getItem("token");

  // ==========================
  // INICIO
  // ==========================
  useEffect(() => {

    obtenerDashboard();
    obtenerVehiculos();
    obtenerUsuarios();
    obtenerVehiculosSistema();
    obtenerEspacios();

    obtenerReporteMes();
    obtenerReporteAnio();
    obtenerTipos();
    obtenerFrecuentes();
    obtenerPromedio();

  }, []);

  // ==========================
  // EXPORTAR EXCEL
  // ==========================
  const exportarExcel = (datos, nombreArchivo) => {

    const worksheet = XLSX.utils.json_to_sheet(datos);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Reporte"
    );

    XLSX.writeFile(
      workbook,
      `${nombreArchivo}.xlsx`
    );
  };

  // ==========================
  // DASHBOARD
  // ==========================
  const obtenerDashboard = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/dashboard",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setDatos(res.data);
  };

  // ==========================
  // VEHÍCULOS ACTIVOS
  // ==========================
  const obtenerVehiculos = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/vehiculos-activos",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setVehiculos(res.data);
  };

  // ==========================
  // USUARIOS
  // ==========================
  const obtenerUsuarios = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/usuarios",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setUsuarios(res.data);
  };

  // ==========================
  // VEHÍCULOS SISTEMA
  // ==========================
  const obtenerVehiculosSistema = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/vehiculos",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setVehiculosSistema(res.data);
  };

  // ==========================
  // ESPACIOS
  // ==========================
  const obtenerEspacios = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/espacios",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setEspacios(res.data);
  };

  // ==========================
  // CAMBIAR ESTADO ESPACIO
  // ==========================
  const cambiarEstadoEspacio = async (id, estado) => {

    await axios.put(
      `http://localhost:4000/api/admin/espacios/${id}`,
      { estado },
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    obtenerEspacios();
  };

  // ==========================
  // REPORTES
  // ==========================
  const obtenerReporteMes = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/mes",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setReporteMes(res.data);
  };

  const obtenerReporteAnio = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/anio",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setReporteAnio(res.data);
  };

  const obtenerTipos = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/tipos",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setTipos(res.data);
  };

  const obtenerFrecuentes = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/frecuentes",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setFrecuentes(res.data);
  };

  const obtenerPromedio = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/promedio",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setPromedio(res.data.promedio);
  };

  // ==========================
  // REPORTE FECHAS
  // ==========================
  const obtenerReporteFechas = async () => {

    const res = await axios.get(
      `http://localhost:4000/api/admin/reportes/fechas?desde=${desde}&hasta=${hasta}`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setReporteFechas(res.data);
  };

  // ==========================
  // REPORTE TIPO
  // ==========================
  const obtenerReporteTipo = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/tipo",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setReporteTipo(res.data);
  };

  // ==========================
  // REPORTE USUARIO
  // ==========================
  const obtenerReporteUsuario = async () => {

    const res = await axios.get(
      "http://localhost:4000/api/admin/reportes/usuario",
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    setReporteUsuario(res.data);
  };

  // ==========================
  // SALIDA
  // ==========================
  const darSalida = async (id) => {

    await axios.put(
      `http://localhost:4000/api/ingresos/salida/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    obtenerVehiculos();
    obtenerDashboard();
  };

  // ==========================
  // USUARIOS
  // ==========================
  const eliminarUsuario = async (id) => {

    await axios.delete(
      `http://localhost:4000/api/admin/usuarios/${id}`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    obtenerUsuarios();
  };

  const hacerAdmin = async (id) => {

    await axios.put(
      `http://localhost:4000/api/admin/usuarios/admin/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    obtenerUsuarios();
  };

  const hacerVIP = async (id) => {

    await axios.put(
      `http://localhost:4000/api/admin/usuarios/vip/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    obtenerUsuarios();
  };

  // ==========================
  // VEHÍCULOS
  // ==========================
  const eliminarVehiculo = async (id) => {

    await axios.delete(
      `http://localhost:4000/api/admin/vehiculos/${id}`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    obtenerVehiculosSistema();
  };

  // ==========================
  // LOGOUT
  // ==========================
const logout = () => {

  localStorage.removeItem("token");

  // redirige al inicio correctamente
  window.location.href = "/";
};
if (!getToken()) {
  window.location.href = "/";
  return null;
}

  if (!datos) return <h2>Cargando...</h2>;

  // ==========================
  // FILTRO BUSCADOR
  // ==========================
  const vehiculosFiltrados = vehiculosSistema.filter(v =>
    v.placa.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: "30px", background: "#E5E7EB", minHeight: "100vh", color: "black" }}>

    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
  <img
    src={logo}
    alt="Logo"
    style={{ width: "60px", height: "60px", objectFit: "contain" }}
  />

  <h1> PARQUEADERO EJECUTIVO</h1>
</div>
      

      <button onClick={logout} style={buttonStyle}>
        Cerrar sesión
      </button>

      <hr />

      {/* CARDS */}
      <div style={gridStyle}>

        <div style={cardStyle}>
          <h2>👥 Usuarios</h2>
          <h1>{datos.usuarios}</h1>
        </div>

        <div style={cardStyle}>
          <h2>🚗 Vehículos</h2>
          <h1>{datos.vehiculos}</h1>
        </div>

        <div style={cardStyle}>
          <h2>🅿️ Activos</h2>
          <h1>{datos.ingresosActivos}</h1>
        </div>

        <div style={cardStyle}>
          <h2>💳 Pagos</h2>
          <h1>{datos.pagos}</h1>
        </div>

        <div style={cardStyle}>
          <h2>💰 Ganancias</h2>
          <h1>${datos.gananciasHoy}</h1>
        </div>

      </div>

      {/* ESPACIOS */}
      <h2> Gestión Visual Espacios</h2>

      <div style={espaciosGrid}>

       {espacios.map((e) => (

  <div
    key={e.id_espacio}
    style={{
      ...espacioCard,
      background:
        e.estado === "libre"
          ? "#22c55e"
          : e.estado === "ocupado"
          ? "#ef4444"
          : e.estado === "bloqueado"
          ? "#f59e0b"
          : "#6b7280"
    }}
  >

    <h3>#{e.id_espacio}</h3>

    <p>{e.estado}</p>

    <button
      style={buttonStyle}
      onClick={() =>
        cambiarEstadoEspacio(
          e.id_espacio,
          "bloqueado"
        )
      }
    >
      ⚠️ Bloquear
    </button>

    <button
      style={buttonStyle}
      onClick={() =>
        cambiarEstadoEspacio(
          e.id_espacio,
          "mantenimiento"
        )
      }
    >
      🛠️ Mantenimiento
    </button>

    <button
      style={buttonStyle}
      onClick={() =>
        cambiarEstadoEspacio(
          e.id_espacio,
          "ocupado"
        )
      }
    >
      🚫 OCUPADO
    </button>

    <button
      style={buttonStyle}
      onClick={() =>
        cambiarEstadoEspacio(
          e.id_espacio,
          "libre"
        )
      }
    >
      ✅ Liberar
    </button>

  </div>

))}
      </div>

      {/* BUSCADOR */}
      <h2>🔎 Buscar Vehículo</h2>

      <input
        type="text"
        placeholder="Buscar por placa..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={inputStyle}
      />

      {/* VEHÍCULOS */}
      <h2> Vehículos</h2>

      <button
        style={buttonStyle}
        onClick={() =>
          exportarExcel(
            vehiculosSistema,
            "vehiculos"
          )
        }
      >
        📥 Descargar Excel
      </button>

      <table border="1" width="100%" style={tableStyle}>

        <thead>
          <tr>
            <th>Placa</th>
            <th>Marca</th>
            <th>Color</th>
            <th>Propietario</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>

          {vehiculosFiltrados.map(v => (

            <tr key={v.id_vehiculo}>

              <td>{v.placa}</td>
              <td>{v.marca}</td>
              <td>{v.color}</td>
              <td>{v.nombre}</td>

              <td>

                <button
                  style={buttonStyle}
                  onClick={() => eliminarVehiculo(v.id_vehiculo)}
                >
                  🗑️ Eliminar
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {/* REPORTES FECHAS */}
      <h2>📅 Reporte por Fechas</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

        <input
          type="date"
          value={desde}
          onChange={(e) => setDesde(e.target.value)}
          style={inputStyle}
        />

        <input
          type="date"
          value={hasta}
          onChange={(e) => setHasta(e.target.value)}
          style={inputStyle}
        />

        <button style={buttonStyle} onClick={obtenerReporteFechas}>
          Buscar
        </button>

        <button
          style={buttonStyle}
          onClick={() =>
            exportarExcel(
              reporteFechas,
              "reporte_fechas"
            )
          }
        >
          📥 Excel
        </button>

      </div>

      <table border="1" width="100%" style={tableStyle}>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>

          {reporteFechas.map((r, i) => (

            <tr key={i}>
              <td>{r.fecha}</td>
              <td>${r.total}</td>
            </tr>

          ))}

        </tbody>
      </table>

      {/* REPORTE TIPO */}
      <h2>🚗 Por Tipo</h2>
      

      <button style={buttonStyle} onClick={obtenerReporteTipo}>
        Cargar
      </button>

      <button
        style={buttonStyle}
        onClick={() =>
          exportarExcel(
            reporteTipo,
            "reporte_tipo"
          )
        }
      >
        📥 Excel
      </button>

      {reporteTipo.map((t, i) => (
        <p key={i}>
          {t.tipo}: {t.total}
        </p>
      ))}

      {/* REPORTE USUARIO */}
      <h2>👤 Por Usuario</h2>

      <button style={buttonStyle} onClick={obtenerReporteUsuario}>
        Cargar
      </button>

      <button
        style={buttonStyle}
        onClick={() =>
          exportarExcel(
            reporteUsuario,
            "reporte_usuario"
          )
        }
      >
        📥 Excel
      </button>

      {reporteUsuario.map((u, i) => (
        <p key={i}>
          {u.nombre}: {u.ingresos}
        </p>
      ))}

      {/* REPORTES GENERALES */}
      <h2>📊 Reportes</h2>

      <div style={reportesContainer}>

        <div style={reporteCard}>
          <h3>Mes</h3>

          {reporteMes.map((r, i) => (
            <p key={i}>
              Mes {r.mes}: ${r.total}
            </p>
          ))}
        </div>

        <div style={reporteCard}>
          <h3>Año</h3>

          {reporteAnio.map((r, i) => (
            <p key={i}>
              {r.anio}: ${r.total}
            </p>
          ))}
        </div>

        <div style={reporteCard}>
          <h3>Tipos</h3>

          {tipos.map((t, i) => (
            <p key={i}>
              {t.tipo}: {t.total}
            </p>
          ))}
        </div>

        <div style={reporteCard}>
          <h3>Frecuentes</h3>

          {frecuentes.map((f, i) => (
            <p key={i}>
              {f.placa}: {f.ingresos}
            </p>
          ))}
        </div>

      </div>

      <div style={promedioCard}>
        <h2>
          Promedio horas: {Number(promedio).toFixed(2)}
        </h2>
      </div>

    </div>
  );
}

// ==========================
// ESTILOS
// ==========================
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
  gap: "20px",
  marginBottom: "30px"
};
//color ususario,vehiculos,activos,pagos,ganancias//
const cardStyle = {
  background: "#e28f2f",
  color: "black",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center"
};
//color tabla//
const tableStyle = {
  width: "100%",
  marginTop: "20px",
  borderCollapse: "collapse",
  background: "white",
  color: "black"
};

const espaciosGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
  gap: "15px",
  marginBottom: "30px"
};
//color targetas gestion visual//
const espacioCard = {
  padding: "20px",
  borderRadius: "12px",
  color: "black",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  gap: "10px"
};
// bordes de opcion de busquedad//
const inputStyle = {
  padding: "10px",
  width: "250px",
  borderRadius: "10px",
  border: "1px solid #080808",
  marginBottom: "20px"
};
//botones//
const buttonStyle = {
  padding: "10px 15px",
  borderRadius: "10px",
  border: "none",
  background: "#e28f2f",
  color: "black",
  cursor: "pointer",
  margin: "5px"
};

const reportesContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px",
  marginTop: "20px"
};
//color targetas reportes
const reporteCard = {
  background: "#e28f2f",
  color: "black",
  padding: "20px",
  borderRadius: "12px"
};
//color promedio//
const promedioCard = {
  marginTop: "20px",
  background: "#e28f2f",
  color: "black",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center"
};

export default DashboardAdmin;