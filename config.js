// Configuração do app Com Dor.
// 1) Cole aqui o "firebaseConfig" do seu projeto Firebase (Configurações do projeto > Seus apps > App da Web).
// 2) Coloque em "admins" o seu e-mail Google (o mesmo que estiver no arquivo firestore.rules).
// Esses dados não são senha: o Firebase foi feito para que fiquem no site. Quem protege os dados são as regras do firestore.rules.
window.COMDOR_CONFIG = {
  firebase: {
    apiKey: "firebaseConfig",
    authDomain: "firebaseConfig.firebaseapp.com",
    projectId: "firebaseConfig",
    storageBucket: "firebaseConfig.appspot.com",
    messagingSenderId: "firebaseConfig",
    appId: "firebaseConfig"
  },
  admins: ["SEU_EMAIL@gmail.com"],
  // Esporte Verde, Castelânea – Petrópolis (usado na previsão do tempo)
  local: { lat: -22.51, lon: -43.19 }
};
