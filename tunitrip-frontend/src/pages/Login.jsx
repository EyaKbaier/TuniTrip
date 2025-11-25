import { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { login } from "../services/authService";  

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await login(formData.email, formData.password);

    if (data.token) {
      localStorage.setItem("token", data.token);
      alert("Connexion réussie !");
      navigate("/");
    } else {
      alert(data.message || "Erreur lors de la connexion");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <Link to="/" className="text-decoration-none">
                    <h2 className="fw-bold text-success mb-1">
                      <i className="bi bi-compass me-2"></i>
                      TuniTrip
                    </h2>
                  </Link>
                  <p className="text-muted">Connectez-vous à votre compte</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-semibold">
                      <i className="bi bi-envelope me-2"></i>
                      Adresse email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="email"
                      placeholder="votre@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold">
                      <i className="bi bi-lock me-2"></i>
                      Mot de passe
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="password"
                      placeholder="Votre mot de passe"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-success btn-lg w-100 py-3 mb-4">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Se connecter
                  </button>

                  <div className="text-center">
                    <span className="text-muted">Nouveau sur TuniTrip ? </span>
                    <Link to="/register" className="text-decoration-none fw-semibold text-success">
                      Créer un compte
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
