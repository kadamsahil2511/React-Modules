import React,{ useState } from "react";

function FormExample() {
    const [text, setText] = useState("");

    function handleChange(event) {
        setText(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        alert("Form submitted with text: " + text);
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Enter Text:
                <input type="text" value={text} onChange={handleChange} />
            </label>
            <button type="submit">Submit</button>
        </form>
    );
}
export default FormExample;