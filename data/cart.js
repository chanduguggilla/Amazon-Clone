export const cart=[] //Now this variable is accessed by outside of cart.js
export function addToCart(productId){
    let matchingItem;
            cart.forEach((cartItem)=>{
                if(productId===cartItem.productId){
                    matchingItem=cartItem;
                }
            });
            if(matchingItem){
                matchingItem.quantity+=1;
            }else{
                cart.push({
                    productId:productId,
                    quantity:1
                });
            }
}