
import { useState } from "react";
import { useAuthStore } from "./useAuthStore";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import imgUrl from "./images/img12.jpg";

export function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const signIn = useAuthStore((s) => s.signIn);
    const navigate = useNavigate();

    const handleSignIn = async (e) => {
        e.preventDefault();

        const trimmedEmail = email.trim();

        if (!trimmedEmail || !password) {
            toast.error("Email and password are required");
            return;
        }

        const result = await signIn(trimmedEmail, password);

        if (result.success) {
            toast.success("Signed in successfully!");
            navigate("/students");
        } else {
            toast.error(result.message);
        }
    };

    const inputStyle = {
        width: "100%",
        padding: "13px",
        marginBottom: "18px",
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
                backgroundRepeat: "no-repeat",
                padding: "20px",
                boxSizing: "border-box"
            }}
        >
            <form
                onSubmit={handleSignIn}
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
                <h2
                    style={{
                        textAlign: "center",
                        color: "#243b55",
                        marginBottom: "10px",
                        fontSize: "28px"
                    }}
                >
                    Welcome Back!
                </h2>

                <p
                    style={{
                        textAlign: "center",
                        color: "#666",
                        marginBottom: "30px"
                    }}
                >
                    Login to your Student Portal
                </p>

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
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                    Sign In
                </button>

                <p
                    style={{
                        textAlign: "center",
                        marginTop: "22px",
                        color: "#555"
                    }}
                >
                    Don't have an account?{" "}

                    <Link
                        to="/signup"
                        style={{
                            color: "#243b55",
                            fontWeight: "bold",
                            textDecoration: "none"
                        }}
                    >
                        Sign Up
                    </Link>
                </p>

            </form>
        </div>
    );
}
