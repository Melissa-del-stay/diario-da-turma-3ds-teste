import {
    doc,
    runTransaction,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getFirebase } from "./firebase.js";

const chaveMoedasLocal = "diario3ds_moedas";
const chaveFigurinhasLocal = "diario3ds_figurinhas";
const chaveMigracaoLocal = "diario3ds_progresso_migrado";
const versaoProgresso = 1;
const tempoLimiteMs = 12000;

const idsFigurinhas = new Set([
    "comum1", "comum2", "comum3", "comum4", "comum5",
    "comum6", "comum7", "comum8", "comum9",
    "rara1", "rara2", "rara3",
    "super rara1", "super rara2", "super rara3"
]);

function erroProgresso(codigo, mensagem) {
    const error = new Error(mensagem);
    error.code = codigo;
    return error;
}

function comTempoLimite(promise) {
    let temporizador;

    return Promise.race([
        promise,
        new Promise(function (_, reject) {
            temporizador = window.setTimeout(function () {
                reject(erroProgresso(
                    "firestore/timeout",
                    "O Firestore não respondeu a tempo."
                ));
            }, tempoLimiteMs);
        })
    ]).finally(function () {
        window.clearTimeout(temporizador);
    });
}

function lerProgressoLocal() {
    const saldoSalvo = localStorage.getItem(chaveMoedasLocal);
    const saldo = Number(saldoSalvo || 0);
    const saldoSeguro = Number.isSafeInteger(saldo) && saldo >= 0 ? saldo : 0;
    const dadosFigurinhas = localStorage.getItem(chaveFigurinhasLocal);
    let figurinhas = [];

    if (saldoSalvo && saldoSeguro !== saldo) {
        console.warn("O saldo local inválido foi ignorado durante a migração.");
    }

    if (dadosFigurinhas) {
        try {
            const dados = JSON.parse(dadosFigurinhas);
            if (Array.isArray(dados)) {
                figurinhas = [...new Set(
                    dados.filter(id => idsFigurinhas.has(id))
                )];
            }
        } catch (error) {
            console.warn("O progresso local de figurinhas não pôde ser lido.", error);
        }
    }

    return { moedas: saldoSeguro, figurinhas };
}

function lerProgressoFirestore(dados) {
    if (
        !Number.isSafeInteger(dados.coins) ||
        dados.coins < 0 ||
        !Array.isArray(dados.stickers) ||
        dados.stickers.length > idsFigurinhas.size ||
        new Set(dados.stickers).size !== dados.stickers.length ||
        dados.stickers.some(id => !idsFigurinhas.has(id))
    ) {
        throw erroProgresso(
            "progress/invalid-data",
            "Os dados de moedas ou figurinhas da conta estão inválidos."
        );
    }

    return {
        moedas: dados.coins,
        figurinhas: [...new Set(dados.stickers)]
    };
}

async function obterContexto() {
    const { auth, db } = getFirebase();
    await auth.authStateReady();

    if (!auth.currentUser) {
        throw erroProgresso(
            "progress/not-authenticated",
            "Entre com sua conta para salvar moedas e figurinhas."
        );
    }

    return {
        db,
        user: auth.currentUser,
        referencia: doc(db, "users", auth.currentUser.uid)
    };
}

async function prepararProgresso() {
    const contexto = await obterContexto();
    const localJaMigrado = Boolean(localStorage.getItem(chaveMigracaoLocal));
    const progressoLocal = localJaMigrado
        ? { moedas: 0, figurinhas: [] }
        : lerProgressoLocal();

    const progresso = await comTempoLimite(runTransaction(
        contexto.db,
        async function (transacao) {
            const snapshot = await transacao.get(contexto.referencia);
            const dados = snapshot.exists() ? snapshot.data() : {};

            if (dados.progressVersion === versaoProgresso) {
                return lerProgressoFirestore(dados);
            }

            if (dados.progressVersion !== undefined && dados.progressVersion !== 0) {
                throw erroProgresso(
                    "progress/unsupported-version",
                    "A versão dos dados de progresso não é compatível."
                );
            }

            transacao.set(contexto.referencia, {
                ...(!snapshot.exists() && {
                    uid: contexto.user.uid,
                    name: contexto.user.displayName ||
                        contexto.user.email.split("@")[0] ||
                        "Usuário",
                    email: contexto.user.email,
                    createdAt: serverTimestamp()
                }),
                coins: progressoLocal.moedas,
                stickers: progressoLocal.figurinhas,
                progressVersion: versaoProgresso
            }, { merge: true });

            return {
                moedas: progressoLocal.moedas,
                figurinhas: progressoLocal.figurinhas
            };
        }
    ));

    localStorage.setItem(chaveMigracaoLocal, contexto.user.uid);
    localStorage.removeItem(chaveMoedasLocal);
    localStorage.removeItem(chaveFigurinhasLocal);

    return { ...contexto, progresso };
}

export async function carregarProgresso() {
    const { progresso } = await prepararProgresso();
    return progresso;
}

export async function ganharMoedas(quantidade) {
    if (!Number.isSafeInteger(quantidade) || quantidade <= 0) {
        throw new RangeError("A quantidade de moedas precisa ser um inteiro positivo.");
    }

    return alterarMoedas(quantidade);
}

export async function alterarMoedas(variacao) {
    if (!Number.isSafeInteger(variacao) || variacao === 0) {
        throw new RangeError("A alteração de moedas precisa ser um inteiro diferente de zero.");
    }

    const { db, referencia } = await prepararProgresso();

    return comTempoLimite(runTransaction(db, async function (transacao) {
        const snapshot = await transacao.get(referencia);
        if (!snapshot.exists()) {
            throw erroProgresso(
                "progress/missing",
                "O progresso da conta não foi encontrado."
            );
        }

        const atual = lerProgressoFirestore(snapshot.data());
        const moedas = Math.max(0, atual.moedas + variacao);
        if (!Number.isSafeInteger(moedas)) {
            throw new RangeError("O saldo resultante ultrapassa o limite permitido.");
        }

        if (moedas !== atual.moedas) {
            transacao.update(referencia, { coins: moedas });
        }

        return moedas;
    }));
}

export async function comprarPacoteNaNuvem(preco, idsSorteados) {
    if (!Number.isSafeInteger(preco) || preco <= 0) {
        throw new RangeError("O preço do pacote é inválido.");
    }

    if (
        !Array.isArray(idsSorteados) ||
        idsSorteados.length !== 3 ||
        new Set(idsSorteados).size !== 3 ||
        idsSorteados.some(id => !idsFigurinhas.has(id))
    ) {
        throw new RangeError("O pacote contém figurinhas inválidas.");
    }

    const { db, referencia } = await prepararProgresso();

    return comTempoLimite(runTransaction(db, async function (transacao) {
        const snapshot = await transacao.get(referencia);
        if (!snapshot.exists()) {
            throw erroProgresso(
                "progress/missing",
                "O progresso da conta não foi encontrado."
            );
        }

        const atual = lerProgressoFirestore(snapshot.data());
        if (atual.moedas < preco) {
            throw erroProgresso(
                "progress/insufficient-coins",
                "Você não tem moedas suficientes para comprar este pacote."
            );
        }

        const possuidas = new Set(atual.figurinhas);
        const novas = idsSorteados.filter(id => !possuidas.has(id));
        const figurinhas = [...possuidas, ...novas];
        const moedas = atual.moedas - preco;

        transacao.update(referencia, {
            coins: moedas,
            stickers: figurinhas
        });

        return { moedas, figurinhas, novas };
    }));
}

export function mensagemErroProgresso(error) {
    const mensagens = {
        "progress/not-authenticated":
            "Entre na sua conta para acessar seu progresso.",
        "progress/invalid-data":
            "Os dados de moedas ou figurinhas da conta estão inválidos.",
        "progress/unsupported-version":
            "O formato do progresso desta conta não é compatível.",
        "progress/insufficient-coins":
            "Você não tem moedas suficientes para esse pacote.",
        "firestore/timeout":
            "O Firestore não respondeu. Confirme se o banco está ativado e tente novamente; confira seu saldo antes de repetir uma operação.",
        "firestore/permission-denied":
            "O Firestore recusou a operação. Confira se as regras atualizadas foram publicadas.",
        "permission-denied":
            "O Firestore recusou a operação. Confira se as regras atualizadas foram publicadas.",
        "firestore/unavailable":
            "O Firestore está indisponível. Verifique a conexão e tente novamente.",
        unavailable:
            "O Firestore está indisponível. Verifique a conexão e tente novamente."
    };

    return mensagens[error.code] ||
        "Não foi possível carregar ou salvar seu progresso. Tente novamente.";
}
