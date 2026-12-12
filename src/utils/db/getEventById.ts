import axios from "axios";
import { resolveServiceUrl, handleAxiosError, buildServiceHeaders } from "@lucasmcfidelis/events-catalog-common";

export async function getEventById(eventFavoriteId: string, scenario?: string) {
  try {
    const response = await axios.get(
      `${resolveServiceUrl("EVENT")}/${eventFavoriteId}`,
      { headers: buildServiceHeaders({ scenario }) }
    );
    return response.data;
  } catch (error) {
    handleAxiosError(error);
  }
}
