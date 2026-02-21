import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AgeFilter from "../components/AgeFilter";
import NewLaunches from "../components/NewLaunches";
import FeaturedCourses from "../components/FeaturedCourses";
import TopTeachers from "../components/TopTeachers";
import PopularCategories from "../components/PopularCategories";
import TimeFilter from "../components/TimeFilter";
import Footer from "../components/Footer";

const BrowseCourses = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AgeFilter />
      <NewLaunches />
      <FeaturedCourses />
      <TopTeachers />
      <PopularCategories />
      <TimeFilter />
      <Footer />
    </div>
  );
};

export default BrowseCourses;
