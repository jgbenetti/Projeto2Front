// Precisa do api.js carregado antes (e do grupos.js, para criarBadge)

// "2026-11-30" → "30/11/2026"
// Não usar new Date("2026-11-30"): ele lê como meia-noite UTC e no Brasil vira 29/11
function formatarData(iso) {
    const [ano, mes, dia] = iso.split("-");
    return `${dia}/${mes}/${ano}`;
}

function textoDias(n, singular, plural) {
    return n === 1 ? `1 ${singular}` : `${n} ${plural}`;
}

// Capa do livro; se não houver ou a imagem não carregar, mostra uma capa simples com o título
function criarCapa(leitura) {
    const placeholder = document.createElement("div");
    placeholder.className = "capa capa-vazia";
    const tituloCapa = document.createElement("span");
    tituloCapa.textContent = leitura.livroTitulo;
    placeholder.appendChild(tituloCapa);

    if (!leitura.livroCapaUrl) return placeholder;

    const img = document.createElement("img");
    img.className = "capa";
    img.alt = `Capa de ${leitura.livroTitulo}`;
    img.src = leitura.livroCapaUrl;
    img.onerror = () => img.replaceWith(placeholder);
    return img;
}

// Card de uma leitura. Clicar no card abre a discussão (a não ser com opcoes.semDiscussao,
// usado na própria página da leitura). opcoes.mostrarGrupo: exibe o nome do grupo; opcoes.acoes: botões extras
function criarCardLeitura(leitura, opcoes = {}) {
    const card = document.createElement("div");
    card.className = "card card-leitura";

    card.appendChild(criarCapa(leitura));

    const info = document.createElement("div");
    info.className = "leitura-info";

    // O título é o link; o CSS (.link-card) estica a área clicável sobre o card inteiro
    const titulo = document.createElement("h2");
    if (opcoes.semDiscussao) {
        titulo.textContent = leitura.livroTitulo;
    } else {
        card.classList.add("card-clicavel");
        const link = document.createElement("a");
        link.className = "link-card";
        link.href = `leitura.html?id=${leitura.id}`;
        link.textContent = leitura.livroTitulo;
        titulo.appendChild(link);
    }
    info.appendChild(titulo);

    const autor = document.createElement("p");
    autor.className = "leitura-autor";
    autor.textContent = leitura.livroAutor;
    info.appendChild(autor);

    if (opcoes.mostrarGrupo) {
        const grupo = document.createElement("a");
        grupo.className = "leitura-grupo";
        grupo.href = `grupo.html?id=${leitura.grupoId}`;
        grupo.textContent = leitura.grupoNome;
        info.appendChild(grupo);
    }

    const datas = document.createElement("p");
    datas.className = "card-meta";
    datas.textContent = `${formatarData(leitura.dataInicio)} a ${formatarData(leitura.dataFim)}`;
    info.appendChild(datas);

    if (!opcoes.semDiscussao && leitura.totalTopicos) {
        const topicos = document.createElement("p");
        topicos.className = "card-meta";
        topicos.textContent = `${textoDias(leitura.totalTopicos, "tópico", "tópicos")} na discussão`;
        info.appendChild(topicos);
    }

    if (leitura.status === "EmAndamento") {
        const barra = document.createElement("div");
        barra.className = "progresso";
        const preenchido = document.createElement("div");
        preenchido.className = "progresso-preenchido";
        preenchido.style.width = `${leitura.progresso}%`;
        barra.appendChild(preenchido);
        info.appendChild(barra);

        const restam = document.createElement("p");
        restam.className = "text-small";
        restam.textContent = leitura.diasRestantes === 0
            ? "Último dia!"
            : `Faltam ${textoDias(leitura.diasRestantes, "dia", "dias")}`;
        info.appendChild(restam);
    } else if (leitura.status === "Proxima") {
        const comeca = document.createElement("p");
        comeca.className = "text-small";
        comeca.textContent = `Começa em ${textoDias(leitura.diasParaComecar, "dia", "dias")}`;
        info.appendChild(comeca);
    } else {
        info.appendChild(criarBadge("Encerrada"));
    }

    // Botões extras (ex.: "Cancelar leitura" para o admin)
    const botoes = opcoes.acoes ? opcoes.acoes(leitura) : [];
    if (botoes.length) {
        const rodape = document.createElement("div");
        rodape.className = "card-actions mt-1";
        botoes.forEach(el => rodape.appendChild(el));
        info.appendChild(rodape);
    }

    card.appendChild(info);
    return card;
}
