import { Outlet } from "react-router";
import Navbar from "../page/Home/Navbar";
import Footer from "../page/Home/Footer";


const Rootlayout = () => {
    return (
        <div >
            <Navbar></Navbar>
            <div className="mt-25 ">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Rootlayout;