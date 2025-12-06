// document.getElementById("btn")
// $("#btn") - if id
// $(".btn") - if class

// btn.addEventListener("click", function () {
//   console.log("Hello")
//   document.getElementById("title").innerText = "New title!"
// })

// $("#btn").click(function () {
//   $("#title").text("New title")
// })

// import Customer from "../../model/Customer.js"

// const customer_1 = new Customer("C001", "shamodha", "kurunegala", 100)
// const customer_2 = new Customer("C001", "shamodha", "kurunegala", 100)

import Customer from "../../model/Customer.js"

const customer_arr = []

$("#btn_save").click(function (event) {
  event.preventDefault()

  const id = $("#customer_id").val()
  const name = $("#customer_name").val()
  const address = $("#customer_address").val()
  const salary = $("#customer_salary").val()

  //   validate data

  const customerObj = new Customer(id, name, address, salary)
  customer_arr.push(customerObj)
  loadTable()
})

const loadTable = () => {
  $("#customer_tbody").empty()

  customer_arr.forEach((customer, index) => {
    const row = `
    <tr>
        <td>${customer.id}</td>
        <td>${customer.name}</td>
        <td>${customer.address}</td>
        <td>${customer.salary}</td>
    </tr>
    `

    $("#customer_tbody").append(row)
  })
}
