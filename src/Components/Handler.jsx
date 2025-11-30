import { useState } from "react";

const Handler = () => {
    function handleChange() {
        alert("Button Clicked");
    }
    function Greet(name) {
        alert("helle"+name);
    }
    return (
        <>
            <button onClick={handleChange}>Click me</button>
            <button onClick={() => Greet("User")}>Greet</button>
        </>
    );
}

export default Handler;