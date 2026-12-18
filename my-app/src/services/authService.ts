
import API_URL from './api';

type RegisterData = {
    name: string;
    phone: string;
    email: string;
    password: string;
};

export const registerUser = async (userData: RegisterData) => {

    const url = `${API_URL}/users/register`;

    console.log('Registration URL:', url);
    console.log('Registration data:', {
        ...userData,
        password: '********'
    });

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(userData),
    });

    // Read response as text first
    const responseText = await response.text();

    console.log('Status:', response.status);
    console.log('Backend response:', responseText);

    // Convert response to JSON
    let data;

    try {
        data = JSON.parse(responseText);
    } catch {
        throw new Error(
            `Backend returned invalid JSON. Status: ${response.status}. Response: ${responseText.substring(0, 200)}`
        );
    }

    if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
    }

    return data;
};
