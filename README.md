# EcoBichos

Jogo arcade educativo de defesa da natureza.

## Android

O projeto gera um APK Android independente usando Capacitor e GitHub Actions. O jogo é empacotado localmente no APK e pode ser jogado sem internet. O APK de teste é publicado como artefato da execução **Gerar APK EcoBichos**.


Build Android: workflow sem etapa `setup-android`; usa o SDK pré-instalado no runner e instala platform-tools, Android 35 e build-tools 35 via sdkmanager.
