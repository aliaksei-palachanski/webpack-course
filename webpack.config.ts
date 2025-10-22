import path from "path";
import webpack from "webpack";
import { buildWebpack } from "./config/build/buildWebpack";
import { BuildMode, BuildPlatform } from "./config/build/types/types";

interface IEnvVariables {
    mode: BuildMode;
    platform: BuildPlatform;
    port: number;
    analyze: boolean;
}

export default (env: IEnvVariables) => {

    const config: webpack.Configuration = buildWebpack({
        mode: env.mode?? 'development',
        port: env.port ?? 3000,
        paths: {
            entry: path.resolve(__dirname, 'src', 'index.tsx'),
            html: path.resolve(__dirname, 'public', 'test.html'),
            output: path.resolve(__dirname, 'build'),
            src: path.resolve(__dirname, 'src'),
            public: path.resolve(__dirname, 'public'),
        },
        analyze: env.analyze,
        platform: env.platform ?? 'desktop'
        
    });
    return config;
}