import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import AboutAstralAIs from '../pages/AboutAstralAIs';
import Template from './Template';
import RequireAuth from './Requisitos/RequireAuth';

function Rotas() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Template />
            </RequireAuth>
          }
        >
          <Route index element={<AboutAstralAIs />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Rotas;
