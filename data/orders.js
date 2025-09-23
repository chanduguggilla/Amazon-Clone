export const orders=JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order){
    orders.unshift(order); //Unshift makes order placed in front of array
    saveToStorage();
}
function saveToStorage(){
    localStorage.setItem('orders',JSON.stringify(orders));
}