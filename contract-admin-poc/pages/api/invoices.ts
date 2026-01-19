import type { NextApiRequest, NextApiResponse } from "next";
import invoices from "@/data/invoices.seed.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const { contractId, status } = req.query;
    
    let result = invoices as any[];
    
    if (contractId) {
      result = result.filter((inv) => inv.contract_id === contractId);
    }
    
    if (status) {
      result = result.filter((inv) => inv.status === status);
    }
    
    res.status(200).json({ invoices: result });
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: "Method not allowed" });
  }
}

