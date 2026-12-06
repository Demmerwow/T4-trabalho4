import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { buscarFraseDoDia } from '../services/api';

function Home() {
    const [frase, setFrase] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        const carregarFrase = async () => {
            try {
                setLoading(true);
                const dados = await buscarFraseDoDia();
                setFrase(dados);
            } catch (err) {
                setErro(err.message);
            } finally {
                setLoading(false);
            }
        };

        carregarFrase();
    }, []);

    return (
        <section>
            <h1>Educação que<br />transforma <span>Gotham.</span></h1>
            <p style={{ color: '#8a8a9a', maxWidth: '70ch', marginBottom: '2rem' }}>
                O Instituto Arkham do Saber é referência em educação inclusiva e humanizada em Gotham City.
            </p>

            {/* Exibição da Frase da API */}
            <div style={{ minHeight: '60px', marginBottom: '2rem' }}>
                {loading && <p style={{ color: '#e63946' }}>Carregando inspiração...</p>}
                {erro && <p style={{ color: '#ff4d4d' }}>{erro}</p>}
                {frase && (
                    <p style={{ fontStyle: 'italic', borderLeft: '3px solid #e63946', paddingLeft: '1rem', color: '#ccc' }}>
                        "{frase.texto}" <br/><strong>— {frase.autor}</strong>
                    </p>
                )}
            </div>

            <Link to="/cursos" className="btn">Explorar Cursos</Link>
            <img src="/images/hero.jpg" alt="Campus do IAS" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '12px', marginTop: '3rem' }} />
        </section>
    );
}
export default Home;