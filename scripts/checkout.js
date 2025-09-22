import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";

new Promise((resolve)=>{
    loadProducts(()=>{
        resolve();
    });
}).then(()=>{ //then will work after completion of resolve function and also resolve and then can pass the parameters and arguments.
    renderOrderSummary();
    renderPaymentSummary();
});
/*
loadProducts(()=>{
    renderOrderSummary();
    renderPaymentSummary();
});
*/