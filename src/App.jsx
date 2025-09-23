import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Pricing from "./pages/Pricing";
import Product from "./pages/Product";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import AppLayout from "./pages/AppLayout";
import { useEffect, useState } from "react";
import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import Form from "./components/Form";
import City from "./components/City";

const url = "http://localhost:9000";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [cities, setCities] = useState([]);
  useEffect(
    function () {
      async function getCities() {
        try {
          setIsLoading(true);
          const res = await fetch(`${url}/cities`);
          const data = await res.json();
          setCities(data);
        } catch (err) {
          console.log(err);
        } finally {
          setIsLoading(false);
        }
      }
      getCities();
    },

    []
  );
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/product" element={<Product />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/cities" />} />
          <Route
            path="/app/cities"
            element={<CityList cities={cities} isLoading={isLoading} />}
          />
          <Route path="/app/cities/:id" element={<City />} />
          <Route
            path="/app/countries"
            element={<CountryList cities={cities} isLoading={isLoading} />}
          />
          <Route path="/app/form" element={<Form />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
