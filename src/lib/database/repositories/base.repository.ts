import type { PrismaClient } from "../../../generated/prisma/client";
import { prisma } from "../client";

export class BaseRepository {
    protected prisma: PrismaClient;

    constructor(client: PrismaClient = prisma) {
        this.prisma = client;
    }
}
