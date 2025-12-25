import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Singleview } from './singleview/singleview';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {path:"",component:Home},
    {path:'product',component:Product},
    {path:'singleview-list/:titleid',component:Singleview}
];
