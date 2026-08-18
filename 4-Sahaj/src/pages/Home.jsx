import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import AppPromo from "../components/AppPromo";
import Partners from "../components/Partners";
import Roles from "../components/Roles";
import EcoSystem from "../components/EcoSystem";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Services />
                <AppPromo />
                <Partners />
                <Roles />
                <EcoSystem />
                <Contact />
            </main>
            <Footer />
        </>
    );
};

export default Home;
