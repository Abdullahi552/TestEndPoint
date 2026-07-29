// api/login.js
export default function handler(req, res) {
  // Allow requests from your Portal
  res.setHeader('Access-Control-Allow-Origin', 'https://abduldatapro.support.newinstance.cloud');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Accept only POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Always return success
  return res.status(200).json({
    success: true,
    user: {
      email: 'abdullahiabdulrasheed552@gmail.com',
      name: 'Abdullahi'
    }
  });
}