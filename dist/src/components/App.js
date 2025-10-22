import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import styles from './App.module.scss';
import { Link, Outlet } from "react-router-dom";
import testPng from '@/assets/file_example_PNG_500kB.png';
import testJpg from '@/assets/file_example_JPG_100kB.jpg';
import TestSvg from '@/assets/file_example_SVG_20kB.svg';
function todofunc(a) {
    console.log('todo123');
}
export var App = function () {
    // todofunc(123)
    var _a = useState(0), count = _a[0], setCount = _a[1];
    // if (__PLATFORM__ === 'mobile') {
    //     return <h1>Mobile version</h1>
    // }
    // if (__PLATFORM__ === 'desktop') {
    //     return <h1>Desktop version</h1>
    // }
    return (_jsxs(_Fragment, { children: [_jsxs("h1", { children: ["PLATFORMfsdfdsf", __PLATFORM__] }), _jsxs("div", { children: [_jsx("img", { src: testPng, width: "50", alt: "test" }), _jsx("img", { src: testJpg, width: "50", alt: "test" })] }), _jsx("div", { children: _jsx(TestSvg, { width: 500, height: 500, fill: 'red' }) }), _jsx(Link, { to: "/about", children: "About" }), _jsx(Link, { to: "/shop", children: "Shop" }), _jsx("div", { className: styles.value, children: count }), _jsx("button", { className: styles.button, onClick: function () { return setCount(count + 1); }, children: "add" }), _jsx(Outlet, {})] }));
};
export default App;
