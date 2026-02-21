function Footer() {
  return (
    <section
      className="
      w-full
      py-20
      bg-gradient-to-r
      from-purple-700
      to-pink-500
      text-white
      flex
      flex-col
      items-center
      justify-center
      text-center
      px-6
    "
    >
      <h2 className="text-4xl font-semibold mb-4">
        Unlock Your Child’s Potential Today!
      </h2>

      <p className="max-w-xl text-lg mb-8 text-purple-100">
        Explore interactive courses designed to spark creativity, build
        confidence, and develop future-ready skills.
      </p>

      <button
        className="
        bg-white
        text-purple-700
        px-6
        py-3
        rounded-full
        font-medium
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-lg
      "
      >
        Explore Courses
      </button>
    </section>
  );
}

export default Footer;
