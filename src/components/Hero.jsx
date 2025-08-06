import arrow from "../assets/arrow.png";
import herobg from "../assets/herobg.png";

const Hero = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center text-white bg-cover bg-center mx-4 md:mx-10"
      style={{
        backgroundImage: `url(${herobg})`,
        borderRadius: "1.5rem",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
      }}
    >
      <div className="px-4 py-10 md:px-16 md:py-20 mt-20 lg:px-20 w-full max-w-6xl">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-snug font-['Irish_Grover']">
          Breaking into Product Design:
        </h1>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-snug font-['Irish_Grover']">
          Advice from Untitled Founder, Frankie
        </h1>

        <div className="mt-6 text-base md:text-lg lg:text-xl font-medium flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <p className="max-w-2xl leading-relaxed">
            Let’s get one thing out of the way: you don’t need a fancy Bachelor’s
            Degree to get into Product Design. We sat down with Frankie Sallivan
            to talk about gatekeeping in product design and how anyone can get
            into this growing industry.
          </p>
          <img
            className="h-[220px] w-[220px] object-contain"
            src={arrow}
            alt="arrow"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;