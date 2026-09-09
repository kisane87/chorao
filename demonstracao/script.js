document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // TELAS
    // =====================================================

    const telaLogin = document.getElementById("telaLogin");
    const telaCadastro = document.getElementById("telaCadastro");
    const telaRecuperacao = document.getElementById("telaRecuperacao");
    const telaAluno = document.getElementById("telaAluno");
const telaAvaliacoes = document.getElementById("telaAvaliacoes");
const telaCoordenacao = document.getElementById("telaCoordenacao");


    // =====================================================
    // LOGIN
    // =====================================================

    const formLogin = document.getElementById("formLogin");

    formLogin.addEventListener("submit", (event) => {

        event.preventDefault();

        const turma = document.getElementById("turmaLogin").value;
        const usuario = document.getElementById("usuario").value.trim();
        const senha = document.getElementById("senha").value.trim();

        const msgErro = document.getElementById("msgErroLogin");


        // Validação
        if (!turma || !usuario || !senha) {

            msgErro.textContent =
                "❌ Preencha todos os campos.";

            msgErro.classList.remove("escondido");

            return;
        }


        // =================================================
        // USUÁRIO DA COORDENAÇÃO
        // =================================================

        if (
            usuario.toLowerCase() === "coordenacao" &&
            senha === "123456"
        ) {

            localStorage.setItem("demoUsuario", usuario);
            localStorage.setItem("demoTurma", turma);
            localStorage.setItem("demoPerfil", "coordenacao");

            entrarCoordenacao();

            return;
        }


        // =================================================
        // USUÁRIO ALUNO
        // =================================================

        if (
            usuario.toLowerCase() === "aluno" &&
            senha === "123456"
        ) {

            localStorage.setItem("demoUsuario", usuario);
            localStorage.setItem("demoTurma", turma);
            localStorage.setItem("demoPerfil", "aluno");

            entrarAluno();

            return;
        }


        // =================================================
        // LOGIN INVÁLIDO
        // =================================================

        msgErro.textContent =
            "❌ Usuário ou senha incorretos. Use aluno / 123456 ou coordenacao / 123456.";

        msgErro.classList.remove("escondido");

    });


    // =====================================================
    // ENTRAR COMO ALUNO
    // =====================================================

    function entrarAluno() {

        esconderTodasAsTelas();

        telaAluno.classList.remove("escondido");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
    // =====================================================
// IR PARA AVALIAÇÃO DAS MATÉRIAS
// =====================================================

const btnProximaAvaliacao =
    document.getElementById("btnProximaAvaliacao");

if (btnProximaAvaliacao) {

    btnProximaAvaliacao.addEventListener("click", () => {

        telaAluno.classList.add("escondido");

        telaAvaliacoes.classList.remove("escondido");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


    // =====================================================
    // ENTRAR COMO COORDENAÇÃO
    // =====================================================

    function entrarCoordenacao() {

        esconderTodasAsTelas();

        telaCoordenacao.classList.remove("escondido");

        atualizarDashboard();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // =====================================================
    // ESCONDER TODAS AS TELAS
    // =====================================================

    function esconderTodasAsTelas() {

    telaLogin.classList.add("escondido");
    telaCadastro.classList.add("escondido");
    telaRecuperacao.classList.add("escondido");
    telaAluno.classList.add("escondido");
    telaAvaliacoes.classList.add("escondido");
    telaCoordenacao.classList.add("escondido");

}


    // =====================================================
    // HUMOR
    // =====================================================

    const botoesHumor =
        document.querySelectorAll(".btn-humor");

    let humorSelecionado = null;


    botoesHumor.forEach((botao) => {

        botao.addEventListener("click", () => {

            botoesHumor.forEach((b) => {
                b.classList.remove("selecionado");
            });


            document.body.classList.remove(
                "bg-produtivo",
                "bg-tranquilo",
                "bg-pouco",
                "bg-muito"
            );


            botao.classList.add("selecionado");

            humorSelecionado =
                botao.dataset.humor;


            document.body.classList.add(
                `bg-${humorSelecionado}`
            );

        });

    });
    // =====================================================
// AVALIAÇÃO DAS MATÉRIAS
// =====================================================

const listaMaterias =
    document.getElementById("listaMaterias");

const materias = [
    "Português",
    "Matemática",
    "História",
    "Geografia",
    "Biologia",
    "Física",
    "Química",
    "Inglês"
];

if (listaMaterias) {

    materias.forEach((materia, index) => {

        const card = document.createElement("div");

        card.className = "card-materia";

        card.innerHTML = `
    <div class="cabecalho-materia">
        <h3>${materia}</h3>
        <span>Como está sendo esta matéria?</span>
    </div>

    <div class="opcoes-materia">

        <button
            type="button"
            class="opcao-materia"
            data-materia="${index}"
            data-humor="produtivo"
        >
            Super Produtivo
        </button>

        <button
            type="button"
            class="opcao-materia"
            data-materia="${index}"
            data-humor="tranquilo"
        >
            Tranquilo
        </button>

        <button
            type="button"
            class="opcao-materia"
            data-materia="${index}"
            data-humor="pouco"
        >
            Parcialmente
        </button>

        <button
            type="button"
            class="opcao-materia"
            data-materia="${index}"
            data-humor="muito"
        >
            Sobrecarregado
        </button>

    </div>
`;
        listaMaterias.appendChild(card);
    });
}
// =====================================================
// SELECIONAR AVALIAÇÃO DA MATÉRIA
// =====================================================

const opcoesMaterias =
    document.querySelectorAll(".opcao-materia");

opcoesMaterias.forEach((opcao) => {

    opcao.addEventListener("click", () => {

        const materia =
            opcao.dataset.materia;

        // Remove a seleção somente das opções
        // desta matéria
        document
            .querySelectorAll(
                `.opcao-materia[data-materia="${materia}"]`
            )
            .forEach((botao) => {
                botao.classList.remove("selecionado");
            });

        // Seleciona a opção clicada
        opcao.classList.add("selecionado");

    });

});

// =========================================================
// ENVIAR REGISTRO SEMANAL
// =========================================================

const btnEnviarVotosMaterias =
    document.getElementById("btnEnviarVotosMaterias");

if (btnEnviarVotosMaterias) {
    btnEnviarVotosMaterias.addEventListener("click", () => {

        // Verifica se o aluno escolheu o clima geral
        if (!humorSelecionado) {
            alert("Selecione primeiro como está sendo sua semana.");
            return;
        }

        // Pega a turma do aluno
        const turma = localStorage.getItem("demoTurma") || "";

        // Pega o comentário
        const desabafo =
            document.getElementById("txtDesabafo")?.value.trim() || "";

        // Objeto que vai guardar as avaliações das matérias
        const avaliacoesMaterias = {};

        let todasRespondidas = true;

        // Verifica cada matéria
        materias.forEach((materia, index) => {

            const selecionada = document.querySelector(
                `.opcao-materia.selecionado[data-materia="${index}"]`
            );

            if (!selecionada) {
                todasRespondidas = false;
                return;
            }

            avaliacoesMaterias[materia] =
    selecionada.dataset.humor;
        });

        // Impede envio incompleto
        if (!todasRespondidas) {
            alert(
                "Avalie todas as matérias antes de enviar seu registro."
            );
            return;
        }

        // Cria o registro completo
        const novoRegistro = {
            turma: turma,
            humor: humorSelecionado,
            desabafo: desabafo,
            materias: avaliacoesMaterias,
            data: new Date().toISOString()
        };

        // Recupera registros anteriores
        const votosSalvos =
            JSON.parse(localStorage.getItem("demoVotos")) || [];

        // Adiciona o novo registro
        votosSalvos.push(novoRegistro);

        // Salva novamente
        localStorage.setItem(
            "demoVotos",
            JSON.stringify(votosSalvos)
        );

        // Atualiza o dashboard
        atualizarDashboard();

        // Mensagem de sucesso dentro do site
const msgSucesso =
    document.getElementById("msgSucesso");

if (msgSucesso) {
    msgSucesso.classList.remove("escondido");

    setTimeout(() => {
        msgSucesso.classList.add("escondido");
    }, 4000);
}
        // Limpa os dados da avaliação
        document
            .querySelectorAll(".opcao-materia.selecionado")
            .forEach((botao) => {
                botao.classList.remove("selecionado");
            });

        // Limpa o comentário
        const txtDesabafo =
            document.getElementById("txtDesabafo");

        if (txtDesabafo) {
            txtDesabafo.value = "";
        }

        // Volta para a tela inicial do aluno
        esconderTodasAsTelas();
telaLogin.classList.remove("escondido");

window.scrollTo({
    top: 0,
    behavior: "smooth"
});
    });
}
    const turmaCoordenacao =
        document.getElementById(
            "turmaCoordenacao"
        );


    if (turmaCoordenacao) {

        turmaCoordenacao.addEventListener(
            "change",
            atualizarDashboard
        );

    }
    function atualizarDashboard() {

        const votos =
            JSON.parse(
                localStorage.getItem("demoVotos") || "[]"
            );


        const turmaSelecionada =
            turmaCoordenacao
                ? turmaCoordenacao.value
                : "";


        let votosFiltrados = votos;


        if (turmaSelecionada) {

            votosFiltrados =
                votos.filter(
                    voto =>
                        voto.turma === turmaSelecionada
                );

        }


        // =================================================
        // INDICADORES
        // =================================================

        const total =
            votosFiltrados.length;


        const criticos =
            votosFiltrados.filter(
                voto =>
                    voto.humor === "muito"
            ).length;


        const indTotalVotos =
            document.getElementById(
                "indTotalVotos"
            );


        const indAlertaCritico =
            document.getElementById(
                "indAlertaCritico"
            );


        if (indTotalVotos) {
            indTotalVotos.textContent =
                total;
        }


        if (indAlertaCritico) {
            indAlertaCritico.textContent =
                criticos;
        }


        // =================================================
        // CONTAGEM DOS HUMORES
        // =================================================

        const produtivo =
            votosFiltrados.filter(
                voto =>
                    voto.humor === "produtivo"
            ).length;


        const tranquilo =
            votosFiltrados.filter(
                voto =>
                    voto.humor === "tranquilo"
            ).length;


        const pouco =
            votosFiltrados.filter(
                voto =>
                    voto.humor === "pouco"
            ).length;


        const muito =
            votosFiltrados.filter(
                voto =>
                    voto.humor === "muito"
            ).length;


        atualizarBarra(
            "barraProdutivo",
            "valProdutivo",
            produtivo,
            total
        );


        atualizarBarra(
            "barraTranquilo",
            "valTranquilo",
            tranquilo,
            total
        );


        atualizarBarra(
            "barraPouco",
            "valPouco",
            pouco,
            total
        );


        atualizarBarra(
            "barraMuito",
            "valMuito",
            muito,
            total
        );


        // =================================================
        // NOME DA TURMA
        // =================================================

        const nomeTurma =
            document.getElementById(
                "nomeTurmaSelecionada"
            );


        if (nomeTurma) {

            nomeTurma.textContent =
                turmaSelecionada
                    ? `— ${turmaSelecionada}`
                    : "";

        }


        // =================================================
        // DESABAFOS
        // =================================================

        atualizarDesabafos(
    votosFiltrados
);

atualizarMaterias(
    votosFiltrados
);

}

    // =====================================================
    // ATUALIZAR BARRA
    // =====================================================

    function atualizarBarra(
        barraId,
        valorId,
        quantidade,
        total
    ) {

        const barra =
            document.getElementById(
                barraId
            );

        const valor =
            document.getElementById(
                valorId
            );


        if (!barra || !valor) {
            return;
        }


        let porcentagem = 0;


        if (total > 0) {

            porcentagem =
                (quantidade / total) * 100;

        }


        barra.style.height =
            `${porcentagem}%`;


        valor.textContent =
            quantidade;

    }


    // =====================================================
    // DESABAFOS
    // =====================================================

    function atualizarDesabafos(votos) {

        const feed =
            document.getElementById(
                "feedDesabafos"
            );


        if (!feed) {
            return;
        }


        const comentarios =
            votos.filter(
                voto =>
                    voto.desabafo &&
                    voto.desabafo.trim() !== ""
            );


        if (comentarios.length === 0) {

            feed.innerHTML = `
                <p class="sem-dados">
                    Nenhum comentário ou desabafo
                    registrado até o momento.
                </p>
            `;

            return;
        }


        feed.innerHTML = "";


        comentarios
            .slice()
            .reverse()
            .forEach((voto) => {

                const item =
                    document.createElement("div");

                item.className =
                    "item-desabafo";


                item.textContent =
                    `💬 ${voto.desabafo}`;


                feed.appendChild(item);

            });

    }
    // =====================================================
// CLIMA POR MATÉRIA
// =====================================================

function atualizarMaterias(votos) {

    const grid =
        document.getElementById("gridMateriasDashboard");

    if (!grid) {
        return;
    }

    const materias = [
        "Português",
        "Matemática",
        "História",
        "Geografia",
        "Biologia",
        "Física",
        "Química",
        "Inglês"
    ];

    if (votos.length === 0) {

        grid.innerHTML = `
            <div class="sem-dados-materia">
                Nenhum registro disponível
                para esta turma.
            </div>
        `;

        return;
    }

    grid.innerHTML = "";

    materias.forEach((materia) => {

        const contagem = {
            produtivo: 0,
            tranquilo: 0,
            pouco: 0,
            muito: 0
        };

        votos.forEach((voto) => {

            if (
                voto.materias &&
                voto.materias[materia]
            ) {

                const avaliacao =
                    voto.materias[materia];

                if (
                    contagem.hasOwnProperty(avaliacao)
                ) {
                    contagem[avaliacao]++;
                }
            }
        });

        const total =
            contagem.produtivo +
            contagem.tranquilo +
            contagem.pouco +
            contagem.muito;

        const porcentagem = (valor) => {

            if (total === 0) {
                return 0;
            }

            return (valor / total) * 100;
        };

        const card =
            document.createElement("div");

        card.className =
            "card-materia-dashboard";

        card.innerHTML = `
            <div class="nome-materia-dashboard">

                <h4>${materia}</h4>

                <span class="total-materia-dashboard">
                    ${total} resposta${total !== 1 ? "s" : ""}
                </span>

            </div>

            <div class="linha-avaliacao-materia">

                <span class="icone-avaliacao">🟢</span>

                <span class="nome-avaliacao">
                    Super Produtivo
                </span>

                <div class="barra-materia-fundo">
                    <div
                        class="barra-materia produtivo"
                        style="width: ${porcentagem(contagem.produtivo)}%"
                    ></div>
                </div>

                <span class="valor-avaliacao">
                    ${contagem.produtivo}
                </span>

            </div>

            <div class="linha-avaliacao-materia">

                <span class="icone-avaliacao">🔵</span>

                <span class="nome-avaliacao">
                    Tranquilo
                </span>

                <div class="barra-materia-fundo">
                    <div
                        class="barra-materia tranquilo"
                        style="width: ${porcentagem(contagem.tranquilo)}%"
                    ></div>
                </div>

                <span class="valor-avaliacao">
                    ${contagem.tranquilo}
                </span>

            </div>

            <div class="linha-avaliacao-materia">

                <span class="icone-avaliacao">🟡</span>

                <span class="nome-avaliacao">
                    Parcialmente
                </span>

                <div class="barra-materia-fundo">
                    <div
                        class="barra-materia pouco"
                        style="width: ${porcentagem(contagem.pouco)}%"
                    ></div>
                </div>

                <span class="valor-avaliacao">
                    ${contagem.pouco}
                </span>

            </div>

            <div class="linha-avaliacao-materia">

                <span class="icone-avaliacao">🔴</span>

                <span class="nome-avaliacao">
                    Sobrecarregado
                </span>

                <div class="barra-materia-fundo">
                    <div
                        class="barra-materia muito"
                        style="width: ${porcentagem(contagem.muito)}%"
                    ></div>
                </div>

                <span class="valor-avaliacao">
                    ${contagem.muito}
                </span>

            </div>
        `;

        grid.appendChild(card);

    });
}


    // =====================================================
    // LIMPAR VOTOS
    // =====================================================

    const btnLimparDados =
        document.getElementById(
            "btnLimparDados"
        );


    if (btnLimparDados) {

        btnLimparDados.addEventListener(
            "click",
            () => {

                const confirmar =
                    confirm(
                        "Tem certeza que deseja limpar todos os votos da demonstração?"
                    );


                if (!confirmar) {
                    return;
                }


                localStorage.removeItem(
                    "demoVotos"
                );


                atualizarDashboard();


                alert(
                    "Todos os votos da demonstração foram apagados."
                );

            }
        );

    }


    // =====================================================
    // SAIR
    // =====================================================

    const botoesSair =
    document.querySelectorAll(
        ".btn-sair:not(#btnLimparDados)"
    );

    botoesSair.forEach((botao) => {

        botao.addEventListener(
            "click",
            () => {

                localStorage.removeItem(
                    "demoUsuario"
                );

                localStorage.removeItem(
                    "demoTurma"
                );

                localStorage.removeItem(
                    "demoPerfil"
                );


                esconderTodasAsTelas();

                telaLogin.classList.remove(
                    "escondido"
                );

            }
        );

    });


    // =====================================================
    // INICIALIZAÇÃO
    // =====================================================

  esconderTodasAsTelas();
telaLogin.classList.remove("escondido");

atualizarDashboard();
    

});
