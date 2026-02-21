const Navbar = () => {
  return (
    <header className="flex items-center justify-between px-6 lg:px-16 py-4 bg-white shadow-sm sticky top-0 z-50">
      
      <div className="flex items-center gap-8">
        
        <h1 className="text-lg font-semibold">UndoSchool</h1>

        
        <span className="relative text-purple-600 font-medium cursor-pointer">
          Course
        
          <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-purple-600 rounded-full"></span>
        </span>
      </div>

      
      <div className="flex items-center gap-4">
        
        <button className="px-4 py-2 rounded-full bg-gray-100 text-sm hover:bg-gray-200 transition">
          Login
        </button>

        
        <button
          className="
          px-5 py-2 
          rounded-full 
          text-white 
          text-sm 
          bg-gradient-to-r 
          from-purple-600 
          to-pink-500 
          hover:opacity-90 
          transition
        "
        >
          Register for free
        </button>
      </div>
    </header>
  );
};

export default Navbar;
