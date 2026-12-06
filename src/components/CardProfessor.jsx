import React from 'react';

function CardProfessor({ nome, titulacao, disciplina, imagem }) {
    return (
        <article className="card">
            <img src={imagem} alt={`Foto de ${nome}`} />
            <h3>{nome}</h3>
            <p><strong>{titulacao}</strong></p>
            <p>{disciplina}</p>
        </article>
    );
}
export default CardProfessor;