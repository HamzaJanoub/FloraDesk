export const APIulr = 'https://simplonline-v3-prod.s3.eu-west-3.amazonaws.com/media/file/json/plants-6b0d395414a78018518164.json'

export async function fetchData(){
    try{
        const bdata = await fetch(APIulr)
        if(!bdata.ok){
            throw new Error ('fetch problem')
        }
        const data = await bdata.json()
        console.log(data)
    

}catch(error){
    console.log('fetch problem catched')
    throw error
}

}
fetchData()