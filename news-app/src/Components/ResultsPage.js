import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Card from "./Card";
import { Country, State } from "country-state-city";

const API_KEY = "53fcabbbea61490e933238dea43fd21a";
const PAGE_SIZE = 6;

// Only countries supported by NewsAPI
const SUPPORTED_COUNTRIES = [
  "ae","ar","at","au","be","bg","br","ca","ch","cn","co","cu","cz","de",
  "eg","fr","gb","gr","hk","hu","id","ie","il","in","it","jp","kr","lt",
  "lv","ma","mx","my","ng","nl","no","nz","ph","pl","pt","ro","rs","ru",
  "sa","se","sg","si","sk","th","tr","tw","ua","us","ve","za"
];

const endpoints = {
  International: (category, page) =>
    `https://newsapi.org/v2/top-headlines?category=${category.toLowerCase()}&language=en&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${API_KEY}`,

  National: (category, page, countryCode) =>
    `https://newsapi.org/v2/top-headlines?country=${countryCode.toLowerCase()}&category=${category.toLowerCase()}&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${API_KEY}`,

  State: (category, page, stateName) =>
    `https://newsapi.org/v2/everything?q=${encodeURIComponent(stateName + " " + category)}&language=en&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${API_KEY}`,

  search: (query, page) =>
    `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${API_KEY}`,
};

const ResultsPage = () => {
  const { section, category } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(queryParams.get("country") || "in");
  const [selectedState, setSelectedState] = useState(queryParams.get("state") || "");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    // Only load supported countries
    const allCountries = Country.getAllCountries().filter((c) =>
      SUPPORTED_COUNTRIES.includes(c.isoCode.toLowerCase())
    );
    setCountries(allCountries);
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      const countryStates = State.getStatesOfCountry(selectedCountry);
      setStates(countryStates);
    }
  }, [selectedCountry]);

  useEffect(() => {
    setPage(1); // reset on filter change
  }, [section, category, selectedCountry, selectedState]);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setArticles([]);

      let url;
      if (section === "search") {
        url = endpoints.search(category, page);
      } else if (section === "National") {
        url = endpoints.National(category, page, selectedCountry || "in");
      } else if (section === "State") {
        url = endpoints.State(category, page, selectedState);
      } else {
        url = endpoints[section](category, page);
      }

      try {
        const res = await fetch(url);
        const data = await res.json();

        // fallback if no articles
        if (!data.articles || data.articles.length === 0) {
          const fallbackUrl = endpoints.National(category, page, "us");
          const fallbackRes = await fetch(fallbackUrl);
          const fallbackData = await fallbackRes.json();
          setArticles(fallbackData.articles || []);
          setTotalResults(fallbackData.totalResults || 0);
        } else {
          setArticles(data.articles || []);
          setTotalResults(data.totalResults || 0);
        }
      } catch {
        setArticles([]);
        setTotalResults(0);
      }
      setLoading(false);
    };

    fetchNews();
  }, [section, category, page, selectedCountry, selectedState]);

  const totalPages = Math.ceil(totalResults / PAGE_SIZE);

  const handleCountryChange = (e) => {
    const newCountry = e.target.value;
    setSelectedCountry(newCountry);
    setSelectedState("");
    navigate(`/results/${section}/${category}?country=${newCountry}`);
  };

  const handleStateChange = (e) => {
    const newState = e.target.value;
    setSelectedState(newState);
    navigate(`/results/${section}/${category}?state=${newState}&country=${selectedCountry}`);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center justify-content-between">
        <h2 className="navbar-heading">
          {section === "search"
            ? `Search results for: ${decodeURIComponent(category)}`
            : `${section} - ${category}`}
        </h2>

        {section === "National" && (
          <select
            value={selectedCountry}
            onChange={handleCountryChange}
            className="form-select w-auto"
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c.isoCode} value={c.isoCode.toLowerCase()}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        {section === "State" && (
          <select
            value={selectedState}
            onChange={handleStateChange}
            className="form-select w-auto"
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s.isoCode} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : !articles.length ? (
        <p>No articles found. Try another country or category.</p>
      ) : (
        <>
          <Card data={articles} />
          <div className="d-flex justify-content-center align-items-center my-4 gap-3">
            <button
              className="btn btn-secondary"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              className="btn btn-secondary"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || totalResults === 0}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultsPage;

