const axios = require('axios');

async function sendWhatsAppNotification(inquiry) {
  const { WHATSAPP_API_KEY, WHATSAPP_PHONE_ID, WHATSAPP_NUMBER } = process.env;

  if (!WHATSAPP_API_KEY || !WHATSAPP_PHONE_ID) return;

  const message = `New Inquiry!\nName: ${inquiry.name}\nPhone: ${inquiry.phone}\nService: ${inquiry.service}\nMessage: ${inquiry.message || 'N/A'}`;

  try {
    await axios.post(
      `https://graph.facebook.com/v18.0/${WHATSAPP_PHONE_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: WHATSAPP_NUMBER,
        type: 'text',
        text: { body: message },
      },
      { headers: { Authorization: `Bearer ${WHATSAPP_API_KEY}`, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('WhatsApp notification failed:', err.message);
  }
}

module.exports = { sendWhatsAppNotification };
