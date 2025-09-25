import { Link, useNavigate } from "react-router-dom";
import styles from "../Login.module.scss";
import { useState } from "react";

function Login() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const users = [
        { username: "admin", password: "1234", role: "admin" },
        { username: "user", password: "1234", role: "user" },
    ];

    const handleLogin = (e) => {
        e.preventDefault();

        const foundUser = users.find(
            (user) => user.username === userName && user.password === password
        );

        if (!foundUser) {
            setError("Sai tài khoản hoặc mật khẩu");
            return;
        }

        localStorage.setItem("role", foundUser.role);

        if (foundUser.role === "admin") {
            navigate("/admin");
        } else {
            navigate("/user");
        }
    };

    return (
        <div className={styles.container}>
            <form className={styles.login} onSubmit={handleLogin}>
                <h2 className={styles.title}>Welcome Back</h2>
                <div className={styles.inputBox}>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Enter Username"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>
                <div className={styles.inputBox}>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                {error && <p className={styles.error}>{error}</p>}
                <button className={styles.btn}>Login</button>
                <div className={styles.actionMore}>
                    <p className={styles.desc}>Not a member?</p>
                    <Link className={styles.signup} to={"/register"}>
                        Sign up now
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default Login;
