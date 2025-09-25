import { Smartphone, Scroll, ClipboardList, CheckCircle2 } from "lucide-react";
import styles from "./Process.module.scss";

const steps = [
    {
        icon: <Smartphone size={80} />,
        title: "Chọn dịch vụ",
        desc: "Chọn dịch vụ bạn mong muốn. Chúng tôi có rất nhiều dịch vụ cho bạn lựa chọn.",
    },
    {
        icon: <Scroll size={80} />,
        title: "Chọn thời gian và địa điểm",
        desc: "Xác định ngày, giờ và địa điểm để đặt dịch vụ Gọn365 trong vòng chưa đầy 60 giây. Bạn có thể tùy chọn số lần sử dụng theo nhu cầu.",
    },
    {
        icon: <ClipboardList size={80} />,
        title: "Tiến hành công việc",
        desc: "Người giúp việc gia đình/đối tác sẽ xác nhận đến nhà bạn như đã hẹn và thực hiện nhiệm vụ. Chất lượng, sự chuyên nghiệp luôn được đảm bảo 100%.",
    },
    {
        icon: <CheckCircle2 size={80} />,
        title: "Đánh giá và xếp hạng",
        desc: "Bạn có thể đánh giá người làm, chất lượng dịch vụ ngay trên ứng dụng hoặc website",
    },
];

function Process() {
    return (
        <section className={styles.process}>
            <div className="container">
                <div className={styles.process__inner}>
                    <h2 className="heading2">Quy trình sử dụng dịch vụ</h2>
                    <div className={styles.process__list}>
                        {steps.map((step, index) => (
                            <article
                                key={index}
                                className={styles.process__item}
                            >
                                <div className={styles.process__icon}>
                                    {step.icon}
                                </div>
                                <div className={styles.process__info}>
                                    <h3 className="heading3">{step.title}</h3>
                                    <p className={styles.process__desc}>
                                        {step.desc}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Process;
