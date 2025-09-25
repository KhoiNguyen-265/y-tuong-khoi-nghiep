import { Clock, DollarSign, Layers, Shield } from "lucide-react";

import styles from "./Features.module.scss";

const features = [
    {
        icon: <Clock />,
        title: "Đặt lịch nhanh chóng",
        desc: "Thao tác 60 giây trên ứng dụng, có ngay người nhận việc sau 60 phút.",
    },
    {
        icon: <DollarSign />,
        title: "Giá cả rõ ràng",
        desc: "Giá dịch vụ được hiển thị rõ ràng trên ứng dụng. Bạn không phải trả thêm bất kỳ khoản chi phí nào.",
    },
    {
        icon: <Layers />,
        title: "Đa dạng dịch vụ",
        desc: "Với nhiều tiện ích, Gọn365 sẵn sàng hỗ trợ mọi nhu cầu việc nhà.",
    },
    {
        icon: <Shield />,
        title: "An toàn tối đa",
        desc: "Người làm uy tín, luôn có hồ sơ lý lịch rõ ràng và được Công ty giám sát trong suốt quá trình làm việc.",
    },
];

function Features() {
    return (
        <section className={styles.features}>
            <div className="container">
                <div className={styles.features__inner}>
                    <h2 className="heading2">An tâm với lựa chọn của bạn</h2>
                    <div className={styles.features__list}>
                        {features.map((feature, index) => (
                            <article
                                key={index}
                                className={styles.features__item}
                            >
                                <div className={styles.features__icon}>
                                    {feature.icon}
                                </div>
                                <h3 className="heading3">{feature.title}</h3>
                                <p className={styles.features__desc}>
                                    {feature.desc}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Features;
