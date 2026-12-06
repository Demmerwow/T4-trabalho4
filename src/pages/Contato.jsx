import React, { useState } from 'react';

function Contato() {
    const [enviado, setEnviado] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setEnviado(true);
        e.target.reset();
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2>Fale Conosco</h2>
            {enviado && <p style={{ color: '#22c55e', marginBottom: '1rem' }}>Mensagem enviada com sucesso!</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" placeholder="Nome completo" required />
                <input type="email" placeholder="E-mail" required />
                <textarea placeholder="Sua mensagem" rows="5" required />
                <button type="submit" className="btn">Enviar</button>
            </form>
        </div>
    );
}
export default Contato;