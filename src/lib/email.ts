import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendOrderConfirmation(
  email: string,
  orderId: string,
  total: number,
  items: { name: string; quantity: number; price: number }[]
) {
  const resend = getResend();
  if (!resend) return;

  const itemsHtml = items
    .map(
      (item) =>
        `<tr><td style="padding:8px;border-bottom:1px solid #f0d9de">${item.name}</td><td style="padding:8px;border-bottom:1px solid #f0d9de">${item.quantity}</td><td style="padding:8px;border-bottom:1px solid #f0d9de">$${item.price.toFixed(2)}</td></tr>`
    )
    .join("");

  await resend.emails.send({
    from: "Bloom Boutique <onboarding@resend.dev>",
    to: email,
    subject: `Order Confirmed — #${orderId.slice(-8).toUpperCase()}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px">
        <h1 style="color:#e8879b;font-family:serif">Thank you for your order!</h1>
        <p>Your order <strong>#${orderId.slice(-8).toUpperCase()}</strong> has been confirmed.</p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0">
          <thead><tr style="background:#fdf2f4"><th style="padding:8px;text-align:left">Item</th><th style="padding:8px">Qty</th><th style="padding:8px">Price</th></tr></thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        <p style="font-size:18px;font-weight:bold;color:#e8879b">Total: $${total.toFixed(2)}</p>
        <p style="color:#6b6570">We'll send you another email when your order ships.</p>
        <p style="color:#6b6570">With love,<br/>Bloom Boutique</p>
      </div>
    `,
  });
}
