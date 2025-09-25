import {
    FaBroom,
    FaUtensils,
    FaShoppingBasket,
    FaSnowflake,
    FaTools,
    FaTshirt,
    FaPaintRoller,
} from "react-icons/fa";

import { SwiperSlide, Swiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import styles from "./Services.module.scss";

import { Link } from "react-router-dom";

const services = [
    {
        id: 1,
        title: "Giúp việc nhà theo giờ",
        icon: <FaBroom />,
        description:
            "Dọn dẹp nhà cửa nhanh chóng, tiện lợi, theo giờ bạn mong muốn.",
    },
    {
        id: 2,
        title: "Nấu ăn gia đình",
        icon: <FaUtensils />,
        description: "Đầu bếp tại gia nấu ăn ngon miệng, thực đơn đa dạng.",
    },
    {
        id: 3,
        title: "Đi chợ",
        icon: <FaShoppingBasket />,
        description: "Mua sắm thực phẩm tươi ngon và giao tận nơi.",
    },
    {
        id: 4,
        title: "Vệ sinh điều hoà",
        icon: <FaSnowflake />,
        description: "Làm sạch và bảo dưỡng điều hòa để vận hành hiệu quả.",
    },
    {
        id: 5,
        title: "Tổng vệ sinh",
        icon: <FaBroom />,
        description:
            "Tổng vệ sinh nhà cửa, văn phòng sau xây dựng hoặc định kỳ.",
    },
    {
        id: 6,
        title: "Sửa chữa điện nước",
        icon: <FaTools />,
        description: "Thợ sửa chuyên nghiệp, xử lý nhanh các sự cố điện nước.",
    },
    {
        id: 7,
        title: "Giặt ủi quần áo",
        icon: <FaTshirt />,
        description: "Giặt, sấy, ủi quần áo gọn gàng, tiết kiệm thời gian.",
    },
    {
        id: 8,
        title: "Dọn dẹp nhà cửa",
        icon: <FaBroom />,
        description: "Vệ sinh định kỳ để không gian luôn gọn gàng, sạch sẽ.",
    },
    {
        id: 9,
        title: "Sơn sửa nhà cửa",
        icon: <FaPaintRoller />,
        description:
            "Tân trang, sơn sửa lại không gian sống theo phong cách bạn muốn.",
    },
];

function Services() {
    return (
        <section className={styles.services}>
            <div className="container">
                <div className={styles.services__inner}>
                    <h2 className="heading2">
                        Tất cả những tiện ích gia đình mà bạn cần
                    </h2>
                    {/* Services List */}
                    <div className={styles.services__list}>
                        <Swiper
                            speed={500}
                            slidesPerView={4}
                            loop={true}
                            pagination={{ clickable: true }}
                            modules={[Pagination, Navigation, Autoplay]}
                            className={styles.mySwiper}
                            spaceBetween={20}
                        >
                            {services.map((service) => (
                                <SwiperSlide key={service.id}>
                                    <article className={styles.services__item}>
                                        <Link
                                            to={service.to}
                                            className={styles.services__icon}
                                        >
                                            {service.icon}
                                        </Link>
                                        <div className={styles.services__info}>
                                            <h3 className="heading3">
                                                {service.title}
                                            </h3>
                                            <p
                                                className={
                                                    styles.services__desc
                                                }
                                            >
                                                {service.description}
                                            </p>
                                        </div>
                                        <div className={styles.services__more}>
                                            <Link
                                                to={service.to}
                                                className={
                                                    styles.services__link
                                                }
                                            >
                                                Tìm hiểu thêm
                                            </Link>
                                        </div>
                                    </article>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;
