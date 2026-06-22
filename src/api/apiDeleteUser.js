export const deleteDevice = async (deviceId) => {
  const response = await fetch(
    `http://127.0.0.1:8000/device/${deviceId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("No se pudo eliminar el dispositivo");
  }

  return response.json();
};