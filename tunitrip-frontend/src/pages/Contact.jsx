import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire soumis:', formData);
    alert('Merci pour votre message! Nous vous répondrons bientôt.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        {/* En-tête de la page */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-success">Contact</h1>
          <p className="lead text-muted">TuniTrip.</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <div className="row">
                  {/* Formulaire de contact */}
                  <div className="col-md-6">
                    <h3 className="fw-bold mb-4">Contact us</h3>
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="Votre nom"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="email"
                          className="form-control form-control-lg"
                          placeholder="Votre email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="Sujet"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <textarea
                          className="form-control form-control-lg"
                          placeholder="Votre message"
                          rows="5"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>
                      <button 
                        type="submit" 
                        className="btn btn-success btn-lg w-100"
                      >
                        Envoyer le message
                      </button>
                      
                    </form>
                  </div>

                  {/* Informations de contact */}
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;