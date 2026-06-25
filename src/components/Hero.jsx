import { useState } from "react";
import LogoFirst from "../assets/images/LogoFirst.png";
import FrutiImg from "../assets/images/FrutiImg.png";
import CatBgImage from "../assets/images/CatBgImage.png";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <section
      id="home"
      className="layout-hight bg-[#f2f2f2] min-h-screen overflow-hidden"
    >
      <div className="max-w-[1545px] mx-auto relative">
        {/* Navbar */}
        <header className="hero-header absolute top-0 left-27 right-0 z-50 flex items-center justify-between px-14 pt-8">
          <img src={LogoFirst} alt="Logo" className="h-14 object-contain" />
          <nav className="hero-nav">
            <ul className="hero-menu flex gap-12 uppercase text-[16px] tracking-wide">
              <li>
                <a
                  href="#home"
                  className="border-b-2 border-[#e6ece2] pb-1 text-white"
                >
                  Главная
                </a>
              </li>

              <li>
                <a href="#catalog" className="text-white">
                  Каталог продукции
                </a>
              </li>

              <li>
                <a href="#contact" className="text-white">
                  Подбор программы
                </a>
              </li>
            </ul>
          </nav>
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
          {menuOpen && (
            <div className="mobile-menu absolute top-full left-0 w-full bg-white shadow-lg z-50">
              <ul className="flex flex-col">
                <li className="border-b border-gray-200 px-6 py-4 uppercase cursor-pointer" onClick={() => setMenuOpen(false)}>
                 <a
                  href="#home"
                  className="border-b-2 border-[#e6ece2] pb-1 text-black"
                >Главная</a> 
                </li>
                
                <li className="border-b border-gray-200 px-6 py-4 uppercase cursor-pointer" onClick={() => setMenuOpen(false)}>
                 <a href="#catalog" className="text-black">Каталог продукции</a> 
                </li>
               
                <li className="px-6 py-4 uppercase cursor-pointer" onClick={() => setMenuOpen(false)}>
                  <a href="#contact" className="text-black">
                  Подбор программы
                </a>
                </li>
               
              </ul>
            </div>
          )}
        </header>
        {/* Hero Layout */}
        <div className="hero-layout relative grid lg:grid-cols-2 w-[1600px] min-h-[750px]">
          {/* Left Side */}
          <div className="hero-left flex flex-col justify-center pl-20 left-40 relative z-40">
            <h1 className="hero-title  font-oswald w-[514px] text-[50px] leading-[1.1] font-medium text-black">
              Функциональное
              <br />
              питание для котов
            </h1>
            <p className="hero-subtitle mt-8 uppercase text-[18px] text-[#000000]">
              Занялся собой? Займись котом!
            </p>
            <button className="hero-btn bg-[#68B738] mt-12 hover:bg-[#5ca332] transition-all text-white uppercase px-8 py-4 text-[16px] w-fit">
              подобрать программу
            </button>
          </div>
          {/* Right Side */}
          <div className="hero-right relative bg-[#68B738] overflow-hidden">
            <img
              src={CatBgImage}
              alt="Cat"
              className="cat-banner absolute inset-0 w-full h-full object-cover opacity-100"
            />
          </div>

          {/* Product Image - OUTSIDE GRID COLUMNS */}
          <img
            src={FrutiImg}
            alt="Product"
            className="hero-product
              absolute
              top-[200px]
              left-[55%]
              -translate-x-1/2
              w-[520px]
              h-[499px]
              z-30
              rotate-[-12deg]
              drop-shadow-[0_40px_30px_rgba(0,0,0,0.35)]
            "
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
