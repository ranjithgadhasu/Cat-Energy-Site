import CatBottomImag from "../assets/images/CatBottomImag.png";
import CatMobile from "../assets/images/CatMobile.png";

const ExampleSection = () => {
  return (
    <section className="example-section bg-[#F2F2F2] mt-25">
      <div className="examplecat-bottom max-w-[1220px] mx-auto py-20">
        <h2 className="example-title font-oswald ml-5 text-[60px] mb-14 mt-[-190px]">
          Живой пример
        </h2>

        <div className="example-grid grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div className="example-left">
            <p className="text-[#444] text-[16px] leading-8 max-w-[440px]">
              Борис сбросил 5 кг за 2 месяца, просто заменив свой обычный корм
              на Cat Energy Slim. Отличный результат <br /> без изнуряющих
              тренировок! При этом он не менял своих привычек и по-прежнему спит
              по 16 часов в день.
            </p>
            {/* Stats */}
            <div className="example-stats flex gap-10 mt-14">
              {/* Card 1 */}
              <div className="relative border border-[#CDCDCD] w-[162px] h-[72px] flex items-center justify-center">
                <h3 className="font-oswald text-[30px] uppercase">5 КГ</h3>
                <span className="betweenline-content absolute -bottom-[10px] bg-[#F2F2F2] px-2 text-[12px] text-[#666666]">
                  снижение веса
                </span>
              </div>
              {/* Card 2 */}
              <div className="relative border border-[#CDCDCD] w-[162px] h-[72px] flex items-center justify-center">
                <h3 className="font-oswald text-[30px] uppercase">60 ДНЕЙ</h3>

                <span className="betweenline-content absolute -bottom-[10px] bg-[#F2F2F2] px-2 text-[12px] text-[#666666]">
                  затрачено времени
                </span>
              </div>
            </div>
            <div className="example-cost flex gap-6 mt-12 uppercase font-oswald text-[20px]">
              <span>Затраты на питание:</span>
              <span>15 000 РУБ.</span>
            </div>
          </div>
          {/* Right Image */}
          <div className="example-right relative h-[500px] mt-[-350px]">
            {/* Shadow */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[350px] h-[30px] bg-black/10 blur-xl rounded-full" />
            {/* Cat */}
            <img
              src={CatBottomImag}
              alt=""
              className="example-cat
                absolute
                bottom-0
                left-[260px]
                -translate-x-1/2
                w-[420px]
                z-10
              "
            />
            <img
              src={CatMobile}
              alt=""
              className="example-cattwo
                absolute
                bottom-0
                left-[260px]
                -translate-x-1/2
                w-[420px]
                z-10
              "
            />
            {/* Slider */}
            <div className="shadow-bottom absolute bottom-0 left-0 right-0 flex items-center justify-center gap-8">
              <span className="example-slider font-oswald uppercase">было</span>
              <div className="bordershadow-here w-[250px] h-[8px] bg-[#DCDCDC] rounded-full relative">
                <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-6 h-6 bg-white border-2 border-[#CDCDCD] rounded-full" />
              </div>
              <span className="absolute text-[#68B738] mr-[6px] text-[18px] leading-none">
                •
              </span>
              <span className="font-oswald uppercase">стало</span>
            </div>
            <div className="green-sliderhere flex items-center justify-center gap-6">
              <span className="font-oswald text-[14px] uppercase tracking-wide">
                БЫЛО
              </span>

              <div className="flex items-center w-[160px] h-[18px] bg-white border border-[#CDCDCD] rounded-full px-[3px]">
                <div className="w-[52px] h-[8px] rounded-full bg-[#68B738]"></div>
              </div>

              <span className="font-oswald text-[14px] uppercase tracking-wide">
                СТАЛО
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ExampleSection;
