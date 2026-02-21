function TeacherCard() {
  return (
    <div className="relative w-[220px] h-[160px] bg-white rounded-2xl shadow-md flex flex-col items-center pt-14 pb-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      <img
        src="/images/teacher1.png"
        alt="teacher"
        className="w-16 h-16 rounded-full object-cover absolute -top-8 border-4 border-white shadow-md"
      />

      <h3 className="text-md font-semibold mt-2">Andy Brew</h3>

      <p className="text-xs text-gray-500">M.Sc, B.Ed | 15+ Years</p>

      <p className="text-xs text-gray-400">1000+ Students</p>

      <span className="mt-2 text-xs px-3 py-1 bg-gray-100 rounded-full">
        Computer Science
      </span>
    </div>
  );
}

export default TeacherCard;
