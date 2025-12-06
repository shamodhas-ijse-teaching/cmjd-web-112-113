// const btn = document.getElementById("btn")

// btn.addEventListener("click", function () {
//   console.log("Hello")
//   document.getElementById("title").innerText = "New title!"
// })

// document.getElementById("btn2").addEventListener("click", function () {
//   let name = document.getElementById("input_name").value
//   console.log(name)

//   document.getElementById("output_name").innerText = name
// })

let nameList = []

document.getElementById("btn2").addEventListener("click", function () {
  let name = document.getElementById("input_name").value
  console.log(name)

  nameList.push(name)
  updateTable()
})

function updateTable() {
  let tbody = document.getElementById("table_body")
  tbody.innerHTML = ""

  // nameList.forEach(() => {}) - callback
  nameList.forEach((item, index) => {
    console.log(item)
    //  backtic - `` (upper tab key,  esc )
    // let row = `hello ${item}` // "hello " + item

    let row = `
    <tr>
        <td>${index + 1}</td>
        <td>${item}</td>
    </tr>
    `

    tbody.innerHTML += row
  })
}
