import styles from "./Action.module.scss";

function Action() {
    return (
        <section className={styles.action}>
            <div className="container">
                <div className={styles.action__inner}>
                    <h2 className={styles.action__heading}>
                        Đăng ký ngay hôm nay
                    </h2>
                    <p className={styles.action__desc}>
                        Bạn đã sẵn sàng trải nghiệm Gọn365 chưa? Bắt đầu ngay
                        với việc đặt lịch đầu tiên của bạn
                    </p>
                    <button className={styles.action__btn}>
                        Trải nghiệm dịch vụ
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Action;
