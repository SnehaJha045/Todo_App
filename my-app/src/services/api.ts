
const API_URL = process.env.EXPO_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error('API URL is not configured.');
}

export default API_URL;
