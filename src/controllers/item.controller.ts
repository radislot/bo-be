import type { Response } from "express";
import * as itemService from "../services/item.service.js";
import type { AuthRequest } from "../middleware/auth.js";

export async function list(req: AuthRequest, res: Response) {
  res.json({ items: await itemService.listItems(req.userId!) });
}

export async function create(req: AuthRequest, res: Response) {
  res.status(201).json({ item: await itemService.createItem(req.userId!, req.body ?? {}) });
}

export async function remove(req: AuthRequest<{ id: string }>, res: Response) {
  await itemService.deleteItem(req.userId!, req.params.id);
  res.status(204).end();
}
