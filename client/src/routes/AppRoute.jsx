import { lazy, Suspense } from "react";
import { CircularProgress } from "@mui/material";
import Layout from "components/Layout";
import { useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { BoxFlex } from "styled-components/Layout";

// Each page is loaded on demand to keep the initial bundle small
const Login = lazy(() => import("pages/Login/Login"));
const Home = lazy(() => import("pages/Home/Home"));
const Profile = lazy(() => import("pages/Profile/Profile"));

const PageLoader = () => (
  <BoxFlex justifyContent="center" alignItems="center" height="80vh">
    <CircularProgress />
  </BoxFlex>
);

const AppRoute = () => {
  const { token: isAuth } = useSelector(({ auth }) => auth);
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route
            path="/"
            element={!isAuth ? <Login /> : <Navigate to="/home" />}
          />
          <Route element={isAuth ? <Layout /> : <Navigate to="/" />}>
            <Route path="home" element={<Home />} />
            <Route path="profile/:userId" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoute;
