import RequiredMark from "../components/RequiredMark";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";
import { API_BASE_URL } from "../config/api";

const Login = () => {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!correo || !contrasena) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          correo,
          contrasena,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Credenciales inválidas");
        return;
      }

      if (data?.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate("/dashboard");
    } catch (err) {
      console.error("Error en login:", err);
      setError("Error en el servidor");
    }
  };

  return (
    <div className="login-page d-flex justify-content-center align-items-center">
      <div className="login-box shadow bg-white p-5 rounded">
        <div className="row">
          <div className="col-md-6 d-flex justify-content-center align-items-center">
            <img
              src="/pjServices-logo.png"
              alt="PJ Logo"
              className="img-fluid logo-img"
            />
          </div>

          <div className="col-md-6">
            <h4 className="mb-4">Inicio de sesión</h4>

            <form onSubmit={handleSubmit}>
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="form-group mb-3">
                <label>Correo<RequiredMark /></label>
                <input
                  type="email"
                  className="form-control"
                  value={correo}
                  onChange={(event) => setCorreo(event.target.value)}
                  required
                />
              </div>

              <div className="form-group mb-4">
                <label>Contraseña<RequiredMark /></label>
                <input
                  type="password"
                  className="form-control"
                  value={contrasena}
                  onChange={(event) => setContrasena(event.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-teal w-100 mb-3">
                Iniciar sesión
              </button>

              <div className="text-center">
                <Link to="/olvide-contrasena" className="text-muted login-link">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
