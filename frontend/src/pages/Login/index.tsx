import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import logo from '../../assets/logo.png';

interface LocationState {
  from?: { pathname?: string };
}

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const from = (location.state as LocationState)?.from?.pathname ?? '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setLoading(true);
    try {
      await login(email, senha);
      navigate(from, { replace: true });
    } catch {
      setErro('E-mail ou senha inválidos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-lg"
      >
        <h1 className="sr-only">Entrar no Astrea</h1>
        <div className="mb-8 flex justify-center">
          <img src={logo} alt="Astrea" className="h-8 w-auto" />
        </div>

        <label className="mb-1 block text-sm text-gray-500" htmlFor="email">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-[#5E4ECE] focus-visible:ring-2 focus-visible:ring-[#5E4ECE]/40"
        />

        <label className="mb-1 block text-sm text-gray-500" htmlFor="senha">
          Senha
        </label>
        <input
          id="senha"
          type="password"
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          className="mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-[#5E4ECE] focus-visible:ring-2 focus-visible:ring-[#5E4ECE]/40"
        />

        {erro && (
          <p role="alert" className="mb-4 text-sm text-red-500">
            {erro}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#5E4ECE] px-4 py-2 font-medium text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#5E4ECE]/40 disabled:opacity-50"
        >
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}

export default Login;
