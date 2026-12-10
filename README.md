# EcoBichos

APK Android independente do arcade original (Bicharada). O jogo dentro do aplicativo é o mesmo: nove animais desenhados no canvas, lixo reciclável, disparo automático, superataques, ondas, chefões, loja, recordes e som sintetizado. Nada é baixado em tempo de execução.

O nome na gaveta do Android é EcoBichos. A tela do jogo continua Bicharada.

## O que ficou de fora de propósito

Servidor, login, banco e o site do construtor não entram no APK. O progresso fica no aparelho (`localStorage`). Sem internet o jogo abre do pacote local.

## APK

Cada push na branch `main` dispara o workflow **Gerar APK EcoBichos**. O arquivo instalável sai como artefato `EcoBichos-APK` (`app-debug.apk`).
