import { fetchData } from "./data.js"

const select = document.getElementById('select')
const inpuut = document.getElementById("inpuut")
export async function affichage() {

    const plants = await fetchData()

    const planetPlace = document.getElementById('plantsPlace')
    function render (){
        planetPlace.innerHTML = ""
    let filterb = FilterByCategory(plants,select.value)
        filterb = FilterBySearch(filterb,inpuut.value)
    filterb.forEach(value => {
        const plante = document.createElement('div')
        plante.innerHTML=`
            <div class="flex flex-col bg-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg duration-300">

                <div class="w-full h-52 bg-white overflow-hidden flex items-center justify-center">
                    <img class="w-full h-full object-cover"
                         src="${value.image}"
                         alt="Yucca plant">
                </div>

                <div class="p-4">

                    <h3 class="text-2xl font-bold text-green-900">
                        ${value.name}
                    </h3>

                    <div class="bg-amber-200 w-fit px-4 py-2 mt-3 rounded-full text-amber-700 ring-1 ring-amber-400">
                        <p class="text-2xl">${value.category}</p>
                    </div>

                    <div class="flex items-center justify-between gap-2 mt-5">

                        <div class="flex items-center flex-wrap gap-2">
                            <span class="text-2xl font-semibold">Stock : ${value.quantity} |</span>
                            <span class="text-2xl font-bold text-green-600">${value.price} DH</span>
                        </div>

                        <div class="flex items-center gap-2">

                            <button class="p-2 bg-green-200 rounded-xl hover:ring-2 hover:ring-green-400 duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg"     viewBox="0 0 24 24"     height="34"     width="34"     fill="#48752C">    <path d="M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4 0 0.78,0.15T19.05,3.6L20.43,5q0.3 0.27 0.44 0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3Z"/></svg>
                            </button>


                            <button class="p-2 bg-red-200 rounded-xl hover:ring-2 hover:ring-red-400 duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24"  height="34"  width="34"  fill="#8C1A10"> <path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9Z"/>
                                </svg>
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        
        
        
        
        `
        planetPlace.appendChild(plante)
    });
}
render()

function FilterByCategory(plantes , category){
return plantes.filter((data)=>{
    return category === "tous" || data.category === category
})
}
select.addEventListener('change', render)
render()

function FilterBySearch(plants , search){
    return plants.filter((data)=>{
        return data.name.toLowerCase().includes(search.toLowerCase())
    })
}
inpuut.addEventListener('input',render)
render()

}





