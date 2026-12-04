
import { render } from "./plants.js ";
export function statistic(){
    const Références = document.getElementById('reference')
    const plants =JSON.parse( localStorage.getItem('plants')
)
    const totalPlants = plants.length
    Références.textContent = totalPlants


    const Stockf = document.getElementById('StockF')
    const stockF = plants.filter((product) => Number( product.quantity) < 5 ).length
    Stockf.textContent = stockF

    const finance = document.getElementById('finance')
    const Vfinance = plants.reduce((total,product)=> total + (product.price * product.quantity) , 0)
    finance.textContent = Vfinance + ' DH'
}
render()