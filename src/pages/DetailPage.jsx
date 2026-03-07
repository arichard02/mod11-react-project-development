import { useParams, Link } from "react-router-dom";
import "../App.css";

function DetailPage({ countries }) {
  const { countryName } = useParams();

  const country = countries.find(
    (country) => country.name.common === countryName,
  );

  if (!country) {
    return <p>Loading...</p>;
  }

  const languageValues = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencyValues = country.currencies
    ? Object.values(country.currencies)
    : [];

  return (
    <div className="detail-wrapper">
      <div className="detail-flag">
        <Link to="/mod11-react-project-development/" className="back-button">
          Back
        </Link>
      </div>

      <img src={country.flags.png} alt={country.flags.alt} />

      <div className="detail-card">
        <div className="detail-info">
          <div className="detailDisplayLeft">
            <h3>{country.name.common}</h3>

            <p>
              <strong>Native Name: </strong>
              {country.name.official}
            </p>

            <p>
              <strong>Region: </strong>
              {country.region}
            </p>

            <p>
              <strong>Capital: </strong>
              {country.capital?.[0] || "N/A"}
            </p>

            <p>
              <strong>Sub Region: </strong>
              {country.subregion || "N/A"}
            </p>
          </div>

          <div className="detailDisplayRight">
            <p>
              <strong>Top Level Domain: </strong>
              {country.tld}
            </p>

            <p>
              <strong>Currencies: </strong>
              {currencyValues.length ? currencyValues[0].name : "N/A"}
            </p>

            <p>
              <strong>Languages: </strong>
              {languageValues}
            </p>
          </div>
        </div>

        <div className="detailBorders">
          <p>
            <strong>Border Countries:</strong>{" "}
            {country.borders ? country.borders.join(", ") : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
