import { createBrowserRouter } from "react-router";


import Rootlayout from "../layout/Rootlayout";
import Home from "../page/Home/Home";
import Services from "../page/Services/Services";
import About from "../page/About/About";
import Portfolio from "../page/Portfolio/Portfolio";
import ContactForm from "../page/Contact/ContactForm";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Rootlayout,
        children: [{


            index: true,
            Component: Home
        },
        {
            path: "services",
            Component: Services,
        },
        {
            path: "about",
            Component: About,
        },
        {
            path: "portfolio",
            Component: Portfolio,
        },
        {
            path: "contact",
            Component: ContactForm,
        },

        ]
    },
]);


