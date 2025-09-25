import { Link } from "react-router-dom";
import { useRef } from "react";

import { SwiperSlide, Swiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import { ChevronLeft, ChevronRight } from "lucide-react";

import slideshow__img01 from "../../assets/images/slideshow__img-01.jpg";
import styles from "./SlideShow.module.scss";

function SlideShow() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <section className={styles.slider}>
            <Swiper
                speed={1000}
                slidesPerView={1}
                loop={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                modules={[Pagination, Navigation, Autoplay]}
                className={styles.mySwiper}
                onBeforeInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                }}
            >
                <SwiperSlide>
                    <Link to="/">
                        <img
                            className={styles.slideshow__img}
                            src={slideshow__img01}
                            alt="banner1"
                        />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to="/">
                        <img
                            className={styles.slideshow__img}
                            src={slideshow__img01}
                            alt="banner2"
                        />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to="/">
                        <img
                            className={styles.slideshow__img}
                            src={slideshow__img01}
                            alt="banner3"
                        />
                    </Link>
                </SwiperSlide>

                {/* Nút điều hướng */}
                <button
                    ref={prevRef}
                    className={`${styles.btn} ${styles.prev}`}
                >
                    <ChevronLeft size={56} color=" #08A045" />
                </button>
                <button
                    ref={nextRef}
                    className={`${styles.btn} ${styles.next}`}
                >
                    <ChevronRight size={56} color=" #08A045" />
                </button>
            </Swiper>
        </section>
    );
}

export default SlideShow;
