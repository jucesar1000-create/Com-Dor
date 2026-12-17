# Com Dor · Tira-time

App da pelada do **Com Dor** (quinta, 21h, Esporte Verde – Castelânea, Petrópolis):

- sorteio de dois times de 6 na linha (3-2-1), equilibrados por estrelas, posição e idade, por setor e no total;
- mesma quantidade de jogadores de 1★ e de 3★ em cada time;
- evita repetir os times da quinta anterior;
- convidados, súmula de gols e assistências (fecha sexta às 23h59) e ranking por mês e por ano;
- previsão do tempo para as 21h de quinta;
- login com conta Google, só para e-mails liberados pelo administrador;
- funciona no celular e pode ser instalado na tela inicial.

## Como colocar no ar (uma vez só, ~15 minutos)

### 1. Firebase (banco de dados e login)
1. Entre em <https://console.firebase.google.com> com sua conta Google e clique em **Adicionar projeto** (ex.: `com-dor-pelada`). O Google Analytics pode ficar desligado.
2. **Authentication** › **Começar** › **Método de login** › ative **Google**.
3. **Authentication** › **Configurações** › **Domínios autorizados** › adicione `projetosequiper.github.io`.
4. **Firestore Database** › **Criar banco de dados** › escolha a região `southamerica-east1 (São Paulo)` › modo de produção.
5. **Firestore Database** › **Regras**: apague o que estiver lá, cole o conteúdo do arquivo [`firestore.rules`](firestore.rules), troque `seu_email@gmail.com` pelo seu e-mail Google (em minúsculas) e clique em **Publicar**.
6. **Configurações do projeto** (engrenagem) › **Seus apps** › ícone **</>** (Web) › registre o app › copie o bloco `firebaseConfig`.

### 2. Configurar o app
Edite o arquivo [`config.js`](config.js) aqui no GitHub (ícone de lápis):
- cole os valores do `firebaseConfig` no lugar dos `COLE_AQUI`;
- em `admins`, coloque o mesmo e-mail Google do passo 5.

### 3. GitHub Pages
**Settings** › **Pages** › em *Build and deployment* escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** › **Save**.
Em 1 ou 2 minutos o app fica em: <https://projetosequiper.github.io/com-dor-pelada/>

### 4. Primeiro acesso
1. Abra o link, entre com Google (o e-mail administrador).
2. Na aba **Jogadores**, em **Acesso da turma**, use **Importar dados do app antigo** com o arquivo `com-dor-dados.json`.
3. Libere o e-mail Google de cada jogador. Marque **adm** para quem também pode corrigir súmula fechada e liberar acessos.

## Instalar no celular
- **Android (Chrome):** abra o link › menu ⋮ › **Instalar app** (ou *Adicionar à tela inicial*).
- **iPhone (Safari):** abra o link › botão Compartilhar › **Adicionar à Tela de Início**.

## Custos
O plano gratuito do Firebase (Spark) e o GitHub Pages cobrem com folga uma pelada semanal. A previsão do tempo vem da Open-Meteo, também gratuita.
