
export async function fetchData(){
    try{
        const bdata = await fetch('./data/plants.json')
        if(!bdata.ok){
            throw new Error ('fetch problem')
        }
        const data = await bdata.json()
        console.log(data)
        return data.plants
        

}catch(error){
    console.log('fetch problem catched')
    throw error
}

}
