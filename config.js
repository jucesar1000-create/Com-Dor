// Configuração do app Com Dor (Firebase do projeto com-dor). Esses dados não são senha: quem protege os dados são as regras do Firestore.
window.COMDOR_CONFIG = {
  firebase: {
    apiKey: "AIzaSyD3RNQhVVBNxegELFMt8zgJUTgBVWFXZ-w",
    authDomain: "com-dor.firebaseapp.com",
    projectId: "com-dor",
    storageBucket: "com-dor.firebasestorage.app",
    messagingSenderId: "451318833809",
    appId: "1:451318833809:web:970199953cc5020ee9d530"
  },
  // Dono do app: único que pode marcar outros administradores (o mesmo e-mail das regras do Firestore)
  owner: "jucesar1000@gmail.com",
  admins: ["jucesar1000@gmail.com"],
  // Esporte Verde, Castelânea – Petrópolis (usado na previsão do tempo)
  local: { lat: -22.51, lon: -43.19 }
};
