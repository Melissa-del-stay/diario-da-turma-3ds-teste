import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { firebaseConfig, firebaseConfigurado } from "./firebase-config.js";

let app;

export function getFirebase() {
    if (!firebaseConfigurado) {
        throw new Error(
            "Configure as credenciais do Firebase no arquivo firebase-config.js."
        );
    }

    if (!app) {
        app = initializeApp(firebaseConfig);
    }

    return {
        auth: getAuth(app),
        db: getFirestore(app)
    };
}
