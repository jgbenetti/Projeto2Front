// Precisa do api.js carregado antes

// "há 5 min", "ontem", "há 3 dias"... A API manda datas em UTC (com "Z"), então new Date() converte certo
function tempoRelativo(iso) {
    const data = new Date(iso);
    const segundos = Math.floor((Date.now() - data.getTime()) / 1000);

    if (segundos < 60) return "agora";
    const minutos = Math.floor(segundos / 60);
    if (minutos < 60) return `há ${minutos} min`;
    const horas = Math.floor(minutos / 60);
    if (horas < 24) return `há ${horas} h`;
    const dias = Math.floor(horas / 24);
    if (dias === 1) return "ontem";
    if (dias < 7) return `há ${dias} dias`;
    return data.toLocaleDateString("pt-BR");
}

// Data e hora completas, para o "title" (aparece ao passar o mouse)
function dataHoraCompleta(iso) {
    return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

function criarTempo(iso) {
    const span = document.createElement("span");
    span.textContent = tempoRelativo(iso);
    span.title = dataHoraCompleta(iso);
    return span;
}

// Texto de uma postagem. Usa textContent (nunca innerHTML): se alguém escrever <script>, aparece como texto
// Spoiler: o texto fica borrado até clicar em "Mostrar spoiler"
function criarConteudo(texto, spoiler) {
    const div = document.createElement("div");
    div.className = "postagem-texto";
    div.textContent = texto;

    if (!spoiler) return div;

    const wrapper = document.createElement("div");
    wrapper.className = "spoiler";
    div.classList.add("spoiler-oculto");
    div.setAttribute("aria-hidden", "true");

    const botao = document.createElement("button");
    botao.className = "btn btn-outline spoiler-botao";
    botao.textContent = "Contém spoiler · Mostrar";
    botao.onclick = () => {
        div.classList.remove("spoiler-oculto");
        div.removeAttribute("aria-hidden");
        botao.remove();
    };

    wrapper.appendChild(div);
    wrapper.appendChild(botao);
    return wrapper;
}

// Uma linha de "Atividade recente"
function criarItemAtividade(a) {
    const item = document.createElement("a");
    item.className = "atividade-item";
    item.href = `topico.html?id=${a.topicoId}#postagem-${a.postagemId}`;

    const linha = document.createElement("div");
    linha.className = "atividade-linha";
    const quem = document.createElement("strong");
    quem.textContent = `@${a.autorNomeUsuario}`;
    linha.appendChild(quem);
    linha.appendChild(document.createTextNode(a.ehNovoTopico ? " criou o tópico " : " respondeu em "));
    const topico = document.createElement("strong");
    topico.textContent = `"${a.topicoTitulo}"`;
    linha.appendChild(topico);
    item.appendChild(linha);

    const meta = document.createElement("div");
    meta.className = "card-meta atividade-meta";
    meta.textContent = `${a.livroTitulo} · ${a.grupoNome} · `;
    meta.appendChild(criarTempo(a.dataCriacao));
    item.appendChild(meta);

    const trecho = document.createElement("div");
    trecho.className = "atividade-trecho";
    trecho.textContent = a.spoiler ? "(contém spoiler)" : a.trecho;
    if (a.spoiler) trecho.classList.add("text-muted");
    item.appendChild(trecho);

    return item;
}
