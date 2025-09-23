import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts,loadProductsFetch} from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage(){
    await loadProductsFetch();
    await new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    });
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