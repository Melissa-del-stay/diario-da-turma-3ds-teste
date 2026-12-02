import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {
    doc,
    serverTimestamp,
    setDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getFirebase } from "./firebase.js";

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formCadastro");
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const senha = document.getElementById("senha");
    const confirmarSenha = document.getElementById("confirmarSenha");
    const botao = formulario.querySelector('button[type="submit"]');
    const mensagem = document.getElementById("mensagemStatus");
    let redirecionando = false;

    function validarSenhas() {
        const senhasDiferentes =
            confirmarSenha.value !== "" &&
            senha.value !== confirmarSenha.value;

        confirmarSenha.setCustomValidity(
            senhasDiferentes ? "As senhas não são iguais." : ""
        );
    }

    function mensagemDoErro(error) {
        if (error.message && error.message.includes("Configure as credenciais")) {
            return error.message;
        }

        const mensagens = {
            "auth/email-already-in-use": "Este e-mail já possui uma conta.",
            "auth/invalid-email": "Digite um e-mail válido.",
            "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
            "auth/operation-not-allowed":
                "O cadastro por e-mail ainda não está ativado no Firebase.",
            "auth/network-request-failed":
                "Não foi possível conectar. Verifique sua internet e tente novamente.",
            "firestore/timeout":
                "A conta foi criada, mas o Firestore não confirmou o salvamento do perfil. " +
                "Ative o Firestore no Firebase e tente entrar com essa conta; não faça outro cadastro.",
            "firestore/permission-denied":
                "A conta foi criada, mas o perfil não foi salvo. Confira se o Firestore está ativado e publique as regras do projeto."
        };

        return mensagens[error.code] ||
            "Não foi possível concluir o cadastro. Tente novamente.";
    }

    function salvarPerfil(db, uid, perfil) {
        let temporizador;

        return Promise.race([
            setDoc(doc(db, "users", uid), perfil),
            new Promise(function (_, reject) {
                temporizador = window.setTimeout(function () {
                    const error = new Error("O Firestore não respondeu a tempo.");
                    error.code = "firestore/timeout";
                    reject(error);
                }, 12000);
            })
        ]).finally(function () {
            window.clearTimeout(temporizador);
        });
    }

    senha.addEventListener("input", validarSenhas);
    confirmarSenha.addEventListener("input", validarSenhas);

    formulario.addEventListener("submit", async function (event) {
        event.preventDefault();
        mensagem.className = "";
        mensagem.textContent = "";
        validarSenhas();

        if (senha.value !== confirmarSenha.value) {
            mensagem.textContent =
                "As senhas não coincidem. Confira e tente novamente.";
            mensagem.classList.add("erro");
            confirmarSenha.focus();
            return;
        }

        botao.disabled = true;
        botao.textContent = "Criando conta...";

        try {
            const { auth, db } = getFirebase();
            const credencial = await createUserWithEmailAndPassword(
                auth,
                email.value.trim(),
                senha.value
            );

            try {
                await salvarPerfil(db, credencial.user.uid, {
                    uid: credencial.user.uid,
                    name: nome.value.trim(),
                    email: credencial.user.email,
                    createdAt: serverTimestamp()
                });
            } catch (error) {
                console.error("A conta foi criada, mas o perfil não foi salvo.", error);
                mensagem.textContent = mensagemDoErro(error);
                mensagem.classList.add("erro");
                return;
            }

            formulario.reset();
            mensagem.textContent =
                "Cadastro concluído! Abrindo o diário...";
            mensagem.classList.add("sucesso");
            redirecionando = true;
            botao.textContent = "Abrindo o diário...";

            window.setTimeout(function () {
                window.location.href = "./Diario.html";
            }, 1800);
        } catch (error) {
            console.error("Falha ao criar a conta no Firebase.", error);
            mensagem.textContent = mensagemDoErro(error);
            mensagem.classList.add("erro");
        } finally {
            if (!redirecionando) {
                botao.disabled = false;
                botao.textContent = "Criar minha conta ✦";
            } else {
                botao.disabled = true;
            }
        }
    });
});
