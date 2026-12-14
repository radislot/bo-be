import type { Request, Response } from "express";
import * as authService from "../services/auth.service.js";
import type { AuthRequest } from "../middleware/auth.js";

export async function register(req: Request, res: Response) {
  res.status(201).json(await authService.register(req.body ?? {}));
}

export async function login(req: Request, res: Response) {
  res.json(await authService.login(req.body ?? {}));
}

export async function me(req: AuthRequest, res: Response) {
  res.json({ user: await authService.getProfile(req.userId!) });
}
