function CourseCard({ image, title, author, price, ageGroup, duration, tags }) {
  return (
    <div
      className="
        bg-white rounded-2xl p-4 w-[280px]
        shadow-md border border-transparent
        transition-all duration-300 ease-in-out
        hover:shadow-xl hover:-translate-y-2
        hover:border-purple-500
        cursor-pointer
        "
    >
      <img
        src={image}
        alt="course"
        className="rounded-xl w-full h-[160px] object-cover"
      />

      <div className="mt-3">
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs px-3 py-1 rounded-full border border-purple-400 text-purple-600"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-semibold text-[16px]">{title}</h3>

        <p className="text-sm text-gray-500 mt-1">By: {author}</p>

        <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
          <div className="flex gap-3">
            <span>&#128100; {ageGroup}</span>
            <span>⏱ {duration}</span>
          </div>

          <span className="font-bold text-purple-600">₹ {price}</span>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
