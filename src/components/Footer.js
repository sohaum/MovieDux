import React from "react";
import '../styles.css'

export default function Footer() {
    const cuurentYear = new Date().getFullYear();
    return (
        <div className='footer'>
        <p>© {cuurentYear} MovieDux. All rights reserved.</p>
        </div>
    );
}