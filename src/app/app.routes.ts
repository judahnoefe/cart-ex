import { Routes } from '@angular/router';
import { ProductListComponent } from './productlist/productlist.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [
    {path: "", component: ProductListComponent},
    {path: "cart", component: CartComponent}
];
