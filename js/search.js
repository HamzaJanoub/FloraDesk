export function FilterBySearch(plants , search){
    return plants.filter((data)=>{
        return data.name.toLowerCase().trim().includes(search.toLowerCase().trim()) || data.scientificName.toLowerCase().trim().includes(search.toLowerCase().trim())
    })
}

export function FilterByCategory(plantes , category){
    return plantes.filter((data)=>{
        return category === "tous" || data.category === category
    })
}

export function FilterByAZ(products,value){
    if(value === 'AZ'){
        return products.sort((a,b)=>{
            return a.name.localeCompare(b.name)
        })
    }
        
    if(value === 'ZA'){
        return products.sort((a,b)=>{
            return b.name.localeCompare(a.name)
        })
    }
    
    if(value === 'croissant')
        return products.sort((a,b) => a.price - b.price);

    if(value === 'decroissant')
        return products.sort((a,b) => b.price - a.price);

    if(value === 'Scroissant')
        return products.sort((a,b) => a.quantity - b.quantity);

    if(value === 'Sdecroissant')
        return products.sort((a,b) => b.quantity - a.quantity);

    return products
}