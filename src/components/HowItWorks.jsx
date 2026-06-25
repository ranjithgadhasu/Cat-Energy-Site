import GroupOne from "../assets/images/GroupOne.png";
import GroupTwo from "../assets/images/GroupTwo.png";
import GroupThree from "../assets/images/GroupThree.png";
import GroupFour from "../assets/images/GroupFour.png";



const steps = [
  {
    number: "1",
    icon: GroupOne,
    text: "Функциональное питание содержит только полезные питательные вещества."
  },
  {
    number: "2",
    icon: GroupTwo,
    text: "Выпускается в виде порошка, который нужно лишь залить кипятком и готово."
  },
  {
    number: "3",
    icon: GroupThree,
    text: "Замените один-два приема обычной еды на наше функциональное питание."
  },
  {
    number: "4",
    icon: GroupFour,
    text: "Уже через месяц наслаждайтесь изменениями к лучшему вашего питомца!"
  }
];

const HowItWorks = () => {
  return (
    <section id="catalog" className="how-section  max-w-[1220px] mx-auto py-2">
      {/* Heading */}
      <h2 className="работает font-oswald text-[60px] leading-none mb-20 ml-5 text-black">
        Как это работает
      </h2>
      {/* Cards */}
      <div className="how-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-5">
        {steps.map((step) => (
          <div
            key={step.number}
            className="how-card relative w-full max-w-[245px] h-[280px]"
          >
            {/* Background Number */}
            <span
              className="how-number
                absolute
                top-[-35px]
                right-0
                font-oswald
                text-[340px]
                leading-none
                text-[#F2F2F2]
                left-20
                z-0
                select-none
              "
            >
              {step.number}
            </span>
            {/* Icon */}
            <div className="how-icon relative z-10 w-[80px] h-[80px]">
              <img
                src={step.icon}
                alt={`Step ${step.number}`}
                className="how-card w-full h-full object-contain"
              />
            </div>
            {/* Description */}
            <p
              className="how-desc
                relative
                z-10
                mt-8
                max-w-[230px]
                text-[16px]
                leading-[28px]
                text-[#444444]
              "
            >
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default HowItWorks;