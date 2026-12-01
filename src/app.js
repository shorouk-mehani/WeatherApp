const express = require('express')
require('dotenv').config()
const app = express()

const port = process.env.PORT || 3000

const path = require('path')
const publicDirectory = path.join(__dirname, '../public')
app.use(express.static(publicDirectory))

app.set('view engine', 'hbs')

const viewsDirectory = path.join(__dirname, '../Temp1/views')
app.set('views', viewsDirectory)

const hbs = require('hbs')
const partialsPath = path.join(__dirname, '../Temp1/partials')
hbs.registerPartials(partialsPath)

const geocode = require('./tools/geocode')
const forecast = require('./tools/forecastFile')

app.get('/', (req, res) => {
    res.render('index', {
        title: 'Weather Wizard'
    })
})

app.get('/weather', (req, res) => {
    if (!req.query.address) {
        return res.send({
            error: 'Please enter a country name'
        })
    }

    geocode(req.query.address, (error, data) => {
        if (error) {
            return res.send({ error })
        }

        forecast(data.latitude, data.longitude, (error, forecastData) => {
            if (error) {
                return res.send({ error })
            }

            res.send({
                country: data.country,
                latitude: data.latitude,
                longitude: data.longitude,
                temperature: forecastData.temperature
            })
        })
    })
})

app.get('*', (req, res) => {
    res.send('404 Page Not Found')
})

app.listen(port, () => {
    console.log(`Weather Wizard is running on port ${port}`)
})
