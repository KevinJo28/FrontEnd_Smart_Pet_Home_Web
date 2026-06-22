import { getConfig } from "../api/apiGetFeeder";

export async function getFeederConfig() {
    const config = await getConfig();
    return config;
}