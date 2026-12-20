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

## Build de publicação (.aab)

- A chave de upload é `android/upload-keystore.jks` (alias `upload`) e as senhas ficam em `android/keystore.properties`. Os dois ficam **fora do Git**: guarde uma cópia dos dois num lugar seguro (pendrive, Google Drive). Sem eles não dá para enviar atualizações; se perder, dá para pedir ao Google a troca da chave de upload na Play Console (Play App Signing).
- Impressões da chave de upload: SHA-1 `F6:93:2B:AD:D5:E5:F8:CA:77:4D:07:F8:BF:00:83:88:CB:EB:00:4A`.
- `npm run release` (com `JAVA_HOME` no JBR do Android Studio) copia o jogo com **anúncios reais** (`testing: false` só na cópia), sincroniza e gera `android/app/build/outputs/bundle/release/app-release.aab`, já assinado.
- Depois do release, rode `npm run sync` antes de testar no emulador: ele volta os anúncios de teste. Nunca toque nos anúncios reais.
- A cada nova versão enviada, aumente `versionCode` (e `versionName`) em `android/app/build.gradle`.
- Chave de assinatura do app (Play App Signing, gerada pelo Google; é a que assina o app baixado da loja): SHA-1 `39:DF:86:C6:29:1A:2E:B1:C5:AC:C0:1F:EE:14:0C:1D:AA:B2:D4:D4`, SHA-256 `1A:A9:9D:01:C3:DE:20:0C:B5:1F:83:95:B4:A3:76:2C:CD:E6:1A:B6:5E:49:93:AE:16:50:08:B9:0D:79:3A:BC`; as duas vão no Firebase, senão o login falha com "not registered to use OAuth2.0". Para conferir a chave de um app instalado: `adb shell pm path com.beeagardener.game`, `adb pull` do base.apk e `apksigner verify --print-certs`. (`C0:EE…`/`61:5B…` também estão no Firebase, mas não são a chave do app da loja.)
- Login Google no app da loja: adicione no Firebase (Configurações do projeto > Apps > Android) a SHA-1 da **chave de assinatura do app** que a Play Console mostra em Integridade do app > Assinatura de apps. A SHA-1 de upload acima serve para testar um build de release instalado direto.
