import React, { useState } from "react";

const ToggleMessage = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        setIsVisible(!isVisible);
    };

    return (
        <>
            <button onClick={toggleVisibility}>
                {isVisible ? "Hide" : "Show"} Message
            </button>
            {isVisible && <p>This is a toggled message!</p>}
        </>
    );
}
export default ToggleMessage;