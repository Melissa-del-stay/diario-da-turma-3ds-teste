export const firebaseConfig = {
    apiKey: "AIzaSyD2BeStL7Mmv6BQMb0IvvrmMe2Ew0uE4oo",
    authDomain: "diario-da-truma-3d-cladirene.firebaseapp.com",
    projectId: "diario-da-truma-3d-cladirene",
    storageBucket: "diario-da-truma-3d-cladirene.firebasestorage.app",
    messagingSenderId: "595294071945",
    appId: "1:595294071945:web:f85a9c9c2e516a2c4cea58"
};

const camposObrigatorios = [
    "apiKey",
    "authDomain",
    "projectId",
    "appId"
];

export const firebaseConfigurado = camposObrigatorios.every(campo =>
    firebaseConfig[campo] &&
    !firebaseConfig[campo].startsWith("COLOQUE_AQUI")
);
