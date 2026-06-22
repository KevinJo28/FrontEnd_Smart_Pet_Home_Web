export const updateDevice = async (id, data) => {
  const response = await fetch(`http://127.0.0.1:8000/device/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Error actualizando dispositivo");
  }

  return response.json();
};