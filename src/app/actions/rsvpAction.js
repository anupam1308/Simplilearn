'use server';

export async function submitRSVP(email) {
  try {
    const token = process.env.AIRTABLE_TOKEN;
    const baseId = process.env.AIRTABLE_BASE_ID;

    if (!token || !baseId) {
      return { success: false, message: 'Configuration missing' };
    }

    const response = await fetch(
      `https://api.airtable.com/v0/${baseId}/RSVPs`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          records: [
            {
              fields: {
                Email: email,
                Date: new Date().toISOString().split('T')[0],
              },
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Airtable request failed');
    }

    return { 
      success: true, 
      message: "Thanks! We'll see you there." 
    };
  } catch (error) {
    return { 
      success: false, 
      message: 'Something went wrong. Try again.' 
    };
  }
}
