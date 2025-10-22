export function buildBabelLoader(options) {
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
    };
}
