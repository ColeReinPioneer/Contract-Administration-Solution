import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Mock: pretend we parsed and created 12 items, 3 flagged
  res.status(200).json({
    contractId: "contract-001",
    totalItems: 12,
    flaggedItems: 3,
    message: "Upload processed (mock). View dashboard to review extracted obligations."
  });
}

