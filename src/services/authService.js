export const loginAPI = async (username, password) => {
  try {
    const res = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    
    if (res.ok) return await res.json();
    return null; // Hoặc throw error tùy cách xử lý
  } catch (error) {
    throw error;
  }
};