import type { NextApiRequest, NextApiResponse } from "next";
import { cannedAnswer } from "../../lib/fakeRag";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { query } = req.body || {};
  const result = cannedAnswer(query || "");
  res.status(200).json(result);
}

