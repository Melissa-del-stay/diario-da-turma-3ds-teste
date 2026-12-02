
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirebase } from "./firebase.js";

document.addEventListener("DOMContentLoaded", function () {

    const capa = document.getElementById("capa");
    const cadeado = document.getElementById("cadeado");
    const formulario = document.getElementById("formulario");
    const mensagem = document.getElementById("mensagem");
    const botaoEntrar = formulario
        ? formulario.querySelector('button[type="submit"]')
        : null;

    let enviandoFormulario = false;

    /* ========================================
       ABRIR A CAPA
       NÃO ALTERAR ESTA ANIMAÇÃO
    ======================================== */

    function abrirCapa() {
        if (capa && !capa.classList.contains("aberta")) {
            capa.classList.add("aberta");
        }
    }

    if (cadeado) {
        cadeado.addEventListener("click", abrirCapa);

        cadeado.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                abrirCapa();
            }
        });
    }

    /* ========================================
       ENTRAR NO DIÁRIO
    ======================================== */

    if (formulario) {
        formulario.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (enviandoFormulario) return;

            enviandoFormulario = true;

            if (mensagem) {
                mensagem.textContent = "Verificando sua conta...";
            }

            if (botaoEntrar) {
                botaoEntrar.disabled = true;
                botaoEntrar.textContent = "Entrando...";
            }

            try {
                const { auth } = getFirebase();
                const email = formulario.elements.email.value.trim();
                const senha = formulario.elements.senha.value;

                await signInWithEmailAndPassword(auth, email, senha);

                if (mensagem) {
                    mensagem.textContent = "Acesso confirmado. Abrindo o diário...";
                }

                const pagina = document.getElementById("paginaEntrada")
                    || document.querySelector(".pagina");

                if (pagina) {
                    pagina.classList.add("virando");
                }

                setTimeout(function () {
                    window.location.href = "./Diario.html";
                }, 850);
            } catch (error) {
                console.error("Falha ao entrar com Firebase Authentication.", error);

                const mensagensErro = {
                    "auth/invalid-credential":
                        "E-mail ou senha incorretos.",
                    "auth/invalid-email":
                        "Digite um e-mail válido.",
                    "auth/user-disabled":
                        "Esta conta foi desativada.",
                    "auth/user-not-found":
                        "E-mail ou senha incorretos.",
                    "auth/wrong-password":
                        "E-mail ou senha incorretos.",
                    "auth/too-many-requests":
                        "Muitas tentativas. Aguarde um pouco e tente novamente.",
                    "auth/operation-not-allowed":
                        "O acesso por e-mail ainda não está ativado no Firebase.",
                    "auth/network-request-failed":
                        "Não foi possível conectar. Verifique sua internet e tente novamente."
                };

                if (mensagem) {
                    mensagem.textContent = error.message.includes(
                        "Configure as credenciais"
                    )
                        ? error.message
                        : mensagensErro[error.code] ||
                          "Não foi possível entrar. Confira seus dados e tente novamente.";
                }

                enviandoFormulario = false;

                if (botaoEntrar) {
                    botaoEntrar.disabled = false;
                    botaoEntrar.textContent = "Entrar no diário";
                }
            }

        });
    }

});
