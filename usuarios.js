// Avatares e links para perfis

// Cores para avatares sem foto; a mesma pessoa sempre recebe a mesma cor
const CORES_AVATAR = ["#465888", "#7a5c99", "#3f7d6e", "#a0623a", "#8a4f5c", "#4f7299", "#6b7a3a"];

function iniciais(nome) {
    const partes = (nome || "?").trim().split(/\s+/);
    const letras = partes.length > 1 ? partes[0][0] + partes[partes.length - 1][0] : partes[0].slice(0, 2);
    return letras.toUpperCase();
}

function corDoNome(nome) {
    let soma = 0;
    for (const c of nome || "") soma = (soma * 31 + c.charCodeAt(0)) % 9973;
    return CORES_AVATAR[soma % CORES_AVATAR.length];
}

// Avatar redondo: a foto, ou as iniciais se não houver foto ou ela não carregar.
// tamanho: "pp" (navbar), "p" (listas), "m" (postagens), "g" (perfil)
function criarAvatar(nome, fotoUrl, tamanho = "p") {
    const semFoto = document.createElement("span");
    semFoto.className = `avatar avatar-${tamanho}`;
    semFoto.style.background = corDoNome(nome);
    semFoto.textContent = iniciais(nome);
    semFoto.setAttribute("aria-hidden", "true");

    if (!fotoUrl) return semFoto;

    const img = document.createElement("img");
    img.className = `avatar avatar-${tamanho}`;
    img.src = fotoUrl;
    img.alt = "";
    img.onerror = () => img.replaceWith(semFoto);
    return img;
}

// Link para o perfil de alguém (contas desativadas não têm perfil, então viram texto)
function criarLinkPerfil(usuarioId, texto, ativo = true) {
    if (!ativo) {
        const span = document.createElement("span");
        span.textContent = texto;
        return span;
    }
    const a = document.createElement("a");
    a.className = "link-perfil";
    a.href = `perfil.html?id=${usuarioId}`;
    a.textContent = texto;
    return a;
}
