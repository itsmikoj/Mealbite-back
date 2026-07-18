#!/usr/bin/env node
/// <reference types="node" />
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "fs";
import { join } from "path";
import { pascalCase, kebabCase } from "./helpers.js";

const args = process.argv.slice(2);
const moduleName = args[0];

if (!moduleName) {
    console.error("Usage: npm run add:module <module-name>");
    console.error("Example: npm run add:module payment");
    process.exit(1);
}

const pascal = pascalCase(moduleName);
const kebab = kebabCase(moduleName);
const modulePath = join(process.cwd(), "src", "modules", kebab);

if (existsSync(modulePath)) {
    console.error(`Module "${kebab}" already exists at ${modulePath}`);
    process.exit(1);
}

mkdirSync(modulePath, { recursive: true });

// Schema
const schemaContent = `import { z } from "zod";

export const ${kebab}Schema = z.object({
    // TODO: Add fields for ${kebab}
});

export type ${pascal}Input = z.infer<typeof ${kebab}Schema>;
`;

// Service
const serviceContent = `export class ${pascal}Service {
    public static async list() {
        // TODO: Implement list ${kebab}
        return [];
    }
}
`;

// Controller
const controllerContent = `import { NextFunction, Request, Response } from "express";
import { ${pascal}Service } from "./${kebab}.service";
import { response } from "@core/http/response";

export class ${pascal}Controller {
    public static async list(_req: Request, res: Response, next: NextFunction) {
        try {
            const result = await ${pascal}Service.list();
            return response.success(res, result);
        } catch (error) {
            return next(error);
        }
    }
}
`;

// Route
const routeContent = `import { Router } from "express";
import { ${pascal}Controller } from "./${kebab}.controller";

const ${kebab}Router = Router();

${kebab}Router.get("/", ${pascal}Controller.list);

export { ${kebab}Router as ${kebab}Route };
`;

// Write files
writeFileSync(join(modulePath, `${kebab}.schema.ts`), schemaContent);
writeFileSync(join(modulePath, `${kebab}.service.ts`), serviceContent);
writeFileSync(join(modulePath, `${kebab}.controller.ts`), controllerContent);
writeFileSync(join(modulePath, `${kebab}.route.ts`), routeContent);

// Update routes.ts
const routesPath = join(process.cwd(), "src", "routes.ts");
const routesContent = readFileSync(routesPath, "utf-8");

const importLine = `import { ${kebab}Route } from "@modules/${kebab}/${kebab}.route";`;
const routeLine = `router.use("/${kebab}", ${kebab}Route);`;

// Find the last import line
const lines = routesContent.split("\n");
let lastImportIndex = -1;
let lastRouterUseIndex = -1;

for (let i = 0; i < lines.length; i++) {
    if (lines[i]!.startsWith("import ")) {
        lastImportIndex = i;
    }
    if (lines[i]!.startsWith("router.use(")) {
        lastRouterUseIndex = i;
    }
}

// Insert import after last import
lines.splice(lastImportIndex + 1, 0, importLine);

// Insert route after last router.use (re-find after splice)
lastRouterUseIndex = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i]!.startsWith("router.use(")) {
        lastRouterUseIndex = i;
    }
}
lines.splice(lastRouterUseIndex + 1, 0, routeLine);

writeFileSync(routesPath, lines.join("\n"));
console.log(`Module "${kebab}" created successfully!`);
