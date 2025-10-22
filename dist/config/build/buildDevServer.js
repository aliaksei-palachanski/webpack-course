export function buildDevServer(options) {
    var _a;
    debugger;
    return {
        port: (_a = options.port) !== null && _a !== void 0 ? _a : 5000,
        open: true,
        historyApiFallback: true,
        hot: true
    };
}
