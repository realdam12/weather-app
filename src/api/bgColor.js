import sunny from '../img/1.jpg'
import cloudy from '../img/cludy.jpg'
import rain from '../img/rain.jpg'
import smog from '../img/smog.jpg'
import snow from '../img/snow.jpg'
import lightning from '../img/lightning.jpg'
import drizzling from '../img/drizzling.jpg'

const bgImage = (img) => `url("${img}") center/cover no-repeat`

export const getColorByWeatherId = (weatherId) => {

    if (weatherId === 800)
        return bgImage(sunny)

    const group = Math.floor(weatherId / 100)

    switch (group) {
        case 2: return bgImage(lightning)
        case 3: return bgImage(drizzling)
        case 5: return bgImage(rain)
        case 6: return bgImage(snow)
        case 7: return bgImage(smog)
        case 8: return bgImage(cloudy)
        default: return bgImage(sunny)
    }
}