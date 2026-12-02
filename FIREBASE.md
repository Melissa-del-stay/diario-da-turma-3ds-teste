# Configuração do Firebase

O cadastro usa Firebase Authentication para e-mail e senha. O Firestore guarda
o perfil (`uid`, nome, e-mail e data de criação) e o progresso individual
(`coins`, `stickers` e `progressVersion`); a senha nunca é gravada no banco.

## Preparar o projeto

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/).
2. Adicione um aplicativo Web e copie os valores de configuração.
3. Cole esses valores em `firebase-config.js`, substituindo os textos
   `COLOQUE_AQUI`.
4. Em **Authentication > Sign-in method**, ative **E-mail/senha**.
5. Em **Firestore Database**, crie o banco e publique todo o conteúdo atualizado
   de `firestore.rules`.
6. Abra o site por um servidor local ou hospedagem HTTPS; não use `file://`.
   Em desenvolvimento, pode usar a extensão Live Server do VS Code.
7. Se hospedar em outro domínio, adicione o domínio em
   **Authentication > Settings > Authorized domains**.

## Se o Firestore não estiver ativado

Se o console informar que a API Cloud Firestore não está ativada, abra
**Firestore Database** no Firebase Console, crie o banco e aguarde alguns
minutos para a ativação propagar. Depois publique as regras acima e tente
novamente. Uma conta cuja criação já foi confirmada no Authentication não deve
ser cadastrada de novo; entre com o mesmo e-mail e senha.

As credenciais web do Firebase identificam o projeto e podem ficar no front-end.
O acesso aos dados deve ser controlado pelas regras do Firestore, nunca por uma
chave secreta colocada no JavaScript.

## Escopo atual

Cadastro, login, moedas dos jogos, compras da loja e coleção de figurinhas usam
Firebase. No primeiro acesso ao progresso, moedas e figurinhas antigas deste
navegador são importadas uma única vez para a primeira conta que abrir Jogos,
Loja ou Álbum. Depois que o Firestore confirmar a gravação, os valores locais
antigos são removidos.

Após cadastro bem-sucedido e salvamento do perfil no Firestore, a página mostra
uma confirmação por alguns instantes e redireciona para `Diario.html`.

As moedas são pontos de jogo, não saldo financeiro. Como o projeto é estático e
as recompensas são calculadas no navegador, estas regras protegem os dados de
outras contas, mas não comprovam que um jogo foi concluído; proteção completa
contra trapaças exige validar as recompensas em um backend confiável, como Cloud
Functions.

As páginas e mídias estáticas ainda podem ser abertas diretamente por URL; o
login não é uma barreira de segurança para esse conteúdo.
