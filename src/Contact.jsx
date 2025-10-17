import React, { useState } from 'react';
import PopUp from './components/PopUp';

function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    // Validar nome
    if (!formData.nome.trim()) {
      return { valid: false, message: '❌ Por favor, preenche o teu nome.' };
    }

    // Validar email
    if (!formData.email.trim()) {
      return { valid: false, message: '❌ Por favor, preenche o teu email.' };
    }
    if (!formData.email.includes('@')) {
      return { valid: false, message: '❌ O email deve conter o símbolo @.' };
    }

    // Validar assunto
    if (!formData.assunto.trim()) {
      return { valid: false, message: '❌ Por favor, preenche o assunto.' };
    }

    // Validar mensagem
    if (!formData.mensagem.trim()) {
      return { valid: false, message: '❌ Por favor, escreve uma mensagem.' };
    }
    if (formData.mensagem.trim().length < 10) {
      return { valid: false, message: '❌ A mensagem deve ter no mínimo 10 caracteres.' };
    }

    return { valid: true, message: '✅ Formulário enviado com sucesso! Obrigado pelo contacto.' };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar formulário
    const validation = validateForm();
    if (!validation.valid) {
      setFeedback({ type: 'error', message: validation.message });
      return;
    }

  // Mostrar estado de carregamento
  setLoading(true);

  // Simular processamento no servidor: esperar 1.5s antes de mostrar o PopUp de sucesso
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Após delay, mostrar feedback de sucesso
  setFeedback({ type: 'success', message: '✅ Formulário enviado com sucesso! Obrigado pelo contacto.' });

    // Limpar formulário
    setFormData({
      nome: '',
      email: '',
      assunto: '',
      mensagem: ''
    });

  setLoading(false);

    // Remover feedback após 3 segundos
    setTimeout(() => {
      setFeedback({ type: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <div className="contact-inner">
        <h1>Contacto</h1>
        <p>Tem perguntas? Envia-nos uma mensagem.</p>

        {/* Popup de Feedback */}
        <PopUp
          type={feedback.type}
          message={feedback.message}
          duration={3000}
          onClose={() => setFeedback({ type: '', message: '' })}
        />

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Nome *
            <input
              type="text"
              name="nome"
              placeholder="O teu nome"
              value={formData.nome}
              onChange={handleChange}
              disabled={loading}
            />
          </label>

          <label>
            Email *
            <input
              type="email"
              name="email"
              placeholder="email@exemplo.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
          </label>

          <label>
            Assunto *
            <input
              type="text"
              name="assunto"
              placeholder="Assunto da tua mensagem"
              value={formData.assunto}
              onChange={handleChange}
              disabled={loading}
              maxLength="100"
            />
            <span className="char-count">{formData.assunto.length}/100</span>
          </label>

          <label>
            Mensagem * (mín. 10 caracteres)
            <textarea
              name="mensagem"
              placeholder="Escreve a tua mensagem..."
              value={formData.mensagem}
              onChange={handleChange}
              disabled={loading}
              rows="6"
              maxLength="500"
            />
            <span className="char-count">{formData.mensagem.length}/500</span>
          </label>

          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'A enviar...' : 'Enviar'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;