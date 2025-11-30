import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {


  //toplam:number = 0;
  //sayi1:number=5;
  //sayi2:number=9;
  //Sayi1:string="7";
  toplam:number;
  sayi1:number;
  sayi2:number;
  

  constructor() {
    //this.toplam = this.sayi1 + this.sayi2;
    //console.log('Sonuc : ' , this.toplam);
  }
  topla(s1,s2)
  {
    //this.toplam = s1*1+s2*1      //  inputta  type="number" parametresini kullanmazsan bunu yapmalısın yoksa 1+3 = 13 çıkar 
    this.toplam = s1+s2
    console.log('Sonuc : ' , this.toplam); 
  }
}
