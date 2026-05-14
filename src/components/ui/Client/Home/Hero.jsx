import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { Link } from "react-router-dom";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const HomeHero = () => {
  const slides = [
    {
      id: 1,
      title: "আধুনিক কৃষি যন্ত্রপাতিতে ২০% ছাড়!",
      subtitle: "সাশ্রয়ী মূল্যে সেরা মানের গার্ডেনিং টুলস কিনুন এখনই।",
      image:
        "https://images.unsplash.com/photo-1589923188900-85dae523342b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      cta: "কিনুন এখনই",
      link: "/products?category=tools",
    },
    {
      id: 2,
      title: "উন্নত মানের হাইব্রিড বীজ",
      subtitle: "বেশি ফলন আর বেশি লাভের নিশ্চয়তা দিচ্ছে কৃষিবাজার।",
      image:
        "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      cta: "বীজ দেখুন",
      link: "/products?category=seeds",
    },
    {
      id: 3,
      title: "ছাদ বাগানীদের জন্য বিশেষ সার",
      subtitle: "গাছের সঠিক পুষ্টির জন্য বেছে নিন আমাদের জৈব সার।",
      image:
        "https://thf.bing.com/th/id/OIP.UR7gKp-B5rAjWQ3EybKt6AHaEK?w=329&h=185&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3",
      cta: "অফার দেখুন",
      link: "/products?category=fertilizer",
    },
  ];

  return (
    <section className="home-hero-section py-4">
      {" "}
      {/* py-4 দিয়ে উপরে নিচে একটু গ্যাপ দিলেন */}
      <div className="container">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          className="hero-swiper rounded-4 overflow-hidden shadow-lg"
          /* rounded-4 দিলে কোণাগুলো গোল হয়ে সুন্দর দেখাবে */
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                className="hero-slide-item"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.image})`,
                }}
              >
                <div className="text-center">
                  <div className="hero-content">
                    <span className="hero-badge">নতুন অফার!</span>
                    <h1 className="hero-title">{slide.title}</h1>
                    <p className="hero-subtitle text-white">{slide.subtitle}</p>
                    <Link to={slide.link} className="btn-primary-kb">
                      {slide.cta}
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default HomeHero;
