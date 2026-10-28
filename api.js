// Endereço da API (Projeto2). Mude aqui se a porta mudar.
const API_BASE_URL = "http://localhost:5249";

// fetch para a API: completa a URL e envia o token, se houver
async function apiFetch(caminho, opcoes = {}) {
    const token = sessionStorage.getItem('token');
    const headers = { ...(opcoes.headers || {}) };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    if (opcoes.body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }

    return fetch(`${API_BASE_URL}${caminho}`, { ...opcoes, headers });
}

// Transforma a resposta de erro da API em uma mensagem legível
async function lerErro(response) {
    const texto = await response.text();
    try {
        const data = JSON.parse(texto);
        if (data.error) return data.error;                                    // 409: { error: "..." }
        if (data.errors) return Object.values(data.errors).flat().join(' ');  // 400: erros de validação
        if (data.title) return data.title;
    } catch {
        if (texto) return texto;                                              // ex.: NotFound("Usuário não encontrado!")
    }
    return `Erro ${response.status}`;
    
}
