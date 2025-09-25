import { CirclePlus, CircleMinus } from "lucide-react";

import styles from "./FAQ.module.scss";
import { useState } from "react";

function FAQ({ title = "Câu hỏi thường gặp", data = [] }) {
    const [activeIndex, setActiveIndex] = useState("");

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? "" : index);
    };

    return (
        <section className={styles.faq}>
            <div className="container">
                <div className={styles.faq__inner}>
                    <h2 className="heading2">{title}</h2>

                    {/* FAQ list */}
                    <div className={styles.faq__list}>
                        {data.map((item, index) => (
                            <div key={index} className={styles.faq__item}>
                                {/* Question */}
                                <div
                                    className={`${styles.faq__question} ${
                                        activeIndex === index
                                            ? styles.active
                                            : ""
                                    }`}
                                    onClick={() => toggleFAQ(index)}
                                >
                                    <h3
                                        className={`heading3 ${styles.faq__title}`}
                                    >
                                        {`${index + 1}. ${item.question}`}
                                    </h3>
                                    <div className={styles.faq__btn}>
                                        {activeIndex === index ? (
                                            <CircleMinus size={36} />
                                        ) : (
                                            <CirclePlus size={36} />
                                        )}
                                    </div>
                                </div>

                                {/* Answer */}
                                <div
                                    className={`${styles.faq__answer} ${
                                        activeIndex === index
                                            ? styles.faq__answerActive
                                            : ""
                                    }`}
                                >
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FAQ;
