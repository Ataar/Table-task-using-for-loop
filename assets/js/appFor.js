


// String Method in JS

// 1) length

//  the length property is used to get the length of a string.
// it return length of sttring in number data type

// syntax:-

// given_string.length


// example:-

// let str = 'Hello Team';
// console.log(str.length);


// let str = ' ';
// console.log(str.length);



// 2) replace() :-

// Syntax

// given_string.replace(searchValue, replaceValue)

// parameters:-

// searchValue-----> to find a char of word   

// replacevalue------> to replace a char with new one of word

// it returns new string


//  let str = 'hi, this is Jaya';

//  let replceStr = str.replace('Jaya','Mahek')

//  console.log(replceStr);
 



// let str = 'hi, this is Jaya. Jaya is clever girle and her mother given 20 rupee to jaya';
// let repStr = str.replace(/jaya/gi,'Mahek')
// console.log(repStr);   // i  ----> regex ka flag == ignore case

// // gi----> global ignore case



// let str = 'Today Is my Birthday so Plz get in Touch';

// let str01 = str.toLowerCase()
// console.log(str01);



// trim()

// let str = ' i love Angular and JS';

// let tm = str.trim();

// console.log(tm);



// charAt()
//get the first  and last char:-

// let str = 'String Methods';

// let char = str.charAt(57);
// let char01 = str.charAt(str.length-2);
// console.log(char); //S
// console.log(char01); //d


// for(let i = 0; i<str.length; i++)
// {
//     console.log(`${i}: ${str.charAt(i)}`);
    
// }

// find even index
// let str = 'Ghandhi Garden';

// for(let i = 0; i<str.length;i+=2)
// {
//     console.log(str.charAt(i));
    
// }



// let str = 'Angular';

// if(str.charAt(2)==='n')
// {
//     console.log('Char Found');
    
// }

// else{
//     console.log('Not Found');
    
// }



//  creates cards using for loop 
// create table using for loop
// make string interpolaton using array of objects
// product task using for loop
// current string methods 


const products = [
  {
    productId: "PRD-1001",
    sku: "LP-DL-15-001",
    productName: "Dell XPS 15",
    brand: "Dell",
    category: "Laptop",
    price: 164999,
    discount: 12,
    stock: 18,
    rating: 4.8,
    seller: "TechWorld",
    warranty: "2 Years",
    status: "Available"
  },
  {
    productId: "PRD-1002",
    sku: "PH-IP-16-002",
    productName: "iPhone 16 Pro",
    brand: "Apple",
    category: "Smartphone",
    price: 139900,
    discount: 5,
    stock: 9,
    rating: 4.9,
    seller: "Apple Store",
    warranty: "1 Year",
    status: "Available"
  },
  {
    productId: "PRD-1003",
    sku: "MN-LG-27-003",
    productName: "LG UltraFine 27",
    brand: "LG",
    category: "Monitor",
    price: 32999,
    discount: 18,
    stock: 26,
    rating: 4.6,
    seller: "Display Hub",
    warranty: "3 Years",
    status: "Available"
  },
  {
    productId: "PRD-1004",
    sku: "HP-SN-004",
    productName: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    price: 28999,
    discount: 10,
    stock: 14,
    rating: 4.7,
    seller: "Sound Zone",
    warranty: "2 Years",
    status: "Limited Stock"
  },
  {
    productId: "PRD-1005",
    sku: "TB-SA-005",
    productName: "Galaxy Tab S10",
    brand: "Samsung",
    category: "Tablet",
    price: 67999,
    discount: 15,
    stock: 0,
    rating: 4.5,
    seller: "Samsung Plaza",
    warranty: "1 Year",
    status: "Out of Stock"
  },
  {
    productId: "PRD-1006",
    sku: "KB-LG-006",
    productName: "MX Mechanical",
    brand: "Logitech",
    category: "Keyboard",
    price: 13999,
    discount: 20,
    stock: 41,
    rating: 4.8,
    seller: "Keyboard Store",
    warranty: "2 Years",
    status: "Available"
  }
];

const tableBody = document.getElementById("tableBody");

for (let i = 0; i < products.length; i++) {

    let badge = "";

    if (products[i].status === "Available") {
        badge = `<span class="badge bg-success">${products[i].status}</span>`;
    }
    else if (products[i].status === "Limited Stock") {
        badge = `<span class="badge bg-warning text-dark">${products[i].status}</span>`;
    }
    else {
        badge = `<span class="badge bg-danger">${products[i].status}</span>`;
    }

    tableBody.innerHTML += `
        <tr>

            <td>${i + 1}</td>

            <td>
                <strong>${products[i].productName}</strong><br>
                <small class="text-muted">${products[i].productId}</small>
            </td>

            <td>${products[i].brand}</td>

            <td>${products[i].category}</td>

            <td>₹${products[i].price.toLocaleString()}</td>

            <td>${products[i].discount}%</td>

            <td>${products[i].stock}</td>

            <td>⭐ ${products[i].rating}</td>

            <td>${products[i].seller}</td>

            <td>${products[i].warranty}</td>

            <td>${badge}</td>

        </tr>
    `;
}

