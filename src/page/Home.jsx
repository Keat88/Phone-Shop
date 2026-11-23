import Hero from "../components/home/Hero";
import Category from "../components/home/Category";
import PopularSection from "../components/home/PopularSection";
import PromoBanner from "../components/home/PromoBanner";
import NewArrivals from "../components/home/NewArrivals";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import FaQ from "../components/home/FaQ";
import Newsletter from "../components/ui/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <Category />
      <PopularSection />
      <PromoBanner />
      <NewArrivals />
      <WhyChooseUs />
      <Testimonials />
      <FaQ />
      <Newsletter />
    </>
  );
};

export default Home;
