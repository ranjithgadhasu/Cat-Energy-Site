import FooterLogo  from "../assets/icons/FooterLogo.png";
import FooterOne from "../assets/icons/FooterOne.png";
import FooterInsta from "../assets/icons/FooterInsta.png";
import FooterFace from "../assets/icons/FooterFace.png";

const Footer = () => {
  return (
    <footer className="footer-wrapper bg-[#F2F2F2] py-8">
      <div className="footer-container max-w-[1220px] mx-auto px-5">
        <div className="footer-content flex items-center justify-between">

          {/* Left */}
          <div className="footer-logo">
            <h2 className="text-[36px] uppercase text-black font-semibold">
              CAT <span className="font-normal">ENERGY</span>
            </h2>
          </div>
          {/* Center */}
          <div className="footer-social flex items-center gap-8 text-[#666666]">
            <img src={FooterOne} alt="" />
            <img src={FooterInsta} alt="" />
            <img src={FooterFace} alt="" />
          </div>
          {/* Right */}
          <div className="footer-academy flex items-center gap-5">
            <span className="text-[20px] text-[#444444]">
              HTML Academy
            </span>
            <img
              src={FooterLogo}
              alt="HTML Academy"
              className="w-10 h-10 object-contain"
            />
          </div>

        </div>
      </div>
    </footer>
  );
};
export default Footer;