'use client'

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function PricingSlider() {
  return (
    <section id="project" className="py-12">

      <div className="w-full relative">
        <Swiper
          className="centered-slide-carousel"
          modules={[Pagination]}
          centeredSlides={true}
          loop={true}
          spaceBetween={30}
          slideToClickedSlide={false}
          pagination={{ clickable: true }}
          breakpoints={{
            1920: { slidesPerView: 4, spaceBetween: 30 },
            1028: { slidesPerView: 2, spaceBetween: 10 },
            990: { slidesPerView: 1, spaceBetween: 0 },
          }}
        >
          <SwiperSlide>
            <div className="h-96 sm:h-80 p-5 mt-5 mx-2 mb-10 space-y-6 border shadow-md rounded-2xl">
              <h1 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-left">
                Bảo vệ tòa nhà, chung cư
              </h1>
              <p className="text-gray-600 text-md dark:text-gray-400">
                Đảm bảo an ninh, kiểm soát ra vào, tuần tra giám sát 24/7, phòng ngừa và xử lý các sự cố an ninh tại các khu dân cư và thương mại.
              </p>

              <div className="w-full border border-gray-300 dark:border-gray-500" />
              <p className="font-normal text-gray-500 dark:text-gray-400 text-md">

                <h2 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Dịch vụ bao gồm:</h2>
                <ul class="space-y-1 text-gray-500 list-inside dark:text-gray-400">
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Hỗ trợ cư dân trong các tình huống khẩn cấp như cháy nổ, mất điện.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Phối hợp với ban quản lý để xử lý các sự cố phát sinh.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Giám sát camera an ninh 24/7.
                  </li>
                </ul>

              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-96 sm:h-80 p-5 mt-5 mx-2 mb-10 space-y-6 border shadow-md rounded-2xl">
              <h1 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-left">
                Bảo vệ nhà máy, khu công nghiệp
              </h1>
              <p className="text-gray-600 text-md dark:text-gray-400">
                Giám sát tài sản, kiểm soát hàng hóa, quản lý nhân sự ra vào, phòng chống trộm cắp và các hành vi phá hoại, đảm bảo an toàn sản xuất và kinh doanh.
              </p>

              <div className="w-full border border-gray-300 dark:border-gray-500" />

              <p className="font-normal text-gray-500 dark:text-gray-400 text-md">
                <h2 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Dịch vụ bao gồm:</h2>
                <ul class="space-y-1 text-gray-500 list-inside dark:text-gray-400">
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Tuần tra khu vực sản xuất, kho bãi, cổng ra vào.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Phòng chống trộm cắp, phá hoại tài sản.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Hỗ trợ xử lý các tình huống khẩn cấp như tai nạn lao động, cháy nổ.
                  </li>
                </ul>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-96 sm:h-80 p-5 mt-5 mx-2 mb-10 space-y-6 border shadow-md rounded-2xl">
              <h1 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-left">
                Bảo vệ sự kiện, hội nghị
              </h1>
              <p className="text-gray-600 text-md dark:text-gray-400">
                Duy trì trật tự, kiểm soát đám đông, bảo vệ an toàn cho khách mời và tài sản tại các sự kiện quy mô lớn và nhỏ.
              </p>

              <div className="w-full border border-gray-300 dark:border-gray-500" />

              <p className="font-normal text-gray-500 dark:text-gray-400 text-md">
                <h2 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Dịch vụ bao gồm:</h2>
                <ul class="space-y-1 text-gray-500 list-inside dark:text-gray-400">
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Kiểm soát lối vào, phân luồng khách mời.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Giám sát an ninh tổng thể bằng camera và nhân sự.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Phản ứng nhanh với các tình huống bất thường như chen lấn, gây rối.
                  </li>
                </ul>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-96 sm:h-80 p-5 mt-5 mx-2 mb-10 space-y-6 border shadow-md rounded-2xl">
              <h1 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-left">
                Bảo vệ yếu nhân, vận chuyển tài sản
              </h1>
              <p className="text-gray-600 text-md dark:text-gray-400">
                Cung cấp dịch vụ bảo vệ cá nhân chuyên nghiệp cho các yếu nhân, đảm bảo an toàn tuyệt đối trong quá trình di chuyển và vận chuyển các tài sản có giá trị cao.
              </p>

              <div className="w-full border border-gray-300 dark:border-gray-500" />

              <p className="font-normal text-gray-500 dark:text-gray-400 text-md">
                <h2 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Dịch vụ bao gồm:</h2>
                <ul class="space-y-1 text-gray-500 list-inside dark:text-gray-400">
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Lên kế hoạch di chuyển an toàn, có phương án dự phòng.
                  </li>
                  <li class="items-center hidden sm:flex">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Bảo vệ tài sản có giá trị cao trong quá trình vận chuyển.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Phối hợp với lực lượng chức năng khi cần thiết.
                  </li>
                </ul>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-96 sm:h-80 p-5 mt-5 mx-2 mb-10 space-y-6 border shadow-md rounded-2xl">
              <h1 className="text-xl font-bold text-center text-teal-600 dark:text-teal-300 md:text-2xl sm:text-left">
                Tư vấn giải pháp an ninh toàn diện
              </h1>
              <p className="text-gray-600 text-md dark:text-gray-400">
                Phân tích, đánh giá rủi ro và thiết kế các hệ thống an ninh tích hợp, bao gồm cả giải pháp công nghệ và nhân sự, nhằm tối ưu hóa hiệu quả bảo vệ cho khách hàng.
              </p>

              <div className="w-full border border-gray-300 dark:border-gray-500" />

              <p className="font-normal text-gray-500 dark:text-gray-400 text-md">
                <h2 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Dịch vụ bao gồm:</h2>
                <ul class="space-y-1 text-gray-500 list-inside dark:text-gray-400">
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Khảo sát thực tế và đánh giá rủi ro an ninh.
                  </li>
                  <li class="flex items-center">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Thiết kế hệ thống camera, báo động, kiểm soát ra vào.
                  </li>
                  <li class="items-center hidden sm:flex">
                    <svg class="w-3.5 h-3.5 me-2 text-green-500 dark:text-green-400 flex-shrink-0 flex-grow-0 mx-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                    </svg>
                    Tư vấn bố trí nhân sự bảo vệ phù hợp với từng khu vực.
                  </li>
                </ul>
              </p>
            </div>
          </SwiperSlide>

        </Swiper>
      </div>
    </section>
  );
}
