import type { NextApiRequest, NextApiResponse } from "next";
import invoices from "@/data/invoices.seed.json";
import audits from "@/data/invoice_audits.seed.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    // Get all invoices (both flagged and compliant)
    const { showAll } = req.query;
    
    // Get all invoices with their audit results
    const allInvoices = showAll === "true" 
      ? invoices 
      : invoices.filter((inv: any) => inv.status === "Flagged" || inv.status === "Pending");
    
    const auditResults = allInvoices.map((invoice: any) => {
      const audit = audits.find((a: any) => a.invoice_id === invoice.invoice_id);
      return {
        invoice,
        audit: audit || null,
        hasDiscrepancies: audit !== undefined,
        isCompliant: invoice.status === "Pending" && !audit,
      };
    });
    
    // Separate records into two arrays: discrepancies and compliant
    const withDiscrepancies = auditResults.filter((a: any) => a.hasDiscrepancies);
    const compliant = auditResults.filter((a: any) => !a.hasDiscrepancies);
    
    // Interleave/stagger the records: alternate between discrepancies and compliant
    const staggered: any[] = [];
    const maxLength = Math.max(withDiscrepancies.length, compliant.length);
    
    for (let i = 0; i < maxLength; i++) {
      if (i < withDiscrepancies.length) {
        staggered.push(withDiscrepancies[i]);
      }
      if (i < compliant.length) {
        staggered.push(compliant[i]);
      }
    }
    
    // Update auditResults to use the staggered order
    auditResults.length = 0;
    auditResults.push(...staggered);
    
    const flaggedInvoices = invoices.filter((inv: any) => inv.status === "Flagged");
    const compliantInvoices = invoices.filter((inv: any) => inv.status === "Pending" && !audits.find((a: any) => a.invoice_id === inv.invoice_id));
    
    res.status(200).json({ 
      audits: auditResults,
      totalFlagged: flaggedInvoices.length,
      totalCompliant: compliantInvoices.length,
      totalAudited: audits.length
    });
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: "Method not allowed" });
  }
}

