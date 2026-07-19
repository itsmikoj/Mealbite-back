import { Profile } from "../../../generated/prisma/browser";
import { BaseRepository } from "./base.repository";
export type { Profile } from "../../../generated/prisma/client";

export class ProfileRepository extends BaseRepository {
    async findById(id: string): Promise<Profile | null> {
        return this.prisma.profile.findUnique({
            where: { id },
        });
    }

    async create(data: { id: string; full_name?: string; country_code?: string }) {
        return this.prisma.profile.create({
            data,
        });
    }

    async update(id: string, data: { full_name?: string; country_code?: string; default_household_size?: number }) {
        return this.prisma.profile.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.profile.delete({
            where: { id },
        });
    }

    async findAll() {
        return this.prisma.profile.findMany();
    }
}
