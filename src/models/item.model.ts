import { Schema, model, type InferSchemaType } from "mongoose";

const itemSchema = new Schema(
  {
    userId: { type: String, required: true, index: true }, // references MySQL users.id
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "general" },
    description: { type: String, default: "" },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret: Record<string, unknown>) => {
        delete ret._id;
        return ret;
      },
    },
  },
);

export type ItemDoc = InferSchemaType<typeof itemSchema>;
export const Item = model("Item", itemSchema);
