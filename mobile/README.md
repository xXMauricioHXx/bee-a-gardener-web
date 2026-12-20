# Bee a Gardener: app Android (Capacitor)

PROTOTYPE - NOT FOR PRODUCTION. O app Android em volta de `prototypes/bee-a-gardener`: o jogo vai dentro
do app (abre sem internet), o login com Google é nativo e os anúncios premiados vêm do AdMob.

- `build-www.mjs` copia o jogo para `www/` (sem evidence, tools e notas). `www/` não vai para o git.
- `capacitor.config.json`: ID `com.beeagardener.game`, login nativo do Google.
- `android/`: o projeto Android (Android Studio). Tela cheia na horizontal, AdMob no manifest.

## Primeira vez

1. Instale o **Android Studio** (ele traz o SDK do Android e o Java 21).
2. No **Firebase** (projeto bee-a-gardner) > Configurações do projeto > Seus apps > **Adicionar app Android**:
   pacote `com.beeagardener.game`. Coloque a impressão digital **SHA-1** (sem ela o login com Google falha):
   no Android Studio, Gradle > app > Tasks > android > `signingReport`, ou
   `keytool -list -v -keystore %USERPROFILE%\.android\debug.keystore -alias androiddebugkey -storepass android`.
   Baixe o `google-services.json` e coloque em `mobile/android/app/` (fica fora do git).
3. No Firebase > Authentication > Sign-in method, o Google já está ligado (é o mesmo do site).

## Rodar no celular

```
node prototypes/bee-a-gardener/tools/firebase-config.mjs   # gera firebase-config.js (já existe se o localhost funciona)
cd mobile
npm run sync      # copia o jogo para o app
npm run open      # abre no Android Studio: Run (celular com depuração USB, ou emulador)
```

Toda mudança no jogo precisa de `npm run sync` de novo.

## Anúncios

O app já usa os IDs reais do AdMob (conta pub-2380188202259082):
- app: `ca-app-pub-2380188202259082~6940795246`, em `android/app/src/main/res/values/strings.xml` (`admob_app_id`);
- bloco premiado "Recompensa": `ca-app-pub-2380188202259082/8127406912`, em `prototypes/bee-a-gardener/index.html` (`const ADS`).

Enquanto `testing: true` (em `const ADS`), o AdMob manda anúncios de teste nesse bloco real: seguro tocar durante o desenvolvimento.
Nunca toque nos seus próprios anúncios reais: o AdMob pode suspender a conta.

1. No build de publicação, ponha `testing: false` em `const ADS`, rode `npm run sync` e gere o .aab. Depois, volte a `true` para continuar testando.
2. `app-ads.txt` fica na raiz do site (`prototypes/bee-a-gardener/app-ads.txt`, servido em bee-a-gardner.web.app/app-ads.txt); o site do desenvolvedor na ficha da Play Store precisa ser https://bee-a-gardner.web.app.
3. O AdMob revisa o app só depois de publicado e vinculado à loja (AdMob > Apps > Vincular à loja); até lá, poucos anúncios reais.
4. Na mensagem de privacidade (AdMob > Privacidade e mensagens), crie a mensagem do GDPR: o jogo já mostra quando o Google pede.
5. Publique um `app-ads.txt` no site do desenvolvedor informado na Play Store.

No localhost, `?ads=fake` mostra um anúncio falso de 3 s para testar os botões. Na web não há anúncios.

## Publicar na Play Store

1. Conta de desenvolvedor no Play Console (US$ 25 uma vez). Conta pessoal nova: teste fechado com 12 testadores por 14 dias antes da produção.
2. Android Studio > Build > Generate Signed App Bundle: crie a **chave de upload** (`.jks`). Guarde a chave e a senha num lugar seguro: sem elas não dá para atualizar o app. Ela fica fora do git.
3. Depois de subir o primeiro `.aab`, copie o SHA-1 da **assinatura de apps do Google Play** (Play Console > Integridade do app) e adicione no app Android do Firebase, senão o login falha no app baixado da loja.
4. A cada versão nova, aumente `versionCode` (e `versionName`) em `android/app/build.gradle`.
5. Play Console pede: política de privacidade (URL), segurança dos dados (login Google, save na nuvem, ID de publicidade), classificação etária, declaração de anúncios, ícone 512 px, imagem de destaque 1024×500 e capturas de tela.
