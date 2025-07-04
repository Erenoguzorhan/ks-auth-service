module.exports = {
  createSession: () => {
    const SessionManager = require("./ks-login-session");
    return new SessionManager();
  },
};
