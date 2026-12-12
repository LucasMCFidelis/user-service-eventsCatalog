import { FastifyReply, FastifyRequest } from "fastify";
import { getMockScenario, handleError } from "@lucasmcfidelis/events-catalog-common";
import { favoriteService } from "../services/favoriteService.js";
import { userService } from "../services/userService.js";

export async function createFavoriteRoute(request: FastifyRequest<{ Querystring: { userId: string, eventId: string } }>, reply: FastifyReply) {
    try {
        const newFavorite = await favoriteService.createFavorite(request.query.userId, request.query.eventId, getMockScenario(request, "event"))
        return reply.status(200).send(newFavorite)
    } catch (error) {
        handleError(error, reply)
    }
}

export async function listFavoritesRoute(request: FastifyRequest<{ Querystring: { userId: string } }>, reply: FastifyReply) {
    try {
        const eventFavorites = await favoriteService.listFavorites(request.query.userId, getMockScenario(request, "event"))
        return reply.status(200).send(eventFavorites)
    } catch (error) {
        handleError(error, reply)
    }
}

export async function getFavoriteByIdRoute(request: FastifyRequest<{ Querystring: { userId: string, favoriteId: string } }>, reply: FastifyReply) {
    try {
        await userService.getUserByIdOrEmail({ userId: request.query.userId })
        const eventFavorite = await favoriteService.getFavoriteById(request.query.favoriteId, getMockScenario(request, "event"))
        return reply.status(200).send(eventFavorite)
    } catch (error) {
        handleError(error, reply)
    }
}

export async function deleteFavoriteRoute(request: FastifyRequest<{ Querystring: { userId: string, favoriteId: string } }>, reply: FastifyReply) {
    try {
        await favoriteService.deleteFavorite(request.query.favoriteId, getMockScenario(request, "event"))
        return reply.status(200).send({ message: "Favorito excluído com sucesso" })
    } catch (error) {
        handleError(error, reply)
    }
}