// Contact Form Handler

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    const formData = JSON.parse(event.body);
    const { name, company, phone, email, service, message } = formData;

    // Validate required fields
    if (!name || !phone) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Name and phone are required' })
      };
    }

    console.log('Contact form submitted:', formData);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Votre demande a été enregistrée avec succès',
        submittedData: formData
      })
    };

  } catch (error) {
    console.error('Contact form error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Form submission failed' })
    };
  }
};