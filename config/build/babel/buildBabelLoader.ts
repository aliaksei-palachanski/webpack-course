import { IBuildOptions } from "../types/types";

export function buildBabelLoader(options: IBuildOptions) {
    return {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
            loader: 'babel-loader',
            options: {
                targets: "defaults",
                presets: [
                    '@babel/preset-env',
                    '@babel/preset-typescript',
                    ["@babel/preset-react", { "runtime": "automatic" }]
                ]
            }
        }
    }
}