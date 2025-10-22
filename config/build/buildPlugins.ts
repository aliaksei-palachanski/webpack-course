import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import webpack, { DefinePlugin } from "webpack";

import { Configuration } from "webpack";
import { IBuildOptions } from "./types/types";
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";
import path from "path";

export function buildPlugins(options: IBuildOptions): Configuration['plugins'] {

    const { mode, paths, analyze, platform } = options;

    const isDev = mode === 'development';

    const plugins: Configuration['plugins'] = [
        new HtmlWebpackPlugin({ template: paths.html, favicon: path.resolve(paths.public, 'test.png') }),
        new MiniCssExtractPlugin(),
        new DefinePlugin({
            __PLATFORM__: JSON.stringify(platform)
        }),
        new ForkTsCheckerWebpackPlugin(),
        new CopyPlugin({
            patterns: [
                { from: path.resolve(paths.public, 'loc'), to: path.resolve(paths.output, 'loc') }
            ],
        }),
    ];

    if (isDev) {
        plugins.push(
            new webpack.ProgressPlugin(),
            new ReactRefreshWebpackPlugin()
        );
    }

    if (analyze) {
        plugins.push(
            new BundleAnalyzerPlugin()
        );
    }

    return plugins.filter(Boolean);
}