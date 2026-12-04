
export async function fetchData(){

    const saveData = localStorage.getItem('plants')
    const plants = JSON.parse(saveData) || []

    if(plants.length > 0){
        return plants
    }

    try{
        const bdata = await fetch('./data/plants.json')
        if(!bdata.ok){
            throw new Error ('fetch problem')
        }
        const data = await bdata.json()
        console.log(data)
        localStorage.setItem('plants',JSON.stringify(data.plants))
        return data.plants

}catch(error){
    console.log('fetch problem catched')
    throw error
}

}
