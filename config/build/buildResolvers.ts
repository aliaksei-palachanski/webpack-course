import { ResolveOptions } from "webpack";
import { IBuildOptions } from "./types/types";

export function buildResolvers(options: IBuildOptions): ResolveOptions {
    return {
        extensions: ['.tsx', '.ts', '.js'],
        alias: {
            '@': options.paths.src
        }
    };
}