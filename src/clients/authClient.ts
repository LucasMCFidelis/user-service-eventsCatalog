import axios from "axios";
import {
  buildServiceHeaders,
  handleAxiosError,
  resolveServiceUrl,
} from "@lucasmcfidelis/events-catalog-common";

interface LoginPayload {
  userEmail: string;
  passwordProvided: string;
}

interface LoginResponse {
  userToken: string;
}

interface RequestOptions {
  scenario?: string;
}

async function post<T>(
  path: string,
  body: unknown,
  { scenario }: RequestOptions = {}
) {
  try {
    const { data } = await axios.post<T>(
      `${resolveServiceUrl("AUTH")}${path}`,
      body,
      {
        headers: buildServiceHeaders({ scenario }),
        timeout: 5000,
      }
    );
    return data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export const authServiceClient = {
  login: (payload: LoginPayload, options?: RequestOptions) =>
    post<LoginResponse>("/login", payload, options),
};