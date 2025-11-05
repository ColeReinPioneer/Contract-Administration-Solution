import type { NextApiRequest, NextApiResponse } from "next";
import items from "../../data/ca_items.seed.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Optional filtering via query params (category, owner, compliance, openActions)
  const { category, owner, compliance, openActions } = req.query;
  let result = items as any[];

  if (category) result = result.filter(r => r.category === category);
  if (compliance) result = result.filter(r => (r.compliance_tracking || "").toLowerCase() === String(compliance).toLowerCase());
  if (openActions) result = result.filter(r => String(r.open_actions) === String(openActions));
  if (owner) {
    const key = String(owner).toLowerCase();
    result = result.filter(r =>
      [ ...(r.qisg_owners||[]), ...(r.xcel_owners||[]), ...(r.raci_responsible||[]), ...(r.raci_accountable||[]), ...(r.raci_consult||[]), ...(r.raci_inform||[]) ]
        .some((n:string) => n.toLowerCase().includes(key))
    );
  }

  res.status(200).json({ items: result });
}

