import { render } from './plants.js'
import { statistic } from './dashboard.js'
import { imagee, RegexName,RegexSName ,pricee, quantityy } from './validation.js'



const closeForm = document.getElementById('closeModal')
const ajouteBtn = document.getElementById('AjouteBtn')
const modifierBtn = document.getElementById('btnModifier')
const submitAjoute = document.getElementById('btnAjoute')
const modal = document.getElementById('modal')
const Form = document.getElementById('plantForm')
const invalidName = document.getElementById('msgInvalideNom')
const invalidSName = document.getElementById('msgInvalideSNom')
const InvalideQuantity = document.getElementById('msgInvalideQuantity')
const InvalidPrice = document.getElementById('msgInvalidePrice')
const InvalideImage = document.getElementById('msgInvalideImage')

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


                 const name = document.getElementById('plantName')
                 if(!RegexName(name.value)){
                     invalidName.classList.remove('hidden')
                     name.classList.add('ring-red-600')
                     return
                 }
                 invalidName.classList.add('hidden')
                 name.classList.remove('ring-red-600')
             
             
             
                 const Sname = document.getElementById('plantSName')
                 if(!RegexSName(Sname.value)){
                     invalidSName.classList.remove('hidden')
                     Sname.classList.add('ring-red-600')
                     return
                 }
                 invalidSName.classList.add('hidden')
                 Sname.classList.remove('ring-red-600')

                 const price = document.getElementById('plantPrice')
                 if(!pricee(price.value)){
                     InvalidPrice.classList.remove('hidden')
                     price.classList.add('ring-red-600')
                     return
                 }
                 InvalidPrice.classList.add('hidden')
                 price.classList.remove('ring-red-600')

                 const quantity = document.getElementById('plantQuantité')
                 if(!quantityy(quantity.value)){
                    InvalideQuantity.classList.remove('hidden')
                    quantity.classList.add('ring-red-600')
                    return
                 }
                InvalideQuantity.classList.add('hidden')
                quantity.classList.remove('ring-red-600')

                 const image = document.getElementById('plantImage')
                 if(!imagee(image.value)){
                    InvalideImage.classList.remove('hidden')
                    image.classList.add('ring-red-600')
                    return
                 }
                InvalideImage.classList.add('hidden')
                image.classList.remove('ring-red-600')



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
        statistic()
        Form.reset()
        modal.classList.add('hidden')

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
            const confirmed =confirm('Voulez-vous vraiment supprimer cette plante ?')
            
            if(!confirmed)
                return
            const idDeleted = String(button.dataset.id)
            const plants = JSON.parse(localStorage.getItem('plants'))|| []

            for(let i = 0 ; i < plants.length ; i++){
                
                if(String(plants[i].id) === idDeleted){

                    console.log(plants[i])
                    plants.splice(i,1)
                    localStorage.setItem('plants',JSON.stringify(plants))
                    render()
                    statistic() 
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
    statistic()
    Form.reset()
    modal.classList.add('hidden')
    idModified = null

})

actionCard()