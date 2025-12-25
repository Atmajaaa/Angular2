import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api-service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-singleview',
  imports: [],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview {
  // declare an array
  singleproduct:any;
  // create a constructor and initialise objects of apiservice
  constructor(private route:ActivatedRoute,private apiservice:ApiService,private cdr: ChangeDetectorRef){}
  // create ngOnInit function (page load)
  ngOnInit()
  {
    // parameter mapping
    const productid=this.route.snapshot.paramMap.get('titleid');

    if(productid)
    {
      this.apiservice.getsingleProducts(productid).subscribe((data)=>{
        this.singleproduct=data;
        console.log(data);

        this.cdr.detectChanges();
      });
    }
  }

}
