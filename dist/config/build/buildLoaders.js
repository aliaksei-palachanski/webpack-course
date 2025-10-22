import MiniCssExtractPlugin from "mini-css-extract-plugin";
import ReactRefreshTypeScript from 'react-refresh-typescript';
import { buildBabelLoader } from "./babel/buildBabelLoader";
export function buildLoaders(options) {
    var isDev = options.mode === 'development';
    var cssLoader = {
        test: /\.s[ac]ss$/i,
        use: [
            // Creates `style` nodes from JS strings
            false ? 'style-loader' : MiniCssExtractPlugin.loader,
            // Translates CSS into CommonJS
            {
                loader: 'css-loader',
                options: {
                    modules: {
                        localIdentName: isDev ? '[path][name]__[local]--[hash:base64:5]' : '[hash:base64:8]'
                    }
                }
            },
            // Compiles Sass to CSS
            "sass-loader",
        ],
    };
    var tsLoader = {
        test: /\.tsx?$/,
        loader: 'ts-loader',
        exclude: /node_modules/,
        options: {
            transpileOnly: true,
            getCustomTransformers: function () { return ({
                before: [isDev && ReactRefreshTypeScript()].filter(Boolean),
            }); },
        }
    };
    var babelLoader = buildBabelLoader(options);
    var assetLoader = {
        test: /\.(png|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
    };
    var svgLoader = {
        test: /\.svg$/,
        use: [{
                loader: '@svgr/webpack',
                options: {
                    icon: true
                }
            }],
    };
    return [
        cssLoader,
        babelLoader,
        assetLoader,
        svgLoader
    ];
}
