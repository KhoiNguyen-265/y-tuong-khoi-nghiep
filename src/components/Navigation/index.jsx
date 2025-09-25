import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.scss";
import Logo from "../Logo";

const navItems = [
    { to: "/", title: "Home" },
    { to: "/about", title: "About" },
    { to: "/service", title: "Service" },
    { to: "/features", title: "Blog" },
    { to: "/reviews", title: "Reviews" },
];

function Navigation() {
    return (
        <div className="container">
            <div className={styles.inner}>
                <Logo />
                <nav className={styles.navbar}>
                    <ul className={styles.navbar__list}>
                        {navItems.map((item, index) => (
                            <li key={index} className={styles.navbar__item}>
                                <NavLink
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `${styles.navbar__link} ${
                                            isActive ? styles.active : ""
                                        }`
                                    }
                                >
                                    {item.title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className={styles.actions}>
                    <NavLink to="/register" className={styles.actions__link}>
                        Sign up
                    </NavLink>
                    <NavLink to="/login" className={styles.actions__btn}>
                        Sign in
                    </NavLink>
                </div>
            </div>
        </div>
    );
}

export default Navigation;
