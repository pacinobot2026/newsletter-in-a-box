export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
  const STRIPE_ACCOUNT_ID = process.env.STRIPE_ACCOUNT_ID;
  const { tier } = req.body;

  const prices = {
    core: { amount: 19700, name: 'Newsletter In A Box - Core Kit' },
    pro: { amount: 29700, name: 'Newsletter In A Box - Pro Kit' }
  };

  const selected = prices[tier] || prices.pro;

  try {
    const params = new URLSearchParams({
      'payment_method_types[]': 'card',
      'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][product_data][name]': selected.name,
      'line_items[0][price_data][unit_amount]': selected.amount.toString(),
      'line_items[0][quantity]': '1',
      'mode': 'payment',
      'success_url': `${req.headers.origin || 'https://newsletterinabox.vercel.app'}/success`,
      'cancel_url': `${req.headers.origin || 'https://newsletterinabox.vercel.app'}/`,
    });

    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
        'Stripe-Account': STRIPE_ACCOUNT_ID,
        'Stripe-Version': '2024-06-20',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const session = await response.json();

    if (session.error) {
      return res.status(400).json({ error: session.error.message });
    }

    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(500).json({ error: 'Failed to create checkout session' });
  }
}
