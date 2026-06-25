import CatOne from "../assets/images/CatOne.png";
import CatTwo from "../assets/images/CatTwo.png";

const Programs = () => {
  return (
    <section className="programs-section bg-white py-20">
      <div className="programs-container max-w-[1200px] mx-auto px-4">
        <div className="programs-grid grid lg:grid-cols-2 gap-30">
          {/* Card 1 */}
          <div className="program-card  bg-[#F2F2F2] py-10 px-8 w-[570px]  min-h-[374px]">
            {/* Header */}
            <div className="program-header flex items-center gap-8">
              <div className="program-icon w-[100px] h-[100px] rounded-full flex items-center justify-center">
                <img
                  src={CatOne}
                  alt="Slim"
                  className="program-imageicon w-[90px] h-[90px] object-contain"
                />
              </div>
              <h3 className="program-title font-oswald text-[36px] uppercase text-black">
                Похудение
              </h3>
            </div>

            {/* Description */}
            <p className="program-desc mt-10 text-[18px] leading-[32px] text-[#000000]">
              Ваш кот весит больше собаки и почти утратил способность
              лазить по деревьям? Пора на диету! Cat Energy Slim поможет
              вашему питомцу сбросить лишний вес.
            </p>
            {/* Divider */}
            <div className="mt-8 border-b border-[#D9D9D9]" />
            {/* Link */}
            <button className="program-btn mt-5 flex items-center gap-6 font-oswald uppercase text-[22px] text-[#000000]">
              Каталог Slim
              <span className="text-[30px] text-[#000000]">→</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="program-card bg-[#F2F2F2] px-12 py-10 min-h-[370px]">
            {/* Header */}
            <div className="program-header flex items-center gap-8">
              <div className="program-icon w-[100px] h-[100px] rounded-full flex items-center justify-center">
                <img
                  src={CatTwo}
                  alt="Pro"
                  className="program-imageicontwo w-[110px] h-[80px] object-contain"
                />
              </div>
              <h3 className="program-title font-oswald text-[36px] uppercase text-black">
                Набор массы
              </h3>
            </div>

            {/* Description */}
            <p className="program-desc mt-10 text-[18px] leading-[32px] text-[#000000]">
              Заработать авторитет среди дворовых котов и даже собак?
              Серия Cat Energy Pro поможет вашему коту нарастить
              необходимые мышцы!
            </p>
            {/* Divider */}
            <div className="mt-8 border-b border-[#D9D9D9]" />
            {/* Link */}
            <button className="program-btn mt-5 flex items-center gap-6 font-oswald uppercase text-[22px] text-[#000000]">
              Каталог Pro
              <span className="text-[30px] text-[#000000]">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;