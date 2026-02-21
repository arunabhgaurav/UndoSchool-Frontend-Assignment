import { useState } from "react";

function TimeFilter() {
  const [selectedTime, setSelectedTime] = useState("Morning");

  const timeSlots = [
    {
      id: 1,
      label: "Morning classes",
      time: "8am - 12pm",
      value: "Morning",
      icon: "🌞",
      active: "bg-orange-500 text-white",
      hover: "hover:bg-orange-100",
    },
    {
      id: 2,
      label: "Afternoon classes",
      time: "12pm - 4pm",
      value: "Afternoon",
      icon: "☀️",
      active: "bg-yellow-400 text-white",
      hover: "hover:bg-yellow-100",
    },
    {
      id: 3,
      label: "Evening classes",
      time: "4pm - 8pm",
      value: "Evening",
      icon: "🌆",
      active: "bg-blue-500 text-white",
      hover: "hover:bg-blue-100",
    },
    {
      id: 4,
      label: "Late evening classes",
      time: "8pm - 11pm",
      value: "Late Evening",
      icon: "🌙",
      active: "bg-purple-600 text-white",
      hover: "hover:bg-purple-100",
    },
  ];

  return (
    <section className="w-full py-16 px-8 bg-gray-100">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-semibold">Filter with Time</h2>
        <p className="text-gray-500 mt-2">
          Choose the perfect time that fits your child's schedule
        </p>
      </div>

      <div className="flex justify-center gap-6 flex-wrap">
        {timeSlots.map((slot) => (
          <div
            key={slot.id}
            onClick={() => setSelectedTime(slot.value)}
            className={`
            w-56
            h-24
            rounded-xl
            border
            flex
            flex-col
            justify-center
            items-center
            cursor-pointer
            transition-all
            duration-300
        ${selectedTime === slot.value ? slot.active : `bg-white ${slot.hover}`}
        `}
          >
            <p className="text-2xl mb-1">{slot.icon}</p>
            <p className="font-semibold">{slot.label}</p>
            <p className="text-sm">{slot.time}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TimeFilter;
