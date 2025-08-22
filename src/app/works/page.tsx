"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger, SplitText);

const works = [
  {
    name: "Aurora Vision",
    slug: "aurora-vision",
    img: "https://images.unsplash.com/photo-1510987836583-e3fb9586c7b3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "UI/UX Design",
    year: "2024"
  },
  {
    name: "Nebula Studio",
    slug: "nebula-studio",
    img: "https://images.unsplash.com/photo-1518343265568-51eec52d40da?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Web Development",
    year: "2024"
  },
  {
    name: "Eclipse Design",
    slug: "eclipse-design",
    img: "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Brand Identity",
    year: "2023"
  },
  {
    name: "Zenith Labs",
    slug: "zenith-labs",
    img: "https://images.unsplash.com/photo-1494587351196-bbf5f29cff42?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Mobile App",
    year: "2023"
  },
  {
    name: "Lumos Creative",
    slug: "lumos-creative",
    img: "https://images.unsplash.com/photo-1501471984908-815b996862f4?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "E-commerce",
    year: "2023"
  },
];


const Page = () => {
  const router = useRouter();

  useEffect(() => {
    (gsap.utils.toArray(".work-item") as Element[]).forEach((item) => {
      const name = item.querySelector(".work-item-name h1");
      const img = item.querySelector(".work-item-img");
      if (!name) return;

      // @ts-ignore
      const split = SplitText.create(name, { type: "chars", mask: "chars" });

      gsap.set(split.chars, {
        y: "125%",
      });

      split.chars.forEach((chars, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: `top+=${index * 25 - 350} top`,
          end: `top+=${index * 25 - 350} top`,
          scrub: 1,
          animation: gsap.fromTo(
            chars,
            {
              y: "125%",
            },
            {
              y: 0,
              ease: "none",
            }
          ),
        });
      });

      ScrollTrigger.create({
        trigger: item,
        start: "top bottom",
        end: "top top",
        scrub: 0.5,
        animation: gsap.fromTo(
          img,
          {
            clipPath: "polygon(25% 25%, 75% 40%, 100% 100%, 0% 100%)",
          },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            ease: "none",
          }
        ),
      });

      ScrollTrigger.create({
        trigger: item,
        start: "bottom bottom",
        end: "bottom top",
        scrub: 0.5,
        animation: gsap.fromTo(
          img,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 75% 60%, 25% 75%)",
            ease: "none",
          }
        ),
      });
    });
  }, []);

  const handleWorkClick = (slug: string) => {
    router.push(`/works/${slug}`);
  };

  return (
    <>
      {works.map((work, idx) => (
        <div
          key={idx}
          className="work-item min-h-screen w-full relative overflow-hidden cursor-pointer group"
          onClick={() => handleWorkClick(work.slug)}
        >
          <div
            className="work-item-img absolute w-full h-full will-change-[clip-path] group-hover:scale-105 transition-transform duration-700"
            style={{
              clipPath: "polygon(25% 25%, 75% 40%, 100% 100%, 0% 100%)",
            }}
          >
            <img
              className="w-full h-full object-cover"
              src={work.img}
              alt={work.name}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
          </div>
          
          <div className="work-item-name absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full z-[1]">
            <div className="text-center">
              <h1 className="uppercase font-semibold leading-[1] will-change-transform text-[1.5rem] xs:text-[2rem] sm:text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] text-white drop-shadow-lg group-hover:scale-105 transition-transform duration-500 px-3 sm:px-4">
                {work.name}
              </h1>
              <div className="mt-3 sm:mt-4 opacity-0 max-[1025px]:opacity-100 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-white/80 text-sm sm:text-base md:text-lg mb-1 sm:mb-2">{work.category}</p>
                <p className="text-white/60 text-xs sm:text-sm mb-2 sm:mb-3">{work.year}</p>
                <div className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/20 backdrop-blur rounded-full text-white text-xs sm:text-sm">
                  <span>View Project</span>
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Page;
