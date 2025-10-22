import { useState } from "react";
import styles from './App.module.scss';
import { Link, Outlet } from "react-router-dom";
import testPng from '@/assets/file_example_PNG_500kB.png';
import testJpg from '@/assets/file_example_JPG_100kB.jpg';
import TestSvg from '@/assets/file_example_SVG_20kB.svg';

function todofunc() {
    console.log('todo123');

    todofunc2()
}


function todofunc2() {
    throw new Error("Function not implemented.");
}


export const App = () => {


     const [count, setCount] = useState<number>(0);

    // if (__PLATFORM__ === 'mobile') {
    //     return <h1>Mobile version</h1>
    // }

    // if (__PLATFORM__ === 'desktop') {
    //     return <h1>Desktop version</h1>
    // }

    return (
        <>
            <h1>PLATFORMfsdfdsf{__PLATFORM__}</h1>
            <div>
                <img src={testPng} width="50" alt="test" />
                <img src={testJpg} width="50" alt="test" />
            </div>
            <div>
                <TestSvg width={500} height={500} fill={'red'} />
            </div>
            <Link to="/about">About</Link>
            <Link to="/shop">Shop</Link>
            <div className={styles.value}>{count}</div>
            <button className={styles.button} onClick={todofunc}>add</button>
            <Outlet />
        </>
    )
}

export default App;