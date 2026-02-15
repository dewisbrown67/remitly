/**
 * Generates a printable transfer slip HTML (for Print / Save as PDF).
 */

export interface TransferSlipData {
  referenceNumber: string
  dateTime: string
  senderName: string
  senderAccountMasked: string
  receiverName: string
  receiverAccountMasked: string
  ifscOrSwift: string
  amount: string
  fromCurrency: string
  toCurrency: string
  typeOfTransaction: string
  durationOfDelivery: string
  fee: string
  feeDiscount: string
  total: string
}

const FOOTER_TEXT =
  "This is a computer-generated transfer receipt. Keep it for your records. For support or to track your transfer, visit our website or contact customer care."

export function generateTransferSlipHTML(data: TransferSlipData): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Transfer Receipt - ${data.referenceNumber}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 12px;
      line-height: 1.5;
      color: #1a1a1a;
      max-width: 640px;
      margin: 0 auto;
      padding: 24px 20px 32px;
      background: #fff;
    }
    @media print {
      body { padding: 16px; }
      .no-print { display: none !important; }
    }
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-bottom: 20px;
      border-bottom: 2px solid #1F3A8A;
      margin-bottom: 24px;
    }
    .logo-text { font-size: 20px; font-weight: 700; color: #1F3A8A; }
    .logo-sub { font-size: 20px; font-weight: 700; color: #10B981; margin-left: 2px; }
    .title {
      font-size: 18px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 20px;
      text-align: center;
    }
    .ref-box {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 12px 16px;
      margin-bottom: 24px;
    }
    .ref-label { font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    .ref-value { font-size: 16px; font-weight: 700; letter-spacing: 1px; margin-top: 4px; }
    section { margin-bottom: 20px; }
    .section-title {
      font-size: 11px;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      padding-bottom: 4px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid #e2e8f0;
    }
    .row:last-child { border-bottom: none; }
    .row-label { color: #64748b; }
    .row-value { font-weight: 500; }
    .two-cols {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .total-row {
      margin-top: 12px;
      padding-top: 12px;
      border-top: 2px solid #1F3A8A;
      font-weight: 700;
      font-size: 14px;
    }
    .footer {
      margin-top: 28px;
      padding-top: 16px;
      border-top: 1px solid #e2e8f0;
      font-size: 10px;
      color: #64748b;
      text-align: center;
      line-height: 1.5;
    }
    .print-btn {
      position: fixed;
      top: 16px;
      right: 16px;
      padding: 10px 20px;
      background: #1F3A8A;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      font-size: 14px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
    .print-btn:hover { background: #172554; }
  </style>
</head>
<body>
  <button class="print-btn no-print" onclick="window.print()">Print / Save as PDF</button>

  <div class="header">
    <span class="logo-text">Remitly</span><span class="logo-sub">Money</span>
  </div>

  <h1 class="title">Transfer Successful</h1>

  <div class="ref-box">
    <div class="ref-label">Reference number</div>
    <div class="ref-value">${escapeHtml(data.referenceNumber)}</div>
  </div>

  <div class="two-cols">
    <section>
      <div class="section-title">Sender details</div>
      <div class="row"><span class="row-label">Name</span><span class="row-value">${escapeHtml(data.senderName) || "—"}</span></div>
      <div class="row"><span class="row-label">Account number</span><span class="row-value">${escapeHtml(data.senderAccountMasked) || "—"}</span></div>
    </section>
    <section>
      <div class="section-title">Receiver details</div>
      <div class="row"><span class="row-label">Name</span><span class="row-value">${escapeHtml(data.receiverName) || "—"}</span></div>
      <div class="row"><span class="row-label">Account number</span><span class="row-value">${escapeHtml(data.receiverAccountMasked) || "—"}</span></div>
      <div class="row"><span class="row-label">IFSC / SWIFT</span><span class="row-value">${escapeHtml(data.ifscOrSwift) || "—"}</span></div>
    </section>
  </div>

  <section>
    <div class="section-title">Transaction details</div>
    <div class="row"><span class="row-label">Date & time</span><span class="row-value">${escapeHtml(data.dateTime)}</span></div>
    <div class="row"><span class="row-label">Amount</span><span class="row-value">${escapeHtml(data.amount)} ${escapeHtml(data.fromCurrency)} → ${escapeHtml(data.toCurrency)}</span></div>
    <div class="row"><span class="row-label">Type</span><span class="row-value">${escapeHtml(data.typeOfTransaction)}</span></div>
    <div class="row"><span class="row-label">Delivery</span><span class="row-value">${escapeHtml(data.durationOfDelivery)}</span></div>
  </section>

  <section>
    <div class="section-title">Cost breakdown</div>
    <div class="row"><span class="row-label">Transaction fee</span><span class="row-value">${escapeHtml(data.fee)} ${escapeHtml(data.fromCurrency)}</span></div>
    <div class="row"><span class="row-label">Transaction discount</span><span class="row-value">-${escapeHtml(data.feeDiscount)} ${escapeHtml(data.fromCurrency)}</span></div>
    <div class="row total-row"><span class="row-label">Total (No U.S. tax)</span><span class="row-value">${escapeHtml(data.total)} ${escapeHtml(data.fromCurrency)}</span></div>
  </section>

  <div class="footer">
    ${escapeHtml(FOOTER_TEXT)}
  </div>

  <script>
    window.onload = function() {
      if (window.location.search.includes('autoprint')) window.print();
    };
  </script>
</body>
</html>`
}

function escapeHtml(text: string): string {
  if (!text) return ""
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}
