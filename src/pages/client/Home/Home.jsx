// components
import Hero from "../../../components/ui/Client/Home/Hero";
import FeaturedProducts from "../../../components/ui/Client/Home/FeaturedProducts";
import CategoryLinks from "../../../components/ui/Client/Home/CategoryLinks";
import WhyChooseUs from "../../../components/ui/Client/Home/WhyChooseUs";
import RecentBlogs from "../../../components/ui/Client/Home/RecentBlogs";


// css
import "../../../style/client_css/Home.css";




const Home = () => {
    return (
        <>
           <Hero />
            <CategoryLinks />
           <FeaturedProducts />
            <RecentBlogs />
           <WhyChooseUs />
          
          
        </>
    );
};

export default Home;