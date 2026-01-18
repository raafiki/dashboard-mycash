import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Dashboard (em construção)</div>} />
        <Route path="/cartoes" element={<div>Cartões (em construção)</div>} />
        <Route path="/transacoes" element={<div>Transações (em construção)</div>} />
        <Route path="/perfil" element={<div>Perfil (em construção)</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
