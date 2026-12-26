import React, { useState, useEffect } from 'react';
import { FiSettings } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function App() {
  const [weatherData, setWeatherData] = useState([]);
  const [ramUsage, setRamUsage] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8000/weather-data')
      .then(response => {
        setWeatherData(response.data);
      })
      .catch(error => {
        console.error(error);
      });

    axios.get('http://localhost:8000/ram-usage')
      .then(response => {
        setRamUsage(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    axios.post('http://localhost:8000/optimize-weather-app', formData)
      .then(response => {
        console.log(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  };

  return (
    <div className={`h-screen ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <nav className="flex justify-between items-center py-4">
        <Link to="/" className="text-lg font-bold">
          ram-weather-optimizer-pro-max-plus-alt-18
        </Link>
        <button onClick={handleDarkModeToggle} className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
          <FiSettings size={20} />
        </button>
      </nav>
      <main className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Weather Data</h2>
          <ul>
            {weatherData.map((data, index) => (
              <li key={index} className="py-2 border-b border-slate-200 dark:border-slate-700">
                <span className="text-lg">{data.city}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">{data.temperature}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">RAM Usage</h2>
          <p className="text-lg">{ramUsage} MB</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">Optimize Weather App</h2>
          <form onSubmit={handleSubmit}>
            <label className="block mb-2">
              <span className="text-lg">City:</span>
              <input type="text" name="city" className="block w-full p-2 mb-2 border border-slate-200 dark:border-slate-700" />
            </label>
            <label className="block mb-2">
              <span className="text-lg">Temperature:</span>
              <input type="number" name="temperature" className="block w-full p-2 mb-2 border border-slate-200 dark:border-slate-700" />
            </label>
            <button type="submit" className="p-2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
              Optimize
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;