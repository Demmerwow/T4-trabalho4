import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cursos from './pages/Cursos';
import Professores from './pages/Professores';
import Contato from './pages/Contato';
import NotFound from './pages/NotFound';

function App() {
    return (
        <Router>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/cursos" element={<Cursos />} />
                    <Route path="/professores" element={<Professores />} />
                    <Route path="/contato" element={<Contato />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </Router>
    );
}

export default App;