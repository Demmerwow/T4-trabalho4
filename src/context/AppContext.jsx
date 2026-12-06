import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Pega os dados do LocalStorage ou inicia vazio
    const [interesses, setInteresses] = useState(() => {
        const salvo = localStorage.getItem('ias_interesses');
        return salvo ? JSON.parse(salvo) : [];
    });

    // Salva no LocalStorage sempre que mudar
    useEffect(() => {
        localStorage.setItem('ias_interesses', JSON.stringify(interesses));
    }, [interesses]);

    const adicionarInteresse = (curso) => {
        if (!interesses.find(c => c.id === curso.id)) {
            setInteresses([...interesses, curso]);
        }
    };

    const removerInteresse = (id) => {
        setInteresses(interesses.filter(c => c.id !== id));
    };

    return (
        <AppContext.Provider value={{ interesses, adicionarInteresse, removerInteresse }}>
            {children}
        </AppContext.Provider>
    );
};