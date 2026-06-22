
const API_URL = "http://127.0.0.1:8000";
export const getUserCode = async (userId) => {
  const response = await fetch(`${API_URL}/users/${userId}/code`);
  const data = await response.json();

  if (!response.ok) throw new Error(data.detail);

  return data.telegram_code;
};