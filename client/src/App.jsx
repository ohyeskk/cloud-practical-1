
import { useState } from "react";

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage(data.message);
            setName("");
            setEmail("");

        } catch (error) {
            setMessage("Server connection failed!");
        }
    };

    return (
        <div style={{
            maxWidth: "400px",
            margin: "80px auto",
            padding: "25px",
            fontFamily: "Arial",
            border: "1px solid gray",
            borderRadius: "10px"
        }}>

            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Submit
                </button>

            </form>

            <p>{message}</p>

        </div>
    );
}

export default App;
