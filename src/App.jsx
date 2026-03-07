import { useState, useEffect } from "react";
import SearchForm from "./components/SearchForm";
import RegionFilter from "./components/RegionFilter";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("");

  const location = useLocation();
  const isHome = location.pathname === "/mod11-react-project-development/";

  useEffect(() => {
    async function getCountryData() {
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,population,region,subregion,borders,languages,tld,currencies,capital,flags",
        );
        const data = await response.json();
        setCountries(data);
        setFilteredCountries(data);
      } catch (error) {
        console.error("Failed to fetch countries:", error);
      }
    }

    getCountryData();
  }, []);

  // Toggle dark/light mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  //   useEffect(() => {
  //   async function getCountryData() {
  //     async function getCountryData() {
  //       try {
  //         const response = await fetch(
  //           "https://restcountries.com/v3.1/all?fields=name,population,region,subregion,borders,languages,tld,currencies,capital,flags"
  //         );
  //         const data = await response.json();
  //         setCountries(data);
  //         setFilteredCountries(data);
  //       } catch (error) {
  //         console.error("Failed to fetch countries:", error);
  //       }
  //     }

  //     getCountryData();
  //   }, []);
  //     setCountries(data);
  //     setFilteredCountries(data);
  //   }

  //   useEffect(() => {
  //     getCountryData();
  //   }, []);

  //   {isHome && (
  //   <>
  //     <SearchForm
  //       countries={countries}
  //       setFilteredCountries={setFilteredCountries}
  //     />
  //     <RegionFilter
  //       countries={countries}
  //       setFilteredCountries={setFilteredCountries}
  //     />
  //   </>
  // )}

  return (
    <>
      <header className="main-header">
        <h1>Where in the World?</h1>
        <button className="toggle-button" onClick={toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      {isHome && (
        <>
          <SearchForm
            countries={countries}
            setFilteredCountries={setFilteredCountries}
            region={region}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

          <RegionFilter
            countries={countries}
            setFilteredCountries={setFilteredCountries}
            searchTerm={searchTerm}
            setRegion={setRegion}
          />
        </>
      )}

      <div className="main">
        <Routes>
          <Route
            path="/mod11-react-project-development"
            element={<HomePage countries={filteredCountries} />}
          />

          <Route
            path="/mod11-react-project-development/country/:countryName"
            element={<DetailPage countries={countries} />}
          />
        </Routes>
      </div>
    </>
  );
}

export default App;

// import { useState, useEffect } from "react";
// import SearchForm from "./components/SearchForm";
// import RegionFilter from "./components/RegionFilter";
// import HomePage from "./pages/HomePage";
// import { Routes, Route, useLocation } from "react-router-dom";
// import DetailPage from "./pages/DetailPage";

// function App() {
//   const [countries, setCountries] = useState([]);
//   const [filteredCountries, setFilteredCountries] = useState([]);
//   const location = useLocation();

//   const isHome = location.pathname === "/";

//   async function getCountryData() {
//     // step 1 - fetch the response header
//     let response = await fetch(
//       "https://restcountries.com/v3.1/all?fields=name,population,region,subregion,borders,languages,tld,currencies,capital,flags",
//     );
//     // step 2 - then retrive the response data (payload)
//     const data = await response.json();
//     setCountries(data);
//     setFilteredCountries(data);
//     // step 3 - do something with the data
//     console.log(countries);
//   }

//   useEffect(() => {
//     getCountryData();
//   }, []);

//   return (
//     <>
//       <h1>Where in the World?</h1>
//       <button>Light/Dark Mode</button>

//       {isHome && (
//         <>
//           <SearchForm
//             countries={countries}
//             setFilteredCountries={setFilteredCountries}
//           />
//           <RegionFilter />{" "}
//         </>
//       )}

//       <div className="main">
//         <Routes>
//           <Route
//             path="/"
//             element={<HomePage countries={filteredCountries} />}
//           />
//           <Route
//             path="/country/:countryName"
//             element={<DetailPage countries={countries} />}
//           />
//         </Routes>
//       </div>
//     </>
//   );
// }

// export default App;
