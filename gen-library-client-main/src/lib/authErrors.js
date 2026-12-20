const MESSAGES = {
  "auth/invalid-credential": "That email and password don't match. Try again.",
  "auth/wrong-password": "That email and password don't match. Try again.",
  "auth/user-not-found": "That email and password don't match. Try again.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/email-already-in-use": "An account with this email already exists. Log in instead.",
  "auth/weak-password": "Choose a stronger password with at least 6 characters.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "We couldn't reach the login service. Check your connection.",
  "auth/popup-blocked": "Your browser blocked the login window. Allow pop-ups for this site and try again.",
  "auth/account-exists-with-different-credential": "You already have an account with this email. Log in the way you did before.",
  "auth/unauthorized-domain": "Login isn't enabled for this web address yet. Add it under Authorized domains in Firebase.",
  "auth/operation-not-allowed": "This login method isn't enabled.",
  "auth/not-configured": "Login isn't set up on this site yet.",
};

// Returns null when no message is needed: the reader closed the login window, or
// the form itself already shows what to fix.
export function authErrorMessage(error) {
  if (["auth/popup-closed-by-user", "auth/cancelled-popup-request", "app/weak-password"].includes(error.code)) return null;
  return MESSAGES[error.code] || "Something went wrong while logging in. Please try again.";
}
