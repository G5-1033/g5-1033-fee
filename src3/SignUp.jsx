
import { useState } from "react";
import { useAuthStore } from "./useAuthStore";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import imgUrl from "./images/img12.jpg";

export function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");

    const signUp = useAuthStore((store) => store.signUp);
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !password || !password2) {
            toast.error("All fields are required");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        if (password.includes(" ")) {
            toast.error("Password cannot contain spaces");
            return;
        }

        if (password !== password2) {
            toast.error("Passwords do not match");
            return;
        }

        const result = await signUp(name, email, password);

        if (result.success) {
            toast.success("Account created! Please check your email.");
            navigate("/signin");
        } else {
            toast.error(result.message);
        }
    };

    const inputStyle = {
        width: "100%",
        padding: "13px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "7px",
        fontSize: "15px",
        boxSizing: "border-box",
        outline: "none"
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${imgUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                padding: "20px",
                boxSizing: "border-box"
            }}
        >
            <form
                onSubmit={handleSignUp}
                style={{
                    width: "100%",
                    maxWidth: "420px",
                    padding: "35px",
                    backgroundColor: "rgba(255,255,255,0.96)",
                    borderRadius: "15px",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                    boxSizing: "border-box"
                }}
            >
                <h2 style={{
                    textAlign: "center",
                    color: "#243b55",
                    marginBottom: "10px",
                    fontSize: "28px"
                }}>
                    Create Account
                </h2>

                <p style={{
                    textAlign: "center",
                    color: "#666",
                    marginBottom: "25px"
                }}>
                    Join our Student Portal
                </p>

                <label>Full Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={inputStyle}
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    placeholder="Confirm your password"
                    value={password2}
                    onChange={(e) => setPassword2(e.target.value)}
                    style={inputStyle}
                    required
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "13px",
                        backgroundColor: "#243b55",
                        color: "white",
                        border: "none",
                        borderRadius: "7px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        marginTop: "10px"
                    }}
                >
                    Create Account
                </button>

                <p style={{
                    textAlign: "center",
                    marginTop: "22px",
                    color: "#555"
                }}>
                    Already have an account?{" "}
                    <Link
                        to="/signin"
                        style={{
                            color: "#243b55",
                            fontWeight: "bold",
                            textDecoration: "none"
                        }}
                    >
                        Sign In
                    </Link>
                </p>
            </form>
        </div>
    );
}
