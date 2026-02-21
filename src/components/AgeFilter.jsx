import React, { useState } from "react";

const AgeFilter = () => {
  const ages = [
    { label: "1-2", group: "yellow" },
    { label: "2-3", group: "yellow" },
    { label: "3-4", group: "yellow" },

    { label: "4-5", group: "orange" },
    { label: "5-6", group: "orange" },
    { label: "6-7", group: "orange" },
    { label: "7-8", group: "orange" },

    { label: "8-9", group: "green" },
    { label: "9-10", group: "green" },
    { label: "10-11", group: "green" },
    { label: "11-12", group: "green" },
    { label: "12-13", group: "green" },
    { label: "13-14", group: "green" },

    { label: "14-15", group: "blue" },
    { label: "15-16", group: "blue" },
    { label: "16-17", group: "blue" },
    { label: "17-18", group: "blue" },
    { label: "18-19", group: "blue" },
    { label: "19-20", group: "blue" },
  ];

  const [selectedAge, setSelectedAge] = useState("");

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-center mb-2">
        How Old Are You?
      </h2>

      <p className="text-center text-gray-500 mb-8">
        Pick your age and find the perfect courses just for you!
      </p>

      <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar">
        {ages.map((age, index) => {
          let activeStyle = "";
          let defaultStyle = "";

          if (age.group === "yellow") {
            activeStyle = "bg-yellow-400 text-white border-yellow-400";
            defaultStyle = "bg-yellow-100 text-yellow-600 border-yellow-300";
          } else if (age.group === "orange") {
            activeStyle = "bg-orange-500 text-white border-orange-500";
            defaultStyle = "bg-orange-100 text-orange-600 border-orange-300";
          } else if (age.group === "green") {
            activeStyle = "bg-green-500 text-white border-green-500";
            defaultStyle = "bg-green-100 text-green-600 border-green-300";
          } else if (age.group === "blue") {
            activeStyle = "bg-blue-500 text-white border-blue-500";
            defaultStyle = "bg-blue-100 text-blue-600 border-blue-300";
          }

          return (
            <button
              key={index}
              onClick={() => setSelectedAge(age.label)}
              className={`
                whitespace-nowrap
                px-4 py-2
                rounded-full
                border
                transition-all
                duration-300
                ${selectedAge === age.label ? activeStyle : defaultStyle}
              `}
            >
              {age.label} Years
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default AgeFilter;
