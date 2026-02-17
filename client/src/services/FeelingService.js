class FeelingService {
  constructor(baseUrl = '/api') {
    this.baseUrl = baseUrl;
  }

  async sendFeeling(feeling) {
    try {
      const response = await fetch(`${this.baseUrl}/feelings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ feeling }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.message;
    } catch (error) {
      console.error('FeelingService Error:', error);
      throw error;
    }
  }
}

export default new FeelingService();
