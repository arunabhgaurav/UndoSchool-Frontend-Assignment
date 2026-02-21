import TeacherCard from "./TeacherCard";

function TopTeachers() {
  return (
    <div className="w-full py-16 bg-gray-50 flex flex-col items-center">
      <h2 className="text-3xl font-semibold mb-2">Learn from Top Teachers</h2>

      <p className="text-gray-500 mb-10 text-sm">
        Expert instructors who make learning fun and engaging for every child
      </p>

      <div className="flex gap-6 flex-wrap justify-center">
        <TeacherCard />
        <TeacherCard />
        <TeacherCard />
        <TeacherCard />
        <TeacherCard />
      </div>
    </div>
  );
}

export default TopTeachers;
