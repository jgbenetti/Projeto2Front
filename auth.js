// Precisa do api.js carregado antes

async function checkAuth() {
    const token = localStorage.getItem('token');

    if (!token) {
        window.location.href = 'login.html';
        return null;
    }

    try {
        const res = await apiFetch('/api/Login/me');  // apiFetch já envia o token no header

        if (!res.ok) {
            localStorage.removeItem('token');
            window.location.href = 'login.html';
            return null;
        }

        return await res.json();

    } catch (err) {
        console.error('Auth check failed:', err);
        window.location.href = 'login.html';
        return null;
    }
}

async function logout() {
    localStorage.removeItem('token');  // ✅ clear token
    window.location.href = 'login.html';
}

// Para as páginas de login e cadastro: se já existe um token válido, vai direto para o dashboard
async function redirecionarSeLogado() {
    if (!localStorage.getItem('token')) return;

    try {
        const res = await apiFetch('/api/Login/me');
        if (res.ok) {
            window.location.href = 'dashboard.html';
        } else {
            localStorage.removeItem('token');  // token vencido ou inválido
        }
    } catch {
        // API fora do ar: fica na página de login
    }
}
