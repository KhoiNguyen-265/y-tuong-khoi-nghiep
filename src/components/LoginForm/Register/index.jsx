import { Link } from "react-router-dom";
import styles from "../Login.module.scss";

function Register() {
    return (
        <div className={styles.container}>
            <div className={styles.login}>
                <h2 className={styles.title}>Welcome Back</h2>
                <div className={styles.inputBox}>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Enter Username"
                    />
                </div>
                <div className={styles.inputBox}>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter Password"
                    />
                </div>
                <div className={styles.inputBox}>
                    <label htmlFor="confirm">Confirm password</label>
                    <input
                        type="password"
                        id="confirm"
                        placeholder="Confirm Password"
                    />
                </div>
                <button className={styles.btn}>Login</button>
                <div className={styles.actionMore}>
                    <p className={styles.desc}>Already have an account?</p>
                    <Link className={styles.signup} to={"/login"}>
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Register;
