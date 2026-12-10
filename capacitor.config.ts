import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.ecobichos.game",
  appName: "EcoBichos",
  webDir: "www",
  backgroundColor: "#1d4e89",
  android: {
    allowMixedContent: false,
  },
};

export default config;
