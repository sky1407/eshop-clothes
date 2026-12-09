import { lazy, useEffect } from "react";
import { Route, Routes } from "react-router";

import { GlobalStyle } from "./global.styles";
import Navigation from "./routes/navigation/navigation.component";
import { useAppDispatch } from "./store/hooks";
import { checkUserSession } from "./store/user/user.slice";

const Home = lazy(() => import("./routes/home/home.component"));
const Shop = lazy(() => import("./routes/shop/shop.component"));
const Authentication = lazy(
  () => import("./routes/authentication/authentication.component"),
);
const Checkout = lazy(() => import("./routes/checkout/checkout.component"));
const NotFound = lazy(() => import("./routes/not-found/not-found.component"));

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkUserSession());
  }, [dispatch]);

  return (
    <>
      <GlobalStyle />
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<Home />} />
          <Route path="shop/*" element={<Shop />} />
          <Route path="auth" element={<Authentication />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
