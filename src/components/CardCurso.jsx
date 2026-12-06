import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

function CardCurso({ curso }) {
    const { interesses, adicionarInteresse, removerInteresse } = useContext(AppContext);
    const estaSalvo = interesses.find(c => c.id === curso.id);

    return (
        <article className="card">
            <img src={curso.imagem} alt={`Curso de ${curso.titulo}`} />
            <h3>{curso.titulo}</h3>
            <p>{curso.descricao}</p>
            <p style={{ color: '#e63946', marginTop: '0.5rem', fontSize: '0.85rem' }}>
                {curso.duracao} | {curso.turno} | {curso.carga}
            </p>
            
            <button 
                onClick={() => estaSalvo ? removerInteresse(curso.id) : adicionarInteresse(curso)}
                style={{ marginTop: '1rem', background: estaSalvo ? '#b3001b' : 'transparent', border: '1px solid #e63946', color: '#fff', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                {estaSalvo ? 'Remover dos Interesses' : '❤️ Tenho Interesse'}
            </button>
        </article>
    );
}
export default CardCurso;