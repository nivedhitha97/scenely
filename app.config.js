/**
 * Extends app.json. The Firebase config files are gitignored, so cloud builds (EAS) get them from
 * secret file variables (GOOGLE_SERVICES_JSON, GOOGLE_SERVICE_INFO_PLIST), which hold a path on
 * the build machine. Local builds keep using the files in ./firebase.
 */
module.exports = ({ config }) => ({
  ...config,
  ios: {
    ...config.ios,
    googleServicesFile: process.env.GOOGLE_SERVICE_INFO_PLIST ?? config.ios.googleServicesFile,
  },
  android: {
    ...config.android,
    googleServicesFile: process.env.GOOGLE_SERVICES_JSON ?? config.android.googleServicesFile,
  },
});
