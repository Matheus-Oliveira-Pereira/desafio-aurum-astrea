import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Template from './Template';
import RequireAuth from './Requisitos/RequireAuth';
import AboutAstreaAIs from '../pages/AboutAstrealAIs';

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
          <Route index element={<AboutAstreaAIs />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Rotas;
