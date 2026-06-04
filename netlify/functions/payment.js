// Airtel Money Payment Processing Function
// POST request to /payment with payment details

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    const payload = JSON.parse(event.body);
    const { amount, phone, service, email, name } = payload;

    // Validate input
    if (!amount || !phone || !service) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' })
      };
    }

    // Airtel Money merchant number
    const airtelMerchantNumber = process.env.AIRTEL_MONEY_MERCHANT_NUMBER || '077211897';
    
    const paymentData = {
      transactionId: `NOAH-${Date.now()}`,
      merchant: airtelMerchantNumber,
      customer: phone,
      amount: amount,
      service: service,
      status: 'pending',
      timestamp: new Date().toISOString(),
      customerEmail: email,
      customerName: name
    };

    console.log('Payment initiated:', paymentData);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Paiement initié avec succès',
        transactionId: paymentData.transactionId,
        amount: amount,
        status: 'pending'
      })
    };

  } catch (error) {
    console.error('Payment error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Payment processing failed' })
    };
  }
};