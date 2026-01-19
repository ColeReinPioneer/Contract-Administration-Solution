const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Ensure the invoices directory exists
const invoicesDir = path.join(__dirname, '..', 'public', 'samples', 'invoices');
if (!fs.existsSync(invoicesDir)) {
  fs.mkdirSync(invoicesDir, { recursive: true });
}

// Function to generate a simple invoice PDF
function generateInvoicePDF(invoiceNumber, invoiceData) {
  const doc = new PDFDocument({ margin: 50 });
  const filename = path.join(invoicesDir, `invoice-${invoiceNumber.padStart(3, '0')}.pdf`);
  const stream = fs.createWriteStream(filename);
  doc.pipe(stream);

  // Header
  doc.fontSize(20).text('INVOICE', { align: 'right' });
  doc.moveDown();
  doc.fontSize(12);
  doc.text(`Invoice Number: ${invoiceData.invoice_number}`, { align: 'right' });
  doc.text(`Date: ${invoiceData.invoice_date}`, { align: 'right' });
  doc.text(`Due Date: ${invoiceData.due_date}`, { align: 'right' });
  doc.moveDown();

  // Company Info
  doc.fontSize(14).text('QISG', { continued: false });
  doc.fontSize(10).text('Contractor', { continued: false });
  doc.moveDown();
  doc.text('Bill To:', { continued: false });
  doc.moveDown();
  doc.text('Xcel Energy', { continued: false });
  doc.text('Client', { continued: false });
  doc.moveDown(2);

  // Contract Info
  doc.fontSize(12).text(`Contract: ${invoiceData.contract_number}`, { continued: false });
  doc.moveDown();

  // Line Items Header
  doc.moveDown();
  doc.fontSize(10);
  doc.text('Description', 50, doc.y, { width: 250, continued: false });
  doc.text('Quantity', 300, doc.y, { width: 80, align: 'right', continued: false });
  doc.text('Unit Price', 380, doc.y, { width: 100, align: 'right', continued: false });
  doc.text('Amount', 480, doc.y, { width: 100, align: 'right', continued: false });
  doc.moveDown();
  doc.moveTo(50, doc.y).lineTo(580, doc.y).stroke();
  doc.moveDown(5);

  // Line Items
  invoiceData.line_items.forEach((item) => {
    doc.fontSize(10);
    doc.text(item.description, 50, doc.y, { width: 250, continued: false });
    doc.text(item.quantity.toString(), 300, doc.y, { width: 80, align: 'right', continued: false });
    doc.text(`$${item.unit_price.toLocaleString()}`, 380, doc.y, { width: 100, align: 'right', continued: false });
    doc.text(`$${item.amount.toLocaleString()}`, 480, doc.y, { width: 100, align: 'right', continued: false });
    doc.moveDown(5);
  });

  doc.moveDown();
  doc.moveTo(50, doc.y).lineTo(580, doc.y).stroke();
  doc.moveDown();

  // Total
  doc.fontSize(12).text('Total:', 380, doc.y, { width: 100, align: 'right', continued: false });
  doc.fontSize(14).text(`$${invoiceData.amount.toLocaleString()}`, 480, doc.y, { width: 100, align: 'right', continued: false });
  doc.moveDown(3);
  doc.moveTo(380, doc.y).lineTo(580, doc.y).stroke();

  // Payment Terms
  doc.moveDown(3);
  doc.fontSize(10).text('Payment Terms: Net 30 days', { continued: false });
  doc.text(`Status: ${invoiceData.status}`, { continued: false });

  // Footer
  doc.fontSize(8).text('Thank you for your business!', { align: 'center' });

  doc.end();
}

// Invoice data for invoices 011-040
const invoicesData = [
  { invoice_number: 'INV-2024-011', invoice_date: '2024-08-15', due_date: '2024-09-15', contract_number: 'XEL-2024-001', amount: 132000, status: 'Flagged', line_items: [
    { description: 'Labor - Maintenance', quantity: 480, unit_price: 180, amount: 86400 },
    { description: 'Materials - Replacement Parts', quantity: 1, unit_price: 38000, amount: 38000 },
    { description: 'Emergency Services', quantity: 1, unit_price: 7600, amount: 7600 }
  ]},
  { invoice_number: 'INV-2024-012', invoice_date: '2024-08-20', due_date: '2024-09-20', contract_number: 'XEL-2024-002', amount: 95500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 420, unit_price: 140, amount: 58800 },
    { description: 'Materials - Additional Components', quantity: 1, unit_price: 28000, amount: 28000 },
    { description: 'Documentation', quantity: 1, unit_price: 8700, amount: 8700 }
  ]},
  { invoice_number: 'INV-2024-013', invoice_date: '2024-08-25', due_date: '2024-09-25', contract_number: 'XEL-2024-001', amount: 178500, status: 'Flagged', line_items: [
    { description: 'Labor - System Upgrade', quantity: 750, unit_price: 170, amount: 127500 },
    { description: 'Materials - Upgrade Components', quantity: 1, unit_price: 42000, amount: 42000 },
    { description: 'Training', quantity: 1, unit_price: 9000, amount: 9000 }
  ]},
  { invoice_number: 'INV-2024-014', invoice_date: '2024-09-01', due_date: '2024-10-01', contract_number: 'XEL-2024-002', amount: 108500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 500, unit_price: 145, amount: 72500 },
    { description: 'Materials - Final Installations', quantity: 1, unit_price: 30000, amount: 30000 },
    { description: 'Final Inspection', quantity: 1, unit_price: 6000, amount: 6000 }
  ]},
  { invoice_number: 'INV-2024-015', invoice_date: '2024-09-05', due_date: '2024-10-05', contract_number: 'XEL-2024-001', amount: 141000, status: 'Flagged', line_items: [
    { description: 'Labor - Ongoing Work', quantity: 600, unit_price: 155, amount: 93000 },
    { description: 'Materials - Ongoing Supplies', quantity: 1, unit_price: 40000, amount: 40000 },
    { description: 'Support Services', quantity: 1, unit_price: 8000, amount: 8000 }
  ]},
  { invoice_number: 'INV-2024-016', invoice_date: '2024-09-10', due_date: '2024-10-10', contract_number: 'XEL-2024-002', amount: 87500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 400, unit_price: 140, amount: 56000 },
    { description: 'Materials - Pathway Components', quantity: 1, unit_price: 25000, amount: 25000 },
    { description: 'Site Services', quantity: 1, unit_price: 6500, amount: 6500 }
  ]},
  { invoice_number: 'INV-2024-017', invoice_date: '2024-09-15', due_date: '2024-10-15', contract_number: 'XEL-2024-001', amount: 159500, status: 'Flagged', line_items: [
    { description: 'Labor - Expansion Work', quantity: 700, unit_price: 165, amount: 115500 },
    { description: 'Materials - Expansion Components', quantity: 1, unit_price: 38000, amount: 38000 },
    { description: 'Engineering', quantity: 1, unit_price: 6000, amount: 6000 }
  ]},
  { invoice_number: 'INV-2024-018', invoice_date: '2024-09-20', due_date: '2024-10-20', contract_number: 'XEL-2024-002', amount: 112500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 500, unit_price: 145, amount: 72500 },
    { description: 'Materials - Pathway Equipment', quantity: 1, unit_price: 32000, amount: 32000 },
    { description: 'Testing', quantity: 1, unit_price: 8000, amount: 8000 }
  ]},
  { invoice_number: 'INV-2024-019', invoice_date: '2024-09-25', due_date: '2024-10-25', contract_number: 'XEL-2024-001', amount: 138000, status: 'Flagged', line_items: [
    { description: 'Labor - System Maintenance', quantity: 580, unit_price: 160, amount: 92800 },
    { description: 'Materials - Maintenance Parts', quantity: 1, unit_price: 36000, amount: 36000 },
    { description: 'Maintenance Services', quantity: 1, unit_price: 9200, amount: 9200 }
  ]},
  { invoice_number: 'INV-2024-020', invoice_date: '2024-10-01', due_date: '2024-11-01', contract_number: 'XEL-2024-002', amount: 96500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 450, unit_price: 140, amount: 63000 },
    { description: 'Materials - Pathway Materials', quantity: 1, unit_price: 27000, amount: 27000 },
    { description: 'Project Services', quantity: 1, unit_price: 6500, amount: 6500 }
  ]},
  { invoice_number: 'INV-2024-021', invoice_date: '2024-10-05', due_date: '2024-11-05', contract_number: 'XEL-2024-001', amount: 167500, status: 'Flagged', line_items: [
    { description: 'Labor - Major Installation', quantity: 750, unit_price: 170, amount: 127500 },
    { description: 'Materials - Major Components', quantity: 1, unit_price: 35000, amount: 35000 },
    { description: 'Installation Services', quantity: 1, unit_price: 5000, amount: 5000 }
  ]},
  { invoice_number: 'INV-2024-022', invoice_date: '2024-10-10', due_date: '2024-11-10', contract_number: 'XEL-2024-002', amount: 104500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 480, unit_price: 145, amount: 69600 },
    { description: 'Materials - Pathway Supplies', quantity: 1, unit_price: 28000, amount: 28000 },
    { description: 'Support Services', quantity: 1, unit_price: 6900, amount: 6900 }
  ]},
  { invoice_number: 'INV-2024-023', invoice_date: '2024-10-15', due_date: '2024-11-15', contract_number: 'XEL-2024-001', amount: 152000, status: 'Flagged', line_items: [
    { description: 'Labor - System Work', quantity: 680, unit_price: 165, amount: 112200 },
    { description: 'Materials - System Components', quantity: 1, unit_price: 33000, amount: 33000 },
    { description: 'System Services', quantity: 1, unit_price: 6800, amount: 6800 }
  ]},
  { invoice_number: 'INV-2024-024', invoice_date: '2024-10-20', due_date: '2024-11-20', contract_number: 'XEL-2024-002', amount: 91500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 420, unit_price: 140, amount: 58800 },
    { description: 'Materials - Pathway Items', quantity: 1, unit_price: 26000, amount: 26000 },
    { description: 'Project Management', quantity: 1, unit_price: 6700, amount: 6700 }
  ]},
  { invoice_number: 'INV-2024-025', invoice_date: '2024-10-25', due_date: '2024-11-25', contract_number: 'XEL-2024-001', amount: 144500, status: 'Flagged', line_items: [
    { description: 'Labor - Ongoing Work', quantity: 620, unit_price: 160, amount: 99200 },
    { description: 'Materials - Ongoing Supplies', quantity: 1, unit_price: 37000, amount: 37000 },
    { description: 'Ongoing Services', quantity: 1, unit_price: 8300, amount: 8300 }
  ]},
  { invoice_number: 'INV-2024-026', invoice_date: '2024-11-01', due_date: '2024-12-01', contract_number: 'XEL-2024-002', amount: 99800, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 460, unit_price: 145, amount: 66700 },
    { description: 'Materials - Pathway Components', quantity: 1, unit_price: 26000, amount: 26000 },
    { description: 'Additional Services', quantity: 1, unit_price: 7100, amount: 7100 }
  ]},
  { invoice_number: 'INV-2024-027', invoice_date: '2024-11-05', due_date: '2024-12-05', contract_number: 'XEL-2024-001', amount: 161000, status: 'Flagged', line_items: [
    { description: 'Labor - Major Project Work', quantity: 720, unit_price: 170, amount: 122400 },
    { description: 'Materials - Project Components', quantity: 1, unit_price: 32000, amount: 32000 },
    { description: 'Project Services', quantity: 1, unit_price: 6600, amount: 6600 }
  ]},
  { invoice_number: 'INV-2024-028', invoice_date: '2024-11-10', due_date: '2024-12-10', contract_number: 'XEL-2024-002', amount: 107500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 490, unit_price: 145, amount: 71050 },
    { description: 'Materials - Pathway Materials', quantity: 1, unit_price: 29000, amount: 29000 },
    { description: 'Project Support', quantity: 1, unit_price: 7450, amount: 7450 }
  ]},
  { invoice_number: 'INV-2024-029', invoice_date: '2024-11-15', due_date: '2024-12-15', contract_number: 'XEL-2024-001', amount: 139500, status: 'Flagged', line_items: [
    { description: 'Labor - System Work', quantity: 600, unit_price: 165, amount: 99000 },
    { description: 'Materials - System Supplies', quantity: 1, unit_price: 34000, amount: 34000 },
    { description: 'System Support', quantity: 1, unit_price: 6500, amount: 6500 }
  ]},
  { invoice_number: 'INV-2024-030', invoice_date: '2024-11-20', due_date: '2024-12-20', contract_number: 'XEL-2024-002', amount: 94200, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 440, unit_price: 140, amount: 61600 },
    { description: 'Materials - Pathway Equipment', quantity: 1, unit_price: 25000, amount: 25000 },
    { description: 'Final Services', quantity: 1, unit_price: 7600, amount: 7600 }
  ]},
  { invoice_number: 'INV-2024-031', invoice_date: '2024-11-25', due_date: '2024-12-25', contract_number: 'XEL-2024-001', amount: 155000, status: 'Flagged', line_items: [
    { description: 'Labor - Final Work', quantity: 700, unit_price: 170, amount: 119000 },
    { description: 'Materials - Final Components', quantity: 1, unit_price: 30000, amount: 30000 },
    { description: 'Final Services', quantity: 1, unit_price: 6000, amount: 6000 }
  ]},
  { invoice_number: 'INV-2024-032', invoice_date: '2024-12-01', due_date: '2025-01-01', contract_number: 'XEL-2024-002', amount: 101500, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 470, unit_price: 145, amount: 68150 },
    { description: 'Materials - Pathway Final', quantity: 1, unit_price: 27000, amount: 27000 },
    { description: 'Completion Services', quantity: 1, unit_price: 6350, amount: 6350 }
  ]},
  { invoice_number: 'INV-2024-033', invoice_date: '2024-12-05', due_date: '2025-01-05', contract_number: 'XEL-2024-001', amount: 148500, status: 'Flagged', line_items: [
    { description: 'Labor - Year End Work', quantity: 650, unit_price: 165, amount: 107250 },
    { description: 'Materials - Year End Supplies', quantity: 1, unit_price: 35000, amount: 35000 },
    { description: 'Year End Services', quantity: 1, unit_price: 6250, amount: 6250 }
  ]},
  { invoice_number: 'INV-2024-034', invoice_date: '2024-12-10', due_date: '2025-01-10', contract_number: 'XEL-2024-002', amount: 92400, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 430, unit_price: 140, amount: 60200 },
    { description: 'Materials - Pathway Supplies', quantity: 1, unit_price: 25000, amount: 25000 },
    { description: 'Project Completion', quantity: 1, unit_price: 7200, amount: 7200 }
  ]},
  { invoice_number: 'INV-2024-035', invoice_date: '2024-12-15', due_date: '2025-01-15', contract_number: 'XEL-2024-001', amount: 163500, status: 'Flagged', line_items: [
    { description: 'Labor - Final Installation', quantity: 730, unit_price: 170, amount: 124100 },
    { description: 'Materials - Final Installations', quantity: 1, unit_price: 33000, amount: 33000 },
    { description: 'Final Installation Services', quantity: 1, unit_price: 6400, amount: 6400 }
  ]},
  { invoice_number: 'INV-2024-036', invoice_date: '2024-12-20', due_date: '2025-01-20', contract_number: 'XEL-2024-002', amount: 97800, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 450, unit_price: 145, amount: 65250 },
    { description: 'Materials - Pathway Final', quantity: 1, unit_price: 25000, amount: 25000 },
    { description: 'Final Project Services', quantity: 1, unit_price: 7550, amount: 7550 }
  ]},
  { invoice_number: 'INV-2024-037', invoice_date: '2024-12-25', due_date: '2025-01-25', contract_number: 'XEL-2024-001', amount: 136500, status: 'Flagged', line_items: [
    { description: 'Labor - End of Year Work', quantity: 590, unit_price: 160, amount: 94400 },
    { description: 'Materials - End of Year Supplies', quantity: 1, unit_price: 34000, amount: 34000 },
    { description: 'End of Year Services', quantity: 1, unit_price: 8100, amount: 8100 }
  ]},
  { invoice_number: 'INV-2024-038', invoice_date: '2024-12-30', due_date: '2025-01-30', contract_number: 'XEL-2024-002', amount: 95200, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 440, unit_price: 140, amount: 61600 },
    { description: 'Materials - Pathway Materials', quantity: 1, unit_price: 26000, amount: 26000 },
    { description: 'Project Final Services', quantity: 1, unit_price: 7600, amount: 7600 }
  ]},
  { invoice_number: 'INV-2024-039', invoice_date: '2025-01-05', due_date: '2025-02-05', contract_number: 'XEL-2024-001', amount: 150000, status: 'Flagged', line_items: [
    { description: 'Labor - New Year Work', quantity: 680, unit_price: 165, amount: 112200 },
    { description: 'Materials - New Year Components', quantity: 1, unit_price: 31000, amount: 31000 },
    { description: 'New Year Services', quantity: 1, unit_price: 6800, amount: 6800 }
  ]},
  { invoice_number: 'INV-2024-040', invoice_date: '2025-01-10', due_date: '2025-02-10', contract_number: 'XEL-2024-002', amount: 96800, status: 'Pending', line_items: [
    { description: 'Labor - Pathway Project', quantity: 460, unit_price: 140, amount: 64400 },
    { description: 'Materials - Pathway Final Components', quantity: 1, unit_price: 25000, amount: 25000 },
    { description: 'Final Pathway Services', quantity: 1, unit_price: 7400, amount: 7400 }
  ]}
];

// Generate PDFs for invoices 011-040
console.log('Generating invoice PDFs...');
invoicesData.forEach((invoice, index) => {
  const invoiceNumber = String(11 + index).padStart(3, '0');
  generateInvoicePDF(invoiceNumber, invoice);
  console.log(`Generated invoice-${invoiceNumber}.pdf`);
});

console.log('All invoice PDFs generated successfully!');

