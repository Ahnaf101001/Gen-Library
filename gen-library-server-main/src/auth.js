const { createRemoteJWKSet, jwtVerify } = require('jose');

const GOOGLE_KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

// Firebase ID tokens are signed with Google's public keys, so verifying them
// needs only the project id. No service-account secret is involved.
function createTokenVerifier(projectId) {
  const keys = createRemoteJWKSet(new URL(GOOGLE_KEYS));
  return async token => {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ['RS256'],
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
      requiredClaims: ['sub', 'exp'],
    });
    return payload;
  };
}

module.exports = { createTokenVerifier };
