import { getConfig } from "../api/apiGetTemperature";

export async function getTemperature() {
    const config = await getConfig();
    return config;
}