function CategoryCard({ icon, title, hoverColor }) {
  return (
    <div
      className={`
    flex-shrink-0
    w-[140px] md:w-[180px]
    h-24
    border
    rounded-xl
    flex
    flex-col
    items-center
    justify-center
    cursor-pointer
    transition-all
    duration-300
    group
    ${hoverColor}
  `}
    >
      <img
        src={icon}
        alt={title}
        className="
        w-14
        h-14
        object-contain
        transition-all
        duration-300
        group-hover:scale-125
        group-hover:-translate-y-1
        "
      />
      <p className="font-medium group-hover:text-white">{title}</p>
    </div>
  );
}

export default CategoryCard;
