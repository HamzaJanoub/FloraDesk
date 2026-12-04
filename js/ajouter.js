import { render } from './plants.js'

const closeForm = document.getElementById('closeModal')
const ajouteBtn = document.getElementById('AjouteBtn')
const modifierBtn = document.getElementById('btnModifier')
const submitAjoute = document.getElementById('btnAjoute')
const modal = document.getElementById('modal')
const Form = document.getElementById('plantForm')

export function ajoute(){

    ajouteBtn.addEventListener('click',()=>{
        modal.classList.remove('hidden')
        modifierBtn.classList.add('hidden')
        submitAjoute.classList.remove('hidden')
    })
    
    closeForm.addEventListener('click',()=>{
        modal.classList.add('hidden')
    })

    Form.addEventListener('submit', (e)=>{
        e.preventDefault()
        const plants = JSON.parse(localStorage.getItem('plants')) || []

        const newPlant = {
            id: Date.now(),
            "name": document.getElementById('plantName').value,
            "scientificName": document.getElementById('plantSName').value,
            "category": document.getElementById('plantCategorie').value,
            "price": Number(document.getElementById('plantPrice').value),
            "quantity": Number(document.getElementById('plantQuantité').value),
            "image": document.getElementById('plantImage').value 
        }

        plants.push(newPlant)
        localStorage.setItem('plants', JSON.stringify(plants))

        render()
        Form.reset()
        modal.classList.add('hidden')
        window.location.reload()
    })
}

const planetPlace = document.getElementById('plantsPlace')
let idModified = null

export function actionCard(){
    planetPlace.addEventListener('click', (e)=>{
        const button = e.target.closest('button')
        if(!button) return
        
        if(button.dataset.action === 'modifier'){
            console.log(button)
            const plants = JSON.parse(localStorage.getItem('plants')) || []
            idModified = String(button.dataset.id)

            modal.classList.remove('hidden')
            submitAjoute.classList.add('hidden')
            modifierBtn.classList.remove('hidden')

            const finded = plants.find(items => String(items.id) === idModified)
            if(!finded) return

            document.getElementById('plantName').value = finded.name
            document.getElementById('plantSName').value = finded.scientificName
            document.getElementById('plantCategorie').value = finded.category
            document.getElementById('plantPrice').value = finded.price
            document.getElementById('plantQuantité').value = finded.quantity
            document.getElementById('plantImage').value = finded.image
        }

        if(button.dataset.action === 'supprimer'){
            const confirmed =confirm('are u dure about that ')
            
            if(!confirmed)
                return
            const idDeleted = String(button.dataset.id)
            const plants = JSON.parse(localStorage.getItem('plants'))|| []

            for(let i = 0 ; i < plants.length ; i++){
                
                if(String(plants[i].id) === idDeleted){

                    console.log(plants[i])
                    plants.splice(i,1)
                    localStorage.setItem('plants',JSON.stringify(plants))
                    window.location.reload()
                    return
                }
                
            }

        }
    })
}

modifierBtn.addEventListener('click', (e)=>{
    e.preventDefault()
    const plants = JSON.parse(localStorage.getItem('plants')) || []

    const newData = plants.map(element =>{
        if(String(element.id) === idModified){
            return {
                ...element,
                name: document.getElementById('plantName').value,
                scientificName: document.getElementById('plantSName').value,
                category: document.getElementById('plantCategorie').value,
                price: Number(document.getElementById('plantPrice').value),
                quantity: Number(document.getElementById('plantQuantité').value),
                image: document.getElementById('plantImage').value        
            }
        }
        return element
    })

    localStorage.setItem('plants', JSON.stringify(newData))
    render()
    Form.reset()
    modal.classList.add('hidden')
    idModified = null
    window.location.reload()
})

actionCard()