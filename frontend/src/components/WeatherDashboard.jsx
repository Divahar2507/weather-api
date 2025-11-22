import React, { useState, useEffect } from 'react';
import { Search, MapPin, Wind, Droplets, Thermometer, Gauge } from 'lucide-react';
import { searchCity, getWeather, getWeatherIcon, getWeatherDescription } from '../services/weatherService';
import WeatherIcon from './WeatherIcon';

const WeatherDashboard = () => {
    const [query, setQuery] = useState('');
    const [weather, setWeather] = useState(null);
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchResults, setSearchResults] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);

    const fetchWeather = async (lat, lon, cityName, country) => {
        try {
            setLoading(true);
            setError(null);
            const data = await getWeather(lat, lon);
            setWeather(data);
            setLocation({ name: cityName, country });
            setSearchResults([]);
            setShowDropdown(false);
            setQuery('');
        } catch (err) {
            setError('Failed to fetch weather data. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        try {
            setLoading(true);
            const results = await searchCity(query);
            if (results.length === 0) {
                setError('No cities found.');
                setSearchResults([]);
            } else {
                setSearchResults(results);
                setShowDropdown(true);
                setError(null);
            }
        } catch (err) {
            setError('Failed to search city.');
        } finally {
            setLoading(false);
        }
    };

    const selectCity = (city) => {
        fetchWeather(city.latitude, city.longitude, city.name, city.country);
    };

    useEffect(() => {
        // Default to New York
        fetchWeather(40.7143, -74.006, 'New York', 'United States');
    }, []);

    const formatDate = (dateString) => {
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="container animate-fade-in">
            <div className="input-group">
                <form onSubmit={handleSearch} style={{ width: '100%' }}>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search for a city..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <Search className="search-icon" size={20} />
                </form>

                {showDropdown && searchResults.length > 0 && (
                    <div className="glass-panel" style={{
                        position: 'absolute',
                        top: '120%',
                        left: 0,
                        right: 0,
                        zIndex: 10,
                        padding: '0.5rem',
                        maxHeight: '300px',
                        overflowY: 'auto'
                    }}>
                        {searchResults.map((city) => (
                            <div
                                key={city.id}
                                onClick={() => selectCity(city)}
                                style={{
                                    padding: '0.75rem 1rem',
                                    cursor: 'pointer',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    transition: 'background 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                <MapPin size={16} className="text-accent" />
                                <span>{city.name}, {city.admin1 ? `${city.admin1}, ` : ''}{city.country}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading && !weather ? (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
                    <div className="loading-spinner"></div>
                </div>
            ) : weather && location ? (
                <div className="animate-fade-in">
                    <div className="glass-panel current-weather">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <MapPin size={24} color="var(--accent-color)" />
                            <h2 style={{ fontSize: '2rem', fontWeight: 600 }}>{location.name}, {location.country}</h2>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <WeatherIcon
                                name={getWeatherIcon(weather.current.weather_code)}
                                size={80}
                                className="text-accent"
                            />
                            <div className="temp-display">
                                {Math.round(weather.current.temperature_2m)}°
                            </div>
                        </div>

                        <div style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>
                            {getWeatherDescription(weather.current.weather_code)}
                        </div>

                        <div className="weather-details">
                            <div className="detail-item">
                                <Wind size={20} color="var(--accent-color)" />
                                <span>{weather.current.wind_speed_10m} km/h Wind</span>
                            </div>
                            <div className="detail-item">
                                <Droplets size={20} color="var(--accent-color)" />
                                <span>{weather.current.relative_humidity_2m}% Humidity</span>
                            </div>
                            <div className="detail-item">
                                <Thermometer size={20} color="var(--accent-color)" />
                                <span>Feels like {Math.round(weather.current.apparent_temperature)}°</span>
                            </div>
                            <div className="detail-item">
                                <Gauge size={20} color="var(--accent-color)" />
                                <span>{weather.current.pressure_msl} hPa</span>
                            </div>
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', paddingLeft: '0.5rem' }}>7-Day Forecast</h3>

                    <div className="forecast-list">
                        {weather.daily.time.map((date, index) => (
                            <div key={date} className="glass-panel forecast-item">
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    {index === 0 ? 'Today' : formatDate(date)}
                                </span>
                                <WeatherIcon
                                    name={getWeatherIcon(weather.daily.weather_code[index])}
                                    size={40}
                                    className="text-accent"
                                />
                                <div style={{ display: 'flex', gap: '0.5rem', fontWeight: 600 }}>
                                    <span>{Math.round(weather.daily.temperature_2m_max[index])}°</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>{Math.round(weather.daily.temperature_2m_min[index])}°</span>
                                </div>
                                <span style={{ fontSize: '0.8rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    {getWeatherDescription(weather.daily.weather_code[index])}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default WeatherDashboard;
