
export function formatProduct(prod:any, saved:any){
    
        saved.title=prod.title,
        saved.description= prod.description,
        saved.id=prod._id,
        saved.price=prod.price
    
    
}