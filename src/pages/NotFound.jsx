import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h1>404</h1>
            <p>Página não encontrada</p>
            <Link to="/" className="btn" style={{ marginTop: '1rem' }}>Voltar para a Home</Link>
        </div>
    );
}
export default NotFound;