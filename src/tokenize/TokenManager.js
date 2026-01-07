const jwt = require('jsonwebtoken');

class TokenManager {
  constructor() {
    this._accessTokenKey = process.env.ACCESS_TOKEN_KEY;
    this._refreshTokenKey = process.env.REFRESH_TOKEN_KEY;
    this._accessTokenAge = process.env.ACCESS_TOKEN_AGE;

    if (!this._accessTokenKey || !this._refreshTokenKey) {
      throw new Error('ACCESS_TOKEN_KEY dan REFRESH_TOKEN_KEY harus di-set');
    }
  }

  generateAccessToken(payload) {
    return jwt.sign(payload, this._accessTokenKey, {
      expiresIn: Number(this._accessTokenAge),
    });
  }

  generateRefreshToken(payload) {
    return jwt.sign(payload, this._refreshTokenKey);
  }

  verifyRefreshToken(refreshToken) {
    try {
      const artifacts = jwt.verify(refreshToken, this._refreshTokenKey);
      return artifacts;
    } catch (error) {
      throw new Error('Refresh token tidak valid');
    }
  }

  verifyAccessToken(accessToken) {
    try {
      const artifacts = jwt.verify(accessToken, this._accessTokenKey);
      return artifacts;
    } catch (error) {
      throw new Error('Access token tidak valid');
    }
  }
}

module.exports = TokenManager;

