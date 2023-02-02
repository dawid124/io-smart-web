export const Icons = {
    Auto1: require('../assets/images/icon/auto1.png'),
    Auto2: require('../assets/images/icon/auto2.png'),
    Eco1: require('../assets/images/icon/eco1.png'),
    Eco2: require('../assets/images/icon/eco2.png'),
    Light1: require('../assets/images/icon/light1.png'),
    Light2: require('../assets/images/icon/light2.png'),
    Light3: require('../assets/images/icon/light3.png'),
    Light4: require('../assets/images/icon/light4.png'),
    Manual1: require('../assets/images/icon/manual1.png'),
    Night1: require('../assets/images/icon/night1.png'),
    Night2: require('../assets/images/icon/night2.png'),
    Night3: require('../assets/images/icon/night3.png'),
    Night4: require('../assets/images/icon/night4.png'),
};

export const Buttons = {
    Auto1: require('../assets/images/button/auto1.png'),
    Auto2: require('../assets/images/button/auto2.png'),
    Auto3: require('../assets/images/button/auto3.png'),
    Eco1: require('../assets/images/button/eco1.png'),
    Manual1: require('../assets/images/button/manual1.png'),
    Manual2: require('../assets/images/button/manual2.png'),
    Night1: require('../assets/images/button/night1.png'),
};

export const Blinds: Record<string, any> = {
    Blind1: require('../assets/images/blind/blind1.svg'),
    Blind2: require('../assets/images/blind/blind2.svg'),
    Blind3: require('../assets/images/blind/blind3.svg'),
    Blind4: require('../assets/images/blind/blind4.svg'),
    Background1: require('../assets/images/blind/blinds1.jpg'),
}

const ButtonsMap: Record<string, any> = {
    'Auto': Buttons.Auto3,
    // 'Auto': Buttons.Auto2,
    'Noc': Buttons.Night1,
    'Night': Buttons.Night1,
    'Manual': Buttons.Manual1,
    'Eco': Buttons.Eco1,
    'Chill': Buttons.Eco1,
    'TV': Buttons.Auto2,
    'Warm': Buttons.Eco1,
}

export const getButtonsIcon = (name: string) => {
    if (ButtonsMap[name]) {
        return ButtonsMap[name];
    }
    return Buttons.Auto1;
};

export const Weather = {
    thunderstorms: require('../assets/images/weather/thunderstorm.png'),
    showers: require('../assets/images/weather/showers.png'),
    rain: require('../assets/images/weather/rain.png'),
    snow: require('../assets/images/weather/snow.png'),
    fog: require('../assets/images/weather/fog.png'),
    sunny: require('../assets/images/weather/sunny.png'),
    nightMoon: require('../assets/images/weather/nightMoon.png'),
    sunnyCloudy: require('../assets/images/weather/sunnyCloudy.png'),
    cloudy: require('../assets/images/weather/cloudy.png'),
    nightCloudy: require('../assets/images/weather/nightCloudy.png'),
    veryCloudy: require('../assets/images/weather/veryCloudy.png'),
    wind: require('../assets/images/weather/wind.png'),
};

const WeatherMap: Record<string, any> = {
    '200': Weather.thunderstorms,
    '201': Weather.thunderstorms,
    '202': Weather.thunderstorms,
    '210': Weather.thunderstorms,
    '211': Weather.thunderstorms,
    '212': Weather.thunderstorms,
    '221': Weather.thunderstorms,
    '230': Weather.thunderstorms,
    '231': Weather.thunderstorms,
    '232': Weather.thunderstorms,
    '233': Weather.thunderstorms,
    '300': Weather.showers,
    '301': Weather.showers,
    '302': Weather.showers,
    '310': Weather.showers,
    '311': Weather.showers,
    '312': Weather.showers,
    '313': Weather.showers,
    '314': Weather.showers,
    '321': Weather.showers,
    '500': Weather.rain,
    '501': Weather.rain,
    '502': Weather.rain,
    '503': Weather.rain,
    '504': Weather.rain,
    '511': Weather.rain,
    '520': Weather.rain,
    '521': Weather.showers,
    '522': Weather.rain,
    '531': Weather.rain,
    '600': Weather.snow,
    '601': Weather.snow,
    '602': Weather.snow,
    '610': Weather.snow,
    '611': Weather.snow,
    '612': Weather.snow,
    '613': Weather.snow,
    '615': Weather.snow,
    '616': Weather.snow,
    '620': Weather.snow,
    '621': Weather.snow,
    '622': Weather.snow,
    '623': Weather.snow,
    '700': Weather.fog,
    '701': Weather.fog,
    '711': Weather.fog,
    '721': Weather.fog,
    '731': Weather.fog,
    '741': Weather.fog,
    '751': Weather.fog,
    '761': Weather.fog,
    '771': Weather.fog,
    '781': Weather.fog,
    '800': Weather.sunny,
    '801': Weather.sunnyCloudy,
    '802': Weather.cloudy,
    '803': Weather.veryCloudy,
    '804': Weather.veryCloudy,
    '900': Weather.veryCloudy,
};

export const getWeatherIcon = (name: string) => {
    if (WeatherMap[name]) {
        return WeatherMap[name];
    }
    return Weather.sunny;
};