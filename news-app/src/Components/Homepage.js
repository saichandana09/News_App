import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { allCountries, statesByCountry } from "./countriesStates"; // ✅ full dataset

// Categories (no General)
const categories = [
  "Business",
  "Entertainment",
  "Health",
  "Science",
  "Sports",
  "Technology",
];

const Homepage = () => {
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [selectedState, setSelectedState] = useState("");

  const handleCategoryClick = (section, category) => {
    if (section === "National") {
      navigate(`/results/${section}/${category}?country=${selectedCountry}`);
    } else if (section === "State") {
      navigate(`/results/${section}/${category}?state=${selectedState}`);
    } else {
      navigate(`/results/${section}/${category}`);
    }
  };

  return (
    <div className="homepageContainer">
      {/* International */}
      <div className="sectionCard">
        <h2 className="sectionTitle">International</h2>
        <div className="categoryContainer">
          {categories.map((cat) => (
            <button
              key={cat}
              className="categoryBtn"
              onClick={() => handleCategoryClick("International", cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* National with country dropdown */}
      <div className="sectionCard">
        <div className="sectionHeader">
          <h2 className="sectionTitle">National</h2>
          <select
            className="dropdownSelect"
            value={selectedCountry}
            onChange={(e) => {
              setSelectedCountry(e.target.value);
              setSelectedState(""); // ✅ reset state when country changes
            }}
          >
            {allCountries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
        <div className="categoryContainer">
          {categories.map((cat) => (
            <button
              key={cat}
              className="categoryBtn"
              onClick={() => handleCategoryClick("National", cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* State with state dropdown */}
      <div className="sectionCard">
        <div className="sectionHeader">
          <h2 className="sectionTitle">State</h2>
          <select
            className="dropdownSelect"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            disabled={!selectedCountry} // ✅ disable if no country selected
          >
            <option value="">Select a state</option>
            {statesByCountry[selectedCountry]?.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>
        <div className="categoryContainer">
          {categories.map((cat) => (
            <button
              key={cat}
              className="categoryBtn"
              disabled={!selectedState} // ✅ disable if no state selected
              onClick={() => handleCategoryClick("State", cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Homepage;



