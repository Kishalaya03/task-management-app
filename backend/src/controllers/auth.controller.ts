import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { sendSuccess, sendCreated, sendError } from '../utils/response';
import { AuthRequest } from '../types';

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email, password, name } = req.body;
    const { user, tokens } = await authService.registerUser({
      email,
      password,
      name,
    });

    sendCreated(res, 'Registration successful', {
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error: unknown) {
    if (error instanceof Error && error.message === 'EMAIL_TAKEN') {
      sendError(res, 'Email is already registered', 409);
      return;
    }
    next(error);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email, password } = req.body;
    const { user, tokens } = await authService.loginUser({ email, password });

    sendSuccess(res, 'Login successful', {
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error: unknown) {
    if (error instanceof Error && error.message === 'INVALID_CREDENTIALS') {
      sendError(res, 'Invalid email or password', 401);
      return;
    }
    next(error);
  }
}

export async function refresh(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      sendError(res, 'Refresh token is required', 400);
      return;
    }

    const result = await authService.refreshAccessToken(refreshToken);
    sendSuccess(res, 'Token refreshed', result);
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      error.message === 'INVALID_REFRESH_TOKEN'
    ) {
      sendError(res, 'Invalid or expired refresh token', 401);
      return;
    }
    next(error);
  }
}

export async function logout(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      sendError(res, 'Refresh token is required', 400);
      return;
    }

    await authService.logoutUser(refreshToken);
    sendSuccess(res, 'Logged out successfully');
  } catch (error) {
    next(error);
  }
}

export async function logoutAll(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await authService.logoutAllDevices(req.user!.id);
    sendSuccess(res, 'Logged out from all devices');
  } catch (error) {
    next(error);
  }
}

export async function getMe(
  req: AuthRequest,
  res: Response
): Promise<void> {
  sendSuccess(res, 'User profile', req.user);
}