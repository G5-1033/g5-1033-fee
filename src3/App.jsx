import { useNavigate } from "react-router-dom";
import {useStudentStore} from "./useStudentStore";
import{useAuthStore} from "./useAuthStore";
import{toast} from "react-toastify";
import {Notes} from "./Notes";
export function App() {
    const user = useAuthStore((s) => s.authUser);
    const displayName = user ? user.user_metadata.name : "Guest";
    const logout = useAuthStore((s) => s.logout);
    const clearRecords = useStudentStore((s) => s.clearRecords);
    const navigate = useNavigate();
    async function handleLogout() {
        const result = await logout();
        if (result.success) {
            clearRecords();
            toast.success("Logged out successfully!");
            navigate("/");
        } else {
            toast.error(result.message);
        }
    }
    return (
        <div className="hf fy" style={{gap:"0px"}}>
            <header className="h5 bg50 fxc jsb p2">
                <div>Logo</div>
                <div className="fxc jsb">{displayName}
                <button onClick={handleLogout}>Logout</button>
                </div>
            </header>
            <section><Notes /></section>
        </div>
    );
}