// import React, { useEffect, useState } from "react";
// import Footer from "../components/CommonComponent/Footer";
// import Navbar from "../components/CommonComponent/Navbar";
// import Loader from "../components/CommonComponent/Loader";
// import NewsletterSecFooter from "../components/Home/NewsletterSecFooter";

// export default function PublicLayout({ children }) {
//   const [loading, setLoading] = useState(() => {
//     const hasLoaded = sessionStorage.getItem("app_loaded");
//     return !hasLoaded;
//   });

//   useEffect(() => {
//     if (!loading) return;

//     const timer = setTimeout(() => {
//       setLoading(false);
//       sessionStorage.setItem("app_loaded", "true");
//     }, 7000);

//     return () => clearTimeout(timer);
//   }, [loading]);

//   if (loading) return <Loader />;

//   return (
//     <>
//       <Navbar />
//       <main className="flex-1 ">{children}</main>
//       <div className="relative">
//         <NewsletterSecFooter />
//         <Footer />
//       </div>
//     </>
//   );
// }
import React from "react";
import Footer from "../components/CommonComponent/Footer";
import Navbar from "../components/CommonComponent/Navbar";
import NewsletterSecFooter from "../components/Home/NewsletterSecFooter";

export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {children}
      </main>

      <div className="relative">
        <NewsletterSecFooter />
        <Footer />
      </div>
    </>
  );
}