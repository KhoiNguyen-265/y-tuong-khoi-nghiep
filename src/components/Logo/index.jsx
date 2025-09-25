import { Link } from "react-router-dom";

import styles from "./Logo.module.scss";
import logo from "../../assets/images/logo.jfif";

function Logo() {
    return (
        <Link to="/">
            <img className={styles.logo} src={logo} alt="Gọn365" />
        </Link>
    );
}

export default Logo;
