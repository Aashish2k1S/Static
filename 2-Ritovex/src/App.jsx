import Navbar from "./components/Navbar";
import Section1 from "./components/Section1";
import PageSeparator from "./utils/PageSeparator";

const App = () => {
    return (
        <div>
            <div className="page1 h-screen bg-black">
                <Navbar />
                <Section1 />
                <PageSeparator/>
            </div>
            <div className="page2 h-screen"></div>
        </div>
    );
};

export default App;
