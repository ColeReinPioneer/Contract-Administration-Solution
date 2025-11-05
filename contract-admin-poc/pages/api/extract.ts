import type { NextApiRequest, NextApiResponse } from "next";
import items from "../../data/ca_items.seed.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Mock: just return the seed items as "extraction result"
  res.status(200).json({ items, warnings: ["3 items need owner confirmation"] });
}

