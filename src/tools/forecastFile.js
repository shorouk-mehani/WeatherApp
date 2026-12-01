const request = require('request')

const forecast = (latitude, longitude, callback) => {
    const url = `https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${latitude},${longitude}` + latitude + ',' + longitude

    request({ url, json: true }, (error, response) => {
        if (error) {
            callback('Unable to connect weather service', undefined)
        }
        else if (response.body.error) {
            callback(response.body.error.message, undefined)
        }
        else {
            callback(undefined, {
                temperature: response.body.current.temp_c
            })
        }
    })
}

module.exports = forecast
