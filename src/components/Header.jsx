import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

function Header() {
    const { interesses } = useContext(AppContext);

    return (
        <header className="main-header">
            <div className="logo">IAS <span>// ARKHAM LABS</span></div>
            <nav>
                <ul className="nav-links">
                    <li><Link to="/">Início</Link></li>
                    <li><Link to="/cursos">Cursos</Link></li>
                    <li><Link to="/professores">Professores</Link></li>
                    <li><Link to="/contato">Contato</Link></li>
                    <li style={{ color: '#e63946', fontWeight: 'bold' }}>
                        ❤️ Interesses ({interesses.length})
                    </li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;