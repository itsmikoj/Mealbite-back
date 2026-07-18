import type { Profile } from "../../generated/prisma/client";

declare global {
    namespace Express {
        interface Request {
            user?: Profile;
            id?: string;
        }
    }
}
