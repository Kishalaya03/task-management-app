import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { AccessTokenPayload, RefreshTokenPayload } from '../types';

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, config.jwt.accessSecret, {
    expiresIn: config.jwt.accessExpiry as jwt.SignOptions['expiresIn'],
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, config.jwt.accessSecret) as AccessTokenPayload;
}

export function signRefreshToken(payload: RefreshTokenPayload): string {
  return jwt.sign(payload, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiry as jwt.SignOptions['expiresIn'],
  });
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  return jwt.verify(token, config.jwt.refreshSecret) as RefreshTokenPayload;
}

export function getRefreshTokenExpiry(): Date {
  const expiry = config.jwt.refreshExpiry;
  const unit = expiry.slice(-1);
  const amount = parseInt(expiry.slice(0, -1), 10);

  const date = new Date();
  if (unit === 'd') date.setDate(date.getDate() + amount);
  else if (unit === 'h') date.setHours(date.getHours() + amount);
  else if (unit === 'm') date.setMinutes(date.getMinutes() + amount);

  return date;
}