import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import { App } from "./components/App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AboutLazy } from "@/pages/about/About.lazy";
import { ShopLazy } from "@/pages/shop/Shop.lazy";
import { Suspense } from "react";
var root = document.getElementById('root');
if (!root) {
    throw new Error('root not found');
}
var container = createRoot(root);
var router = createBrowserRouter([
    {
        path: "/",
        element: _jsx(App, {}),
        children: [
            {
                path: "/about",
                element: _jsx(Suspense, { fallback: _jsx("div", { children: "Loading..." }), children: _jsx(AboutLazy, {}) }),
            },
            {
                path: "/shop",
                element: _jsx(Suspense, { fallback: _jsx("div", { children: "Loading..." }), children: _jsx(ShopLazy, {}) }),
            }
        ],
    },
]);
container.render(_jsx(RouterProvider, { router: router }));
