import { Component } from '@angular/core';
import { ApiService } from '../api-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
//any number or type of data
  products:any[]=[];
//calling apiservice from service.ts
  constructor(private apiservice:ApiService) {}
  ngOnInit(){  //store product from http into array
    this.apiservice.getProduct().subscribe((data: any) => {
      this.products = data;
  })

}
}