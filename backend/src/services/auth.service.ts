import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import prisma from '../config/database';
import { config } from '../config/env';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  getRefreshTokenExpiry,
} from '../utils/jwt';

interface RegisterInput {
  email: string;
  password: string;
  name: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export async function registerUser(input: RegisterInput) {
  const { email, password, name } = input;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error('EMAIL_TAKEN');

  const hashedPassword = await bcrypt.hash(password, config.bcrypt.saltRounds);

  const user = await prisma.user.create({
    data: { email, password: hashedPassword, name },
    select: { id: true, email: true, name: true, createdAt: true },
  });

  const tokens = await generateAndStoreTokens(user.id, user.email);
  return { user, tokens };
}

export async function loginUser(input: LoginInput) {
  const { email, password } = input;

  const user = await prisma.user.findUnique({ where: { email } });

  const dummyHash = '$2a$12$dummy.hash.to.prevent.timing.attacks.padded';
  const isValid = user
    ? await bcrypt.compare(password, user.password)
    : await bcrypt.compare(password, dummyHash);

  if (!user || !isValid) throw new Error('INVALID_CREDENTIALS');

  const tokens = await generateAndStoreTokens(user.id, user.email);
  return {
    user: { id: user.id, email: user.email, name: user.name },
    tokens,
  };
}

export async function refreshAccessToken(refreshToken: string) {
  verifyRefreshToken(refreshToken);

  const storedToken = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: true },
  });

  if (!storedToken || storedToken.expiresAt < new Date()) {
    if (storedToken) {
      await prisma.refreshToken.delete({ where: { id: storedToken.id } });
    }
    throw new Error('INVALID_REFRESH_TOKEN');
  }

  const accessToken = signAccessToken({
    userId: storedToken.user.id,
    email: storedToken.user.email,
  });

  return {
    accessToken,
    user: {
      id: storedToken.user.id,
      email: storedToken.user.email,
      name: storedToken.user.name,
    },
  };
}

export async function logoutUser(refreshToken: string): Promise<void> {
  await prisma.refreshToken
    .delete({ where: { token: refreshToken } })
    .catch(() => {});
}

export async function logoutAllDevices(userId: string): Promise<void> {
  await prisma.refreshToken.deleteMany({ where: { userId } });
}

async function generateAndStoreTokens(
  userId: string,
  email: string
): Promise<TokenPair> {
  const tokenId = uuidv4();

  const accessToken = signAccessToken({ userId, email });
  const refreshToken = signRefreshToken({ userId, tokenId });

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId,
      expiresAt: getRefreshTokenExpiry(),
    },
  });

  return { accessToken, refreshToken };
}