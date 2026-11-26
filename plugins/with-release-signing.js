const fs = require('fs');
const path = require('path');
const { withAppBuildGradle } = require('expo/config-plugins');

const MARKER = '// Stable release signing (see plugins/with-release-signing.js)';
const CREDENTIALS_DIR = path.join(__dirname, '..', 'credentials');
const KEYSTORE_SOURCE = path.join(CREDENTIALS_DIR, 'pennywise-release.keystore');
const KEYSTORE_PROPERTIES = path.join(CREDENTIALS_DIR, 'keystore.properties');
const KEYSTORE_TARGET = 'release.keystore';

function readSigningCredentials() {
  if (!fs.existsSync(KEYSTORE_SOURCE) || !fs.existsSync(KEYSTORE_PROPERTIES)) {
    return null;
  }

  const props = {};
  for (const line of fs.readFileSync(KEYSTORE_PROPERTIES, 'utf8').split(/\r?\n/)) {
    const match = /^\s*([^#=]+?)\s*=\s*(.*)$/.exec(line);
    if (match) props[match[1]] = match[2].trim();
  }

  if (!props.storePassword || !props.keyAlias || !props.keyPassword) {
    return null;
  }

  return {
    storePassword: props.storePassword,
    keyAlias: props.keyAlias,
    keyPassword: props.keyPassword,
  };
}

/**
 * Signs release builds with a permanent keystore kept outside the generated
 * android/ directory.
 *
 * Android only keeps app data when an update carries the same signing
 * certificate, and `expo prebuild` regenerates android/ (including
 * android/app/debug.keystore) on every clean build. Signing releases with that
 * generated debug key means every rebuild produces a different certificate, the
 * update is rejected, and the user has to uninstall - which deletes the
 * AsyncStorage ledger. Keeping the key in credentials/ makes the signature
 * stable so updates install in place and the ledger survives.
 */
module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (config) => {
    const credentials = readSigningCredentials();
    if (!credentials) {
      console.warn(
        '[with-release-signing] credentials/pennywise-release.keystore or credentials/keystore.properties is missing. ' +
          'Release builds stay signed with the generated debug key, so updates will not install over an existing app ' +
          'and its data will be lost. Restore the keystore and run `npx expo prebuild --clean` again.'
      );
      return config;
    }

    fs.copyFileSync(
      KEYSTORE_SOURCE,
      path.join(config.modRequest.platformProjectRoot, 'app', KEYSTORE_TARGET)
    );

    let contents = config.modResults.contents;

    if (!contents.includes(MARKER)) {
      contents = contents.replace(
        /signingConfigs\s*\{/,
        `signingConfigs {
        release {
            storeFile file('${KEYSTORE_TARGET}')
            storePassword '${credentials.storePassword}'
            keyAlias '${credentials.keyAlias}'
            keyPassword '${credentials.keyPassword}'
        } ${MARKER}`
      );
    }

    contents = contents.replace(
      /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig signingConfigs\.debug/,
      '$1signingConfig signingConfigs.release'
    );

    config.modResults.contents = contents;
    return config;
  });
};
