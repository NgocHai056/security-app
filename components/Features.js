import ServiceCard from "./ServiceCard";

export default function Features() {
  return (
    <section id="about-us" className="py-12">
      <div className="max-w-xl px-4 py-12 mx-auto sm:px-6 lg:max-w-6xl lg:px-8">
        <h1 className="mb-8 text-2xl font-bold tracking-normal text-center text-gray-800 md:leading-tight md:tracking-normal dark:text-gray-200 md:text-4xl">
          Tầm nhìn -  {" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r dark:bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 dark:from-indigo-400 dark:via-fuchsia-400 dark:to-rose-400">
            Sứ mệnh
          </span>{" "}
          - Giá trị cốt lõi
        </h1>        
       
       <div className="grid grid-cols-1 gap-8 mt-10 lg:grid-cols-3">          
          <div className="col-span-1 p-4 border rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-center">
              Tầm nhìn
            </h3>
            <p className="text-gray-600 text-md dark:text-gray-400">
              <b>ZenP Security</b> hướng đến mục tiêu trở thành doanh nghiệp bảo vệ tiên phong tại Việt Nam, thiết lập chuẩn mực mới về an ninh hài hòa và nhân văn. "An ninh hài hòa và nhân văn" thể hiện sự cân bằng giữa việc áp dụng các biện pháp an ninh nghiêm ngặt với việc duy trì sự thoải mái, thân thiện và tôn trọng quyền con người.
            </p>           
          </div>
          <div className="col-span-1 p-4 border rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-center">
              Sứ mệnh
            </h3>
            <p className="text-gray-600 text-md dark:text-gray-400">
              Sứ mệnh của <b>ZenP Security</b> là mang đến sự an toàn tuyệt đối, đồng thời nuôi dưỡng sự bình an cho khách hàng và cộng đồng. Chúng tôi tin rằng an toàn không chỉ là không có mối đe dọa, mà còn là cảm giác yên tâm, thư thái trong mọi hoạt động.
            </p>   
           
          </div>
          <div className="col-span-1 p-4 border rounded-lg shadow-md">
           <h3 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-center">
              Giá trị cốt lõi
            </h3>
            <p className="text-gray-600 text-md dark:text-gray-400">
              Giữ vững môi trường sống an toàn, hài hòa. <b>ZenP Security</b> cam kết tạo dựng và duy trì một không gian sống, làm việc an toàn, không xung đột.
              <br></br>
              Nghiệp vụ vững vàng, kỷ luật cao. <b>ZenP Security</b> đề cao sự chuyên nghiệp trong từng hành động, từ việc tuân thủ quy trình đến thái độ phục vụ khách hàng.
            </p>   
          </div>
        </div>
      </div>
    </section>
  );
}
