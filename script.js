
//  hamme skhna hain factory bana na   app ak bar blue print bana doo ke objecct
//  kesha dekhega and hum log new new object with different value bana paengai 
// yahi upar upar se poore kaam hai  oops  main 


//  this is constructor function   

// function CreatePencil( name, price ,color,company , piiioo){        // this hole is your factory 
//   this.name = name;                                   
//   this.price=  price ;
//   this.color= color;
//   this.company= company; 
//   this.piiioo=piiioo;
//   this.write= function( text ){         /// this.write is a function
//     let h1 = document.createElement("h1");
//     h1.textContent= text;
//     h1.style.color= color;   
//     document.body.appendChild( h1);
    
//   }
  
// }
// let pencil2 =new CreatePencil("rohir ",50,"red"," babu ka ","kaa be mdad ooooo");
// let pencil1 =new CreatePencil("0M",10,"blue"," om kaa" ,"kaa be mdad ");



























//  ''''''''''''''' prototype  padh loo ''''''''''''''''''''
//              CreatePencil.prototype.company="omomomoomo"

//      agar thumara constructor function  koi field apne prototype me atttach ker le to uss constructor se banne 
//     wale    sabhi new instances yani kii object ke pass oo field automaticsally challi  jati hai 
           
// function CreatePencil( name, price ,color){        // this hole is your factory 
//   this.name = name;                                   
//   this.price=  price ;
//   this.color= color;
//   this.write= function( text ){         /// this.write is a functio
//     let h1 = document.createElement("h1");
//     h1.textContent= text;
//     h1.style.color= color;   
//     document.body.append( h1);

    
//   };
  
// }

// CreatePencil.prototype.company="oomo";
 
// let pencil3 =new CreatePencil("rohir ",50,"red");
// let pencil4 =new CreatePencil("0M",10,"BLACK");




























//  '''''''''''''''''''''' using prototype we change ''''''''''''''''''

// function CreatePencil( name, price ,color,company){        // this hole is your factory 
//   this.name = name;                                   
//   this.price=  price ;
//   this.color= color;
//   this.company = " ommommo ";
//   this.company= company; 

// }


// CreatePencil.prototype.write= function( text ){         /// this.write is a functio
//    console.log(this)
//     let h1 = document.createElement("h1");
//     h1.textContent= text;                     //this ka mtbl object ka text change ker rehai ahoo 
//     h1.style.color= this.color;                    //this ka mtbl object ka corlo change ker rehai ahoo
//     document.body.appendChild( h1);

    
//   }
// let pencil5 =new CreatePencil("rohir ",50,"red"," babu ka ");
// let pencil6 =new CreatePencil("0M",10,"BLACK"," om kaa");  
// let pencil7 =new CreatePencil("rohirdkcdm ",50000,"yellow"," babu sdkdka ");
// let pencil8 =new CreatePencil("0kcfdlM",10000,"blue"," om kdlc,aa");






function CreatePencil ( naam , company , price , color ){
  this.naam = naam ;
  this.company= "ommmmmm";
  this.price= price;
  this.color = color;
}

CreatePencil.prototype.write = Function (text) 
{
let h1 =document.createElement ("h1");
h1.textContent= text;
h1.style.color = this.color ;
document.body.appendChild( h1);



} 

let p1 = new CreatePencil=( "om" , "omm", 10, "black " )