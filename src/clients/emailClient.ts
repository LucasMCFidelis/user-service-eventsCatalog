import axios from "axios";
import {
  buildServiceHeaders,
  handleAxiosError,
  resolveServiceUrl,
} from "@lucasmcfidelis/events-catalog-common";
import { CodeValidationProps } from "../interfaces/CodeValidationProps.js";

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
      `${resolveServiceUrl("EMAIL")}${path}`,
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

export const emailServiceClient = {
  validateRecoveryCode: (payload: CodeValidationProps, options?: RequestOptions) =>
    post("/validate-recovery-code", payload, options),
};