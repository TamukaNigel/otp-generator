
import { useState, useEffect } from 'react';
import './App.css';

export const OTPGenerator = () => {

    const [count, setCount] = useState(0);

    const [ptText, setPtText] = useState(
        "Click 'Generate OTP' to get a code"
    );

    const [hideCnt, setHideCnt] = useState(false);

    // Derived value
    const ariaLat = count === 0 ? "assertive" : "polite";

    function handleClick() {

        // Prevent generation while an OTP is active
        if (count > 0) {
            return;
        }

        setCount(5);
        setHideCnt(true);

        // Generate a six-digit OTP
        const randNum = Math.floor(
            Math.random() * 1000000
        ).toString();

        // Add leading zeros
        const textCode = randNum.padStart(6, '0');

        setPtText(textCode);
    }

    useEffect(() => {

        // Stop the countdown when it reaches zero
        if (count === 0) {
            return;
        }

        const timer = setTimeout(() => {
            setCount((previousCount) => previousCount - 1);
        }, 1000);

        // Clean up the timer
        return () => clearTimeout(timer);

    }, [count]);

    return (
        <>
            <section id="center">

                <h1>OTP Generator</h1>

                <h2>{ptText}</h2>

                <p aria-live={ariaLat}>
                    {
                        hideCnt && (
                            count > 0
                                ? `Expires in: ${count} seconds`
                                : 'OTP expired. Click the button to generate a new OTP.'
                        )
                    }
                </p>

                <button
                    type="button"
                    className="counter"
                    disabled={count > 0}
                    onClick={handleClick}
                >
                    Generate OTP
                </button>

            </section>
        </>
    );
};
