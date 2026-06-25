import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
//import Lenis from "lenis";
//import { useEffect } from "react";
import "./index.css";



//function SmoothScroll() {
//  useEffect(() => {
//    const lenis = new Lenis({
//      duration: 1.5,
//      smoothWheel: true,
//    });

//    function raf(time) {
//      lenis.raf(time);
//      requestAnimationFrame(raf);
//    }

//    requestAnimationFrame(raf);
//  }, []);

//  return null;
//}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);