import { CreateConfig } from "../api/apiCreateFeederConfig";
import { updateConfig } from "../api/apiUpdateFeederConfig";


export async function CreateConfigFeeder({ open_time, topic}) {
  try {
    await CreateConfig({
      open_time,
      topic
    });
  } catch {
    await updateConfig({
      open_time,
      topic
    });
  }
}