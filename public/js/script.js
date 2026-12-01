const form = document.getElementById('form1')
const errorF = document.getElementById('error')
const loadingF = document.getElementById('loading')
const resultF = document.getElementById('weatherResult')
const searchButton = document.getElementById('searchButton')
const buttonText = document.getElementById('buttonText')
const buttonSpinner = document.getElementById('buttonSpinner')
const addressInput = document.getElementById('address')
const weatherCard = document.getElementById('weatherCard')

// Each new search gets an ID so an older response cannot replace newer results.
let searchId = 0

form.addEventListener('submit', (e) => {
    e.preventDefault()
    weatherFun()
})

// When the input becomes empty, return to the first (small-card) screen.
addressInput.addEventListener('input', () => {
    errorF.innerText = ''
    loadingF.innerText = ''

    if (addressInput.value.trim() === '') {
        searchId++
        setLoading(false)
        clearWeatherResult()
    }
})


function clearWeatherResult() {
    resultF.classList.add('hidden')
    weatherCard.classList.remove('has-results')
    document.getElementById('country').innerText = ''
    document.getElementById('latitude').innerText = ''
    document.getElementById('longitude').innerText = ''
    document.getElementById('temperature').innerText = ''
}

function setLoading(isLoading) {
    searchButton.disabled = isLoading
    searchButton.classList.toggle('is-loading', isLoading)
    buttonText.textContent = isLoading ? '' : 'Get Weather'
    buttonSpinner.style.display = isLoading ? 'block' : 'none'
    weatherCard.classList.toggle('is-loading', isLoading)
}

async function weatherFun() {
    const address = addressInput.value.trim()

    if (!address) {
        errorF.innerText = 'Please enter a country name'
        clearWeatherResult()
        return
    }

    const thisSearch = ++searchId
    errorF.innerText = ''
    loadingF.innerText = ''

    // Hide the previous country's information before starting a new search.
    clearWeatherResult()
    setLoading(true)

    try {
        const res = await fetch('/weather?address=' + encodeURIComponent(address))
        const data = await res.json()

        // Ignore a response if the user has cleared or changed the search.
        if (thisSearch !== searchId || addressInput.value.trim() !== address) {
            return
        }

        if (data.error) {
            errorF.innerText = data.error
        } else {
            document.getElementById('country').innerText = data.country
            document.getElementById('latitude').innerText = data.latitude
            document.getElementById('longitude').innerText = data.longitude
            document.getElementById('temperature').innerText = data.temperature + '°C'

            resultF.classList.remove('hidden')
            weatherCard.classList.add('has-results')
        }
    }
    catch (e) {
        if (thisSearch === searchId) {
            errorF.innerText = 'Something went wrong. Please try again.'
            console.log(e)
        }
    }
    finally {
        if (thisSearch === searchId) {
            setLoading(false)
        }
    }
}
