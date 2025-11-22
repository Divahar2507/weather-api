import React from 'react';
import {
    Sun,
    CloudSun,
    Cloud,
    CloudFog,
    CloudDrizzle,
    CloudRain,
    CloudSnow,
    CloudLightning
} from 'lucide-react';

const iconMap = {
    Sun: Sun,
    CloudSun: CloudSun,
    Cloud: Cloud,
    CloudFog: CloudFog,
    CloudDrizzle: CloudDrizzle,
    CloudRain: CloudRain,
    CloudSnow: CloudSnow,
    CloudLightning: CloudLightning,
};

const WeatherIcon = ({ name, size = 24, className = '' }) => {
    const IconComponent = iconMap[name] || Cloud;
    return <IconComponent size={size} className={className} />;
};

export default WeatherIcon;
