// Precisa do api.js carregado antes

// Monta o card de um grupo. "acoes" é uma função que recebe o grupo e devolve os botões
function criarCardGrupo(grupo, acoes) {
    const card = document.createElement("div");
    card.className = "card";

    const titulo = document.createElement("h2");
    const link = document.createElement("a");
    link.className = "link-titulo";
    link.href = `grupo.html?id=${grupo.id}`;
    link.textContent = grupo.nome;
    titulo.appendChild(link);
    if (grupo.privado) titulo.appendChild(criarBadge("Privado"));
    if (grupo.meuPapel === "Admin") titulo.appendChild(criarBadge("Admin", true));
    if (grupo.meuPapel === "Moderador") titulo.appendChild(criarBadge("Moderador", true));
    // Para o admin: quantas pessoas pediram para entrar
    if (grupo.solicitacoesPendentes) {
        const n = grupo.solicitacoesPendentes;
        const badge = criarBadge(n === 1 ? "1 solicitação" : `${n} solicitações`);
        badge.classList.add("badge-alerta");
        titulo.appendChild(badge);
    }
    card.appendChild(titulo);

    const meta = document.createElement("p");
    meta.className = "card-meta";
    const membros = grupo.totalMembros === 1 ? "1 membro" : `${grupo.totalMembros} membros`;
    meta.textContent = `${membros} · criado por @${grupo.criadorNomeUsuario}`;
    card.appendChild(meta);

    const descricao = document.createElement("p");
    descricao.textContent = grupo.descricao || "Sem descrição.";
    if (!grupo.descricao) descricao.className = "text-muted";
    card.appendChild(descricao);

    const rodape = document.createElement("div");
    rodape.className = "card-actions";
    acoes(grupo).forEach(el => rodape.appendChild(el));
    card.appendChild(rodape);

    return card;
}

function criarBadge(texto, destaque = false) {
    const span = document.createElement("span");
    span.className = destaque ? "badge badge-accent" : "badge";
    span.textContent = texto;
    return span;
}

function criarBotao(texto, classe, onclick) {
    const btn = document.createElement("button");
    btn.className = `btn ${classe}`;
    btn.textContent = texto;
    btn.onclick = onclick;
    return btn;
}

// Entra ou sai de um grupo; devolve null se deu certo ou a mensagem de erro
async function entrarNoGrupo(id) {
    const res = await apiFetch(`/api/Grupo/${id}/entrar`, { method: "POST" });
    return res.ok ? null : await lerErro(res);
}

async function sairDoGrupo(id) {
    const res = await apiFetch(`/api/Grupo/${id}/sair`, { method: "POST" });
    return res.ok ? null : await lerErro(res);
}

// Grupos privados: pedir para entrar (mensagem opcional) ou desistir do pedido
async function pedirParaEntrar(id, mensagem) {
    const res = await apiFetch(`/api/Grupo/${id}/solicitacoes`, {
        method: "POST",
        body: JSON.stringify({ mensagem: mensagem || null })
    });
    return res.ok ? null : await lerErro(res);
}

async function cancelarSolicitacao(id) {
    const res = await apiFetch(`/api/Grupo/${id}/solicitacoes/minha`, { method: "DELETE" });
    return res.ok ? null : await lerErro(res);
}
