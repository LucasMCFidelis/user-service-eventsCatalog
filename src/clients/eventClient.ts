import axios from "axios";
import {
  buildServiceHeaders,
  handleAxiosError,
  resolveServiceUrl,
} from "@lucasmcfidelis/events-catalog-common";

export interface EventSummary {
  eventId: string;
  title: string;
}

interface RequestOptions {
  scenario?: string;
}

async function get<T>(path: string, { scenario }: RequestOptions = {}) {
  try {
    const { data } = await axios.get<T>(`${resolveServiceUrl("EVENT")}${path}`, {
      headers: buildServiceHeaders({ scenario }),
      timeout: 5000,
    });
    return data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export const eventServiceClient = {
  getEventById: (eventId: string, options?: RequestOptions) =>
    get<EventSummary>(`/${eventId}`, options),
};