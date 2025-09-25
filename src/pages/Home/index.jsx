import SlideShow from "../../components/SlideShow";
import Services from "./components/Services";
import Features from "./components/Features";
import Process from "./components/Process";
import Action from "../../components/Action";
import FAQ from "../../components/FrequentlyAskedQuestions";

function Home() {
    const homeFaqs = [
        {
            question: "Ứng dụng bTaskee đang được triển khai ở đâu?",
            answer: "Hiện tại, ứng dụng bTaskee đã được triển khai tại hơn 20 tỉnh thành trên toàn quốc. Trong thời gian tới, bTaskee sẽ tiếp tục mở rộng hoạt động đến nhiều thành phố khác trong thời gian sớm nhất.",
        },
        {
            question:
                "Mình muốn sử dụng thử dịch vụ của bTaskee nhưng phân vân về chất lượng dịch vụ có tốt hay không?",
            answer: "CTV giúp việc nhà thuộc bTaskee có kinh nghiệm dọn dẹp nhà ít nhất 01 năm và có đầy đủ giấy tờ, hồ sơ. Lao động sẽ được phỏng vấn, kiểm tra kiến thức và thử việc trước khi trở thành cộng tác viên chính thức. Bạn hãy yên tâm về chất lượng dịch vụ.",
        },
        {
            question:
                "Khi đăng công việc lên ứng dụng thì phải mất bao lâu mới có người nhận việc?",
            answer: "Các chị CTV giúp việc của bTaskee sẽ chủ động nhận việc trong vòng một tiếng kể từ khi bạn đăng việc hoàn tất. Đối với các ngày Lễ hoặc Giờ cao điểm, vì nhu cầu dọn dẹp sẽ tăng, bạn nên đăng việc trước một ngày để đảm bảo luôn có người dọn dẹp.",
        },
        {
            question: "Làm sao nhận dạng người giúp việc?",
            answer: "bTaskee có chụp hình cho người nhận việc khi đăng ký sử dụng ứng dụng. Hình của người giúp việc sẽ được hiển thị trên ứng dụng. Trên ứng dụng bTaskee sẽ hiển thị hình ảnh của CTV giúp việc nhận việc bạn đã đăng. Bạn có thể quét mã QR code của CTV để xác định, nhận dạng CTV đến làm việc với tính năng quét mã QR code trên ứng dụng bTaskee.",
        },
        {
            question:
                "Vào ngày Lễ, Tết, người giúp việc có đến dọn dẹp nhà không?",
            answer: "bTaskee hoạt động xuyên suốt tất cả các ngày trong tuần và lễ Tết nên bạn hoàn toàn có thể đặt dịch vụ vào những ngày này. Để đảm bảo luôn có người nhận công việc của bạn vào cuối tuần, lễ Tết, bTaskee khuyến khích bạn nên đặt lịch sớm từ 1 – 2 ngày.",
        },
        {
            question:
                "Làm thể nào để sử dụng dịch vụ trên Ứng dụng một cách hoàn hảo?",
            answer: "Hiện tại, ứng dụng bTaskee đã được triển khai tại hơn 20 tỉnh thành trên toàn quốc. Trong thời gian tới, bTaskee sẽ tiếp tục mở rộng hoạt động đến nhiều thành phố khác trong thời gian sớm nhất.",
        },
    ];

    return (
        <>
            <SlideShow />
            <Services />
            <Features />
            <Process />
            <Action />
            <FAQ data={homeFaqs} />
        </>
    );
}

export default Home;
