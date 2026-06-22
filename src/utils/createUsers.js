import { CreateConfig } from "../api/apiCreateUser";



export async function createUser({ username, email, password}) {
    await CreateConfig({
      username,
      email,
      password
    });
}