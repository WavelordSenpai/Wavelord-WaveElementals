// Wave Elements - Stack B Plain HTML
// Master rule: capacitor.config.js ONLY. No typescript in package.json = NEVER .ts
/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: "com.wavelord.waveelements",
  appName: "Wave Elements",
  webDir: "www",
  backgroundColor: "#070812",
  server: {
    androidScheme: "https"
  },
  android: {
    allowMixedContent: true
  }
};

module.exports = config;
