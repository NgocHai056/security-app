import Head from "next/head";
import Link from "next/link";
import { NextSeo } from "next-seo";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sponsors from "../components/Sponsors";
import Pricing from "../components/Pricing";
import Features from "../components/Features";
import PricingSlider from "../components/Project";



export default function Home() {
  return (
    <div className="bg-white dark:bg-black">
      <NextSeo
        title="ZenPSecurity"
        description="ZenPSecurity – where darkness meets the web."
        canonical="https://ZenPSecurity.vercel.app/"
        openGraph={{
          url: "https://ZenPSecurity.vercel.app/",
          title: "ZenPSecurity",
          description: "ZenPSecurity – where darkness meets the web.",
          images: [
            {
              url: "blob:https://og-playground.vercel.app/8baff750-c782-4a04-b198-7ee3dd1e1974",
            },
          ],
          site_name: "ZenPSecurity",
        }}
        twitter={{
          handle: "@saurishhh",
          site: "https://ZenPSecurity.vercel.app/",
          cardType: "summary_large_image",
        }}
      />
      <Head>
        <link rel="icon" href="/shield.png" />
      </Head>
      <Header />
      <section className="relative">
        <div className="px-4 pt-10 mx-auto max-w-7xl md:pt-16">
          <div className="w-full pb-5 mx-auto text-center md:w-11/12">
            <h1 className="mb-3 text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100 md:text-6xl">
              CÔNG TY CỔ PHẦN DỊCH VỤ BẢO VỆ
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r dark:bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-pink-500 dark:via-purple-400 dark:to-indigo-500">
                "ZenP – Zen for Peace, Zen for Protection"
              </span>
            </h1>
            <p className="max-w-xl pt-5 mx-auto text-lg text-gray-600 dark:text-gray-400 md:text-lg">
              Trong bối cảnh xã hội ngày càng phát triển, nhu cầu về an ninh và an toàn trở thành một yếu tố thiết yếu, không chỉ đối với cá nhân mà còn đối với các tổ chức, doanh nghiệp và cộng đồng.
              <br></br>
              Chúng tôi tin rằng, với năng lực và tâm huyết của mình,               <span className="text-transparent bg-clip-text bg-gradient-to-r dark:bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-pink-500 dark:via-purple-400 dark:to-indigo-500">
                ZenP Security</span> sẽ là đối tác lý tưởng, mang lại giá trị vượt trội cho Quý Khách hàng và Đối tác.
            </p>
          </div>

          <Features />

          <div className="relative w-full py-10 mx-auto text-center md:py-32 md:my-12 md:w-10/12">
            <div className="relative z-10">
              <img
                className="transition duration-700 shadow-xl rounded-xl ring-1 ring-black ring-opacity-5 hover:transform hover:scale-105"
                src="/images/security-guard-with-camera-screens.jpg"
                alt="About Us Image"
              />
            </div>
            <p className="z-10 my-8 text-sm font-medium text-gray-500">
              "ZenP – Zen for Peace, Zen for Protection"
            </p>
          </div>
        </div>
        {/* <div
          style={{ backgroundImage: "url(/images/blur.png)" }}
          className="absolute inset-0 w-full h-full bg-bottom bg-no-repeat bg-cover -z-1"
        /> */}
      </section>


      
      <PricingSlider />
      <Footer />
    </div >
  );
}
