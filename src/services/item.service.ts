import { isValidObjectId } from "mongoose";
import { Item } from "../models/item.model.js";
import { AppError } from "../utils/AppError.js";

export function listItems(userId: string) {
  return Item.find({ userId }).sort({ createdAt: 1 });
}

export async function createItem(
  userId: string,
  input: { title?: string; category?: string; description?: string },
) {
  if (!input.title?.trim()) throw new AppError(400, "Title is required");
  return Item.create({
    userId,
    title: input.title,
    category: input.category ?? "general",
    description: input.description ?? "",
  });
}

export async function deleteItem(userId: string, id: string) {
  if (!isValidObjectId(id)) throw new AppError(404, "Item not found");
  const deleted = await Item.findOneAndDelete({ _id: id, userId });
  if (!deleted) throw new AppError(404, "Item not found");
}
