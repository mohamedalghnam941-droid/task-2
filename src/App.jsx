import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation"; 

export default function App() {
  const photos = [
    "/images/photo1.jpg.jpeg",
    "/images/photo2.jpg.jpeg",
    "/images/photo3.jpg.jpeg",
    "/images/photo4.jpg.jpg",
    "/images/photo5.jpg.jpeg",
    "/images/photo6.jpg.jpeg",
    "/images/photo7.jpg.jpg",
    "/images/photo8.jpg.jpg",
    "/images/photo9.jpg.jpeg",
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div style={{ width: "100%", maxWidth: "1200px" }}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={3}
          style={{ width: "100%", padding: "20px 0" }} 
        >
          {photos.map((src, index) => (
            <SwiperSlide key={index}>
              <div style={{ width: "100%", height: "250px" }}>
                <img
                  src={src}
                  alt={`Slide ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "12px",
                    boxShadow: "0 4px 10px rgba(252, 252, 252, 0.4)",
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
