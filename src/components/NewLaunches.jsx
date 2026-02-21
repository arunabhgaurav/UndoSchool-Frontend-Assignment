import CourseCard from "./CourseCard";

const NewLaunches = () => {
  const courses = [
    {
      id: 1,
      image: "/images/course1.png",
      title: "Public Speaking Mastery",
      author: "Shreya Sharma",
      price: 799,
      ageGroup: "7-10 yrs",
      duration: "45 mins",
      tags: ["English", "Intermediate", "4 classes"],
    },
    {
      id: 2,
      image: "/images/course2.png",
      title: "Creative Writing Basics",
      author: "Ankit Verma",
      price: 699,
      ageGroup: "7-10 yrs",
      duration: "45 mins",
      tags: ["English", "Intermediate", "4 classes"],
    },
    {
      id: 3,
      image: "/images/course3.png",
      title: "Chess for Beginners",
      author: "Rohit Mehta",
      price: 599,
      ageGroup: "7-10 yrs",
      duration: "45 mins",
      tags: ["English", "Intermediate", "4 classes"],
    },
    {
      id: 4,
      image: "/images/course4.png",
      title: "Coding with Scratch",
      author: "Priya Kapoor",
      price: 899,
      ageGroup: "7-10 yrs",
      duration: "45 mins",
      tags: ["English", "Intermediate", "4 classes"],
    },
  ];

  return (
    <section className="py-16 px-6 lg:px-16">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-semibold">⭐ New Launches</h2>

        <p className="text-gray-500 mt-2 text-lg">
          Our most loved courses that kids absolutely adore
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            image={course.image}
            title={course.title}
            author={course.author}
            price={course.price}
            ageGroup={course.ageGroup}
            duration={course.duration}
            tags={course.tags}
          />
        ))}
      </div>
    </section>
  );
};

export default NewLaunches;
