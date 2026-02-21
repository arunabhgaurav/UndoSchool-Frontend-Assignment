import CategoryCard from "./CategoryCard";

function PopularCategories() {
  const categories = [
    {
      id: 1,
      icon: "/images/coding.png",
      title: "Coding",
      hoverColor: "hover:bg-orange-500",
    },
    {
      id: 2,
      icon: "/images/publicspeaking.png",
      title: "Public Speaking",
      hoverColor: "hover:bg-green-500",
    },
    {
      id: 3,
      icon: "/images/chess.png",
      title: "Chess",
      hoverColor: "hover:bg-yellow-500",
    },
    {
      id: 4,
      icon: "/images/homework.png",
      title: "Homework Help",
      hoverColor: "hover:bg-blue-500",
    },
    {
      id: 5,
      icon: "/images/appbuilding.png",
      title: "App Building",
      hoverColor: "hover:bg-red-500",
    },
  ];

  return (
    <section className="w-full py-16 px-8">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-semibold">Popular Categories</h2>
      </div>

      <div className="flex gap-17 overflow-x-auto no-scrollbar px-2">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            icon={category.icon}
            title={category.title}
            hoverColor={category.hoverColor}
          />
        ))}
      </div>
    </section>
  );
}

export default PopularCategories;
