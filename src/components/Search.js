import React, { useState } from "react";
import "./search.css";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Search = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const handleChange = (e) => {
    const value = e.target.value;
    setCity(value);
    if (value.trim() === "") {
      setWeather(null);
    }
  };

  const handleClick = async () => {
  if (!city.trim()) {
    toast.warn("Please Enter a City Name", {
      position: "top-center",
      autoClose: 2000, // closes after 2 seconds
    });
    return; // stop function execution here
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7e58d1ff4f113aa62f37fe2180e42f20`
    );
    setWeather(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      toast.error("City not found! Please check the spelling.", {
        position: "top-center",
      });
    } else {
      toast.error("Something went wrong. Please try again later.", {
        position: "top-center",
      });
    }
    setWeather(null);
  }
};

  return (
    <>
      <div className="body">
        <div className="container">
          {/* //search box */}
          <h1 className="head" style={{ textShadow: "2px 2px 4px grey"}}>
            Weather App
          </h1>
          <div className="search">
            <label className="input">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                type="search"
                required
                placeholder="Search"
                onChange={handleChange}
              />
            </label>
            <button className="btn btn-info" onClick={handleClick}>
              Search
            </button>
          </div>
          {weather && (
            <div>
              <div className="dv1">
                <h2>City: {weather.name}</h2>
                <p>Temp: {weather.main.temp}°K</p>
                <p>Description: {weather.weather[0].description}</p>
                <p>
                  Max Temp: {weather.main.temp_max}°K  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Min Temp:
                  {weather.main.temp_min}°K
                </p>
              </div>

              <div className="ot">
                <div>
                  <p>Humidity: {weather.main.humidity}</p>
                  <p>Pressure: {weather.main.pressure}</p>
                  <p>Sea Level: {weather.main.sea_level}</p>
                </div>
                <div>
                  <p>Country: {weather.sys.country}</p>
                  <p>Sunrise: {weather.sys.sunrise}</p>
                  <p>Sunset: {weather.sys.sunset}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </>
  );

  };
export default Search
