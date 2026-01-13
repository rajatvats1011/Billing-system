let subTotal = 0;
let gstrate = 18;

document.getElementById("date").innerText = new Date().toLocaleDateString()


const pricelist = {
  Rajma_chawal : 40,
  Kadhi_chawal : 30,
  Briyani : 30,
  Aloo_Khasta : 20
};

function setPrice(){
  let item = document.getElementById("Item").value;
  let amt = document.getElementById("Amt");

  if(item !==""){
    amt.value = pricelist[item];
  }
  else{
    amt.value = "";
  }
}




function addItem(){
   let item =  document.getElementById("Item").value;
   let qty = document.getElementById("Qty").value;
   let amt = document.getElementById("Amt").value;

   let amount = amt * qty;
      subTotal += amount;

let gst = (subTotal * gstrate) /100
let grandTotal = subTotal + gst;

let row = `
 <tr>
   <td>${item}</td>
   <td>${qty}</td>
   <td>${amt}</td>
 </tr>


`;

document.getElementById("billItems").innerHTML += row;
document.getElementById("subtotal").innerText = subTotal.toFixed(2);
document.getElementById("gst").innerText  = gst.toFixed(2);
document.getElementById("grandTotal").innerText = grandTotal.toFixed(2)

document.getElementById("Item").value = "";
document.getElementById("Qty").value = "1";
document.getElementById("Amt").value = "";

}

function printbill(){
    window.print()
}