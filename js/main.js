import { fetchData } from './data.js'
import {affichage} from'./plants.js'
import {ajoute} from './ajouter.js'
import { statistic } from './dashboard.js'
import { meteo } from './weather.js'



async function init() {
    await fetchData()
    affichage()
    ajoute()
    statistic()
    meteo()

}
init()