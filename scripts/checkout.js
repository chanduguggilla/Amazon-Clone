import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts,loadProductsFetch} from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage(){
    try{

        // throw 'Error 1';
        
        await loadProductsFetch();
        await new Promise((resolve,reject)=>{
            // throw 'Error 2'; //1st way to create an error manually inside a Promise 
            loadCart(()=>{
                //reject('Error 3'); //reject creates an error in future 
                resolve();
            });
        });
    } catch(error){
        console.log('Unexpected Error.Please try again later.');
    }
    renderOrderSummary();
    renderPaymentSummary();
}
loadPage();

/*
Promise.all([
    loadProductsFetch(),
    new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    })
]).then(()=>{ //then will work after completion of resolve function and also resolve and then can pass the parameters and arguments.
    renderOrderSummary();
    renderPaymentSummary();
});
*/
/*
loadProducts(()=>{
    renderOrderSummary();
    renderPaymentSummary();
});
*/