import Card from "../components/Card";
import { Link } from "react-router-dom";

function HomePage({ countries }) {
  return (
    <div className="containerlistOutput" id="output">
      {countries.map((country) => {
        return (
          <Link
            key={country.cca3}
            to={`/mod11-react-project-development/country/${country.name.common}`}
          >
            <Card
              name={country.name.common}
              population={country.population}
              flagUrl={country.flags.png}
              region={country.region}
              capital={country.capital?.[0] || "N/A"}
            />
          </Link>
        );
      })}
    </div>
  );
}

export default HomePage;