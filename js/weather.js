const cityInput = document.getElementById('cityInput')
const searchCity = document.getElementById('searchCity')

const temperature = document.getElementById('temperature')
const cityName = document.getElementById('cityName')
const windSpeed = document.getElementById('windSpeed')
const precipitation = document.getElementById('precipitation')

export function meteo(){
    searchCity.addEventListener('click',()=>{
        getWeather(cityInput.value)
    })
}

async function getWeather(city){
if(city.trim()=== ''){
    alert('Entrez une ville')
    return
}
try{
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`)
    if(!response.ok){
        throw new Error('fetch problem')
    }
    const data = await response.json()
    console.log(data)
    if(!data.results || data.results.length === 0){
        alert('Ville introvable')
        return
    }
    const lantitude= data.results[0].latitude
    const longitude = data.results[0].longitude

    console.log(lantitude,longitude)
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lantitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`)
    if(!weatherResponse.ok){
        throw new Error('weather fetch problem')
    }
    const weatherData = await weatherResponse.json()
    console.log(weatherData)
    
    const current =weatherData.current

    temperature.textContent = `${current.temperature_2m}°C`
    cityName.textContent = data.results[0].name
    windSpeed.textContent = `Vent : ${current.wind_speed_10m}km/h`
    precipitation.textContent = `precipitation : ${current.precipitation*100}%`


}catch(error){
console.log(error)
}
}
