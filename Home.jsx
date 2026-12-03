

import { useNavigate } from "react-router-dom";
import imgUrl from "./images/img12.jpg";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${imgUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            }}
        >
            <nav style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 40px"
            }}>
                <h2 style={{ color: "white" }}>LOGO</h2>

                <div>
                    <button
                        onClick={() => navigate("/signup")}
                        style={{
                            padding: "10px 20px",
                            marginRight: "10px",
                            cursor: "pointer"
                        }}
                    >
                        SignUp
                    </button>

                    <button
                        onClick={() => navigate("/signin")}
                        style={{
                            padding: "10px 20px",
                            cursor: "pointer"
                        }}
                    >
                        SignIn
                    </button>
                </div>
            </nav>

            <div style={{
                textAlign: "center",
                color: "white",
                paddingTop: "150px"
            }}>
                <h1>Welcome to Student Portal</h1>

                <p>
                    Manage your student information easily.
                </p>

                <button
                    onClick={() => navigate("/signup")}
                    style={{
                        padding: "12px 25px",
                        marginTop: "20px",
                        cursor: "pointer"
                    }}
                >
                    Get Started
                </button>
            </div>
        </div>
    );
}
