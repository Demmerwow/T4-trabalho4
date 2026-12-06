import React from 'react';
import CardProfessor from '../components/CardProfessor';
import { professoresData } from '../data/iasData';

function Professores() {
    return (
        <div>
            <h2>Corpo Docente</h2>
            <div className="grid">
                {professoresData.map((prof) => (
                    <CardProfessor key={prof.id} {...prof} />
                ))}
            </div>
        </div>
    );
}
export default Professores;