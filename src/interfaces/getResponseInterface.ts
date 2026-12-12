import { ErrorResponse } from "@lucasmcfidelis/events-catalog-common"

export interface GetResponse {
    status: number
    message?: string
    error?: ErrorResponse
}