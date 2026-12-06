import React, { useState } from 'react';
import CardCurso from '../components/CardCurso';
import { cursosData } from '../data/iasData';

function Cursos() {
    const [filtro, setFiltro] = useState('Todos');
    const cursosFiltrados = filtro === 'Todos' ? cursosData : cursosData.filter(c => c.turno === filtro);

    return (
        <div>
            <h2>Nossos Cursos</h2>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {['Todos', 'Matutino', 'Vespertino', 'Noturno'].map(t => (
                    <button key={t} onClick={() => setFiltro(t)} className="btn" style={{ padding: '0.5rem 1rem', background: filtro === t ? '#e63946' : 'transparent', border: '1px solid #e63946' }}>{t}</button>
                ))}
            </div>
            <div className="grid">
                {cursosFiltrados.map((curso) => (
                    <CardCurso key={curso.id} curso={curso} />
                ))}
            </div>
        </div>
    );
}
export default Cursos;