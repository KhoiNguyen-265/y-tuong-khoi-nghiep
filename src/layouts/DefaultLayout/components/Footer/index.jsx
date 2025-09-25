import styles from "./Footer.module.scss";

import Logo from "../../../../components/Logo";
import { Link } from "react-router-dom";

function Footer() {
    const footerData = [
        {
            title: "Công ty",
            links: [
                { name: "Giới thiệu", to: "/about" },
                { name: "bRewards", to: "/brewards" },
                { name: "bPay", to: "/bpay" },
                { name: "Tuyển dụng", to: "/career" },
                { name: "Chi nhánh", to: "/branch" },
                { name: "Kinh nghiệm hay", to: "/experience" },
                { name: "Khuyến mãi", to: "/promotion" },
                { name: "Điều khoản sử dụng", to: "/terms" },
                { name: "Chính sách bảo mật", to: "/privacy" },
                { name: "Câu chuyện người giúp việc", to: "/stories" },
            ],
        },
        {
            title: "Dịch vụ",
            links: [
                { name: "Giúp việc nhà theo giờ", to: "/services/hourly-maid" },
                { name: "Đi chợ", to: "/services/shopping" },
                { name: "Chăm sóc người bệnh", to: "/services/care-patient" },
                { name: "Chăm sóc người cao tuổi", to: "/services/care-elder" },
                { name: "Tổng vệ sinh", to: "/services/cleaning" },
                { name: "Vệ sinh máy lạnh", to: "/services/ac-cleaning" },
                { name: "Nấu ăn gia đình", to: "/services/cooking" },
                { name: "Giặt ủi", to: "/services/laundry" },
                {
                    name: "Gọn365 cho doanh nghiệp",
                    to: "/services/enterprise",
                },
                { name: "Dọn dẹp buồng phòng", to: "/services/room-cleaning" },
                { name: "Khử khuẩn", to: "/services/disinfection" },
                { name: "Giặt ghế sofa", to: "/services/sofa-cleaning" },
                { name: "Giặt rèm", to: "/services/curtain-cleaning" },
                { name: "Giặt nệm", to: "/services/mattress-cleaning" },
                { name: "Giặt thảm", to: "/services/carpet-cleaning" },
            ],
        },
    ];
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footer__inner}>
                    {/* Column 1 */}
                    <div className={styles.footer__column}>
                        <Logo />
                        <p className={styles.footer__desc}>
                            Ý tưởng Khởi nghiệp sinh viên HUMG 2025
                        </p>
                        <p className={styles.footer__desc}>
                            Gọn365 - Nhà sạch Tâm an
                        </p>
                        <div className={styles.team}>
                            <h3>Thành viên: </h3>
                            <ul className={styles.members}>
                                <li className={styles.member}>Lê Thị Hải</li>
                                <li className={styles.member}>Lê Ngọc Hải</li>
                                <li className={styles.member}>
                                    Phạm Mai Phương
                                </li>
                                <li className={styles.member}>
                                    Nguyễn Thị Diệu Anh
                                </li>
                                <li className={styles.member}>
                                    Nguyễn Tiến Khởi
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Column 2 3 */}
                    <div className={styles.footer__columnWrapper}>
                        {footerData.map((section, id) => (
                            <div key={id} className={styles.footer__column}>
                                <h3 className={styles.footer__title}>
                                    {section.title}
                                </h3>
                                <ul>
                                    {section.links.map((link, id) => (
                                        <li key={id}>
                                            <Link
                                                className={styles.footer__link}
                                                to={link.to}
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <div className={styles.footer__copyright}>
                    <p>© 2025 Light Media All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
