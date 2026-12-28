import { useState, useEffect, useRef } from 'react';
import './App.css'

export const OTPGenerator = () => {
    const [count, setCount] = useState(0);
    const [ptText, setPtText] = useState("Click 'Generate OTP' to get a code");
    const [hideCnt, setHideCnt] = useState(false);
    const [ariaLat, setAriaLat] = useState("assertive");

    const buttonRef = useRef(null);

    function handleClick() {

        if (count != 5) {
        setCount(5);
        } else {
        return;
        }

        setHideCnt(true);
        setAriaLat("polite");
        
        const randNum = Math.floor(Math.random() * 999999).toString();

        let leadingZeros = '', zeros = 6 - randNum.length;

        for(let i=1; i <= zeros; ++i) {
        leadingZeros += '0';
        }
    
        let textCode = leadingZeros + randNum;
        setPtText(textCode);
        
    }

    useEffect(() => {

        if (buttonRef.current) {
        if (count == 0) {
            buttonRef.current.disabled = false;
            setAriaLat("assertive");
        } else {
            buttonRef.current.disabled = true;
        }
        } 
    
        let timer = setTimeout(() => {
            if (count == 0) {
                return;
            }
            setCount((count) => count - 1);
                                
            }, 1000);

        console.log(count);
        return () => clearTimeout(timer);
        
    }, [count]);

    return (
        <>
            <section id="center">
                <h1>OTP Generator</h1>
                <h2>
                    { ptText }
                </h2>
                <p aria-live={ariaLat}>
                    {
                        hideCnt && (count ? 
                        `Expires in: ${count} seconds` : 
                        'OTP expired. Click the button to generate a new OTP.')
                    }
                </p>
                <button type="button"
                        className="counter"
                        ref={buttonRef} 
                        onClick={handleClick}>
                    Generate OTP
                </button>
            </section>
        </>
    );
};