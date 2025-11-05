import type { NextApiRequest, NextApiResponse } from "next";
import items from "@/data/ca_items.seed.json";
import contracts from "@/data/contracts.seed.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { contractId } = req.query;

  if (req.method === "GET") {
    // Get contract details
    const contract = contracts.find((c: any) => c.contract_id === contractId);
    if (!contract) {
      return res.status(404).json({ error: "Contract not found" });
    }

    // Get items for this contract
    const contractItems = items.filter((item: any) => item.source?.contract_id === contractId);

    // Optional filtering via query params
    const { category, owner, compliance, openActions } = req.query;
    let result = contractItems as any[];

    if (category) result = result.filter(r => r.category === category);
    if (compliance) result = result.filter(r => (r.compliance_tracking || "").toLowerCase() === String(compliance).toLowerCase());
    if (openActions) result = result.filter(r => String(r.open_actions) === String(openActions));
    if (owner) {
      const key = String(owner).toLowerCase();
      result = result.filter(r =>
        [
          ...(r.qisg_owners || []),
          ...(r.xcel_owners || []),
          ...(r.raci_responsible || []),
          ...(r.raci_accountable || []),
          ...(r.raci_consult || []),
          ...(r.raci_inform || [])
        ].some((n: string) => n.toLowerCase().includes(key))
      );
    }

    res.status(200).json({
      contract,
      items: result,
      totalItems: contractItems.length,
      filteredItems: result.length
    });
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: "Method not allowed" });
  }
}

