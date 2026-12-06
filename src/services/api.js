export const buscarFraseDoDia = async () => {
    try {
        const response = await fetch('https://type.fit/api/quotes');
        if (!response.ok) throw new Error('Falha ao buscar a frase');
        const data = await response.json();
        
        // Pega uma frase aleatória do array
        const fraseAleatoria = data[Math.floor(Math.random() * data.length)];
        return {
            texto: fraseAleatoria.text,
            autor: fraseAleatoria.author || 'Autor Desconhecido'
        };
    } catch (error) {
        console.error(error);
        throw new Error('Não foi possível carregar a frase do dia.');
    }
};