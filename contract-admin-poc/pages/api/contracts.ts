import type { NextApiRequest, NextApiResponse } from "next";
import contracts from "../../data/contracts.seed.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ contracts });
}

