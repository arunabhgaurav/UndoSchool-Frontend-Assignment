const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-purple-800 to-purple-600 py-20 px-6 lg:px-16 text-white overflow-hidden">
      <img
        src="/images/kids-left.png"
        className="hidden lg:block absolute bottom-[-40px] left-[-270px] h-[460px] xl:h-[560px]"
      />

      <img
        src="/images/kids-right.png"
        className="hidden lg:block absolute bottom-[-100px] right-[-180px] h-[460px] xl:h-[560px]"
      />

      <div className="text-center max-w-3xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-semibold mb-4">
          Learn a New Skill
        </h2>

        <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-8">
          Everyday, Anytime, and Anywhere.
        </h1>

        <div className="flex items-center bg-white rounded-full overflow-hidden max-w-xl mx-auto">
          <input
            type="text"
            placeholder="What do you want to learn today?"
            className="flex-1 px-6 py-3 text-gray-700 outline-none"
          />
          <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium">
            Search
          </button>
        </div>
      </div>

      <div className="hidden lg:block absolute top-10 left-80 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm">
        500+ Courses
      </div>

      <div className="hidden lg:block absolute bottom-40 left-70 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm">
        4.9 Rating
      </div>

      <div className="hidden lg:block absolute top-16 right-60 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm">
        10K+ Happy kids
      </div>
    </section>
  );
};

export default HeroSection;
