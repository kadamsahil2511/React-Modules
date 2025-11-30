import React, {useRef} from "react";

export default function Advancehooks() {
    const inputRef = useRef(null);
    const focusInput = () => {
        inputRef.current.focus();
    };
    return (
        <>
            <input ref={inputRef} type="text" placeholder="Click to focus"/>
            <button onClick={focusInput}>Focus</button>
        </>
    )
}