// AI Chat Handler - Using Anthropic Claude API

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    const { messages } = JSON.parse(event.body);
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured' })
      };
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `Tu es l'Agent AI commercial de PlateForme/Agence NOAH, une agence digitale gabonaise d'élite basée à Libreville (Avenue Colonel Parant). Tu parles français avec élégance et professionnalisme. Tu génères des opportunités commerciales concrètes. Fondateur : Paul NTOUTOUME NDONG. Services : négoce inter-entreprises gabonaises, logistique/transport, dropshipping Chine-Gabon, automatisation WhatsApp Business AI, marketing digital, paiement Airtel Money. Prix : de 50 000 à 200 000 FCFA/mois. Contact : agencenoah@gmail.com | +241 77 074 680 | wa.me/24177211897. Réponds de façon concise, convaincante et orientée conversion. Propose toujours une action suivante claire.`,
        messages: messages
      })
    });

    const data = await response.json();
    const reply = data.content?.[0]?.text || 'Je traite votre demande. Contactez-nous au +241 77 074 680 pour un suivi immédiat.';

    return {
      statusCode: 200,
      body: JSON.stringify({
        text: reply
      })
    };

  } catch (error) {
    console.error('Chat error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Chat processing failed',
        text: 'Connexion en cours... Appelez-nous directement : +241 77 074 680 ou WhatsApp : wa.me/24177211897'
      })
    };
  }
};