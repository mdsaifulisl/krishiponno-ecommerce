import React from "react";
import { Routes, Route } from "react-router-dom";

// Layout
import PublicLayout from "../layout/PublicLayout";

// Pages
import Home from "../pages/client/Home/Home";

const AppRoute = () => {
  return (
    <>
      <Routes>
        {/* পাবলিক রাউটস - যেগুলোর হেডার/ফুটার একই */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
        </Route>

        {/* অথেন্টিকেশন রাউটস - সাধারণত এগুলোর হেডার আলাদা হয় */}
        {/* <Route path="/admin/login" element={<Login />} /> */}

        {/* ৪-০-৪ পেজ */}
        <Route
          path="*"
          element={
            <>
              <div className="text-center">
                <h1>404</h1>
                <h2>Page Not Found</h2>
              </div>
            </>
          }
        />
      </Routes>
    </>
  );
};

export default AppRoute;
