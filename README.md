# EcoBichos

APK Android independente do arcade original (Bicharada). O jogo dentro do aplicativo é o mesmo: nove animais desenhados no canvas, lixo reciclável, disparo automático, superataques, ondas, chefões, loja, recordes e som sintetizado. Nada é baixado em tempo de execução.

O nome na gaveta do Android é EcoBichos. A tela do jogo continua Bicharada.

## O que ficou de fora de propósito

Servidor, login, banco e o site do construtor não entram no APK. O progresso fica no aparelho (`localStorage`). Sem internet o jogo abre do pacote local.

## Código-fonte

Já no repositório:
- Shell Capacitor + Vite + React (index, main, styles, config)
- `src/game/audio.ts` e `src/game/data.ts` (roster completo, lixo, upgrades, save)
- Workflow de APK

Arquivos grandes do motor original (`draw.ts`, `engine.ts`, `GameView.tsx` completo) e o `package-lock.json` estão no zip de fonte fornecido na conversa. Baixe o zip e copie para `src/game/` para ter o código 100% completo no clone.

## APK

Cada push na branch `main` dispara o workflow **Gerar APK EcoBichos**. O arquivo instalável sai como artefato `EcoBichos-APK` (`app-debug.apk`).

Um APK já gerado e testado (4,1 MB, jogo original embutido) está disponível na conversa.
