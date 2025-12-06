// Asynchronous

// console.log("Hello 1")

// console.log("Hello 2")

// setTimeout(() => {
//   console.log("Hello 3")
// }, 2000)

// console.log("Hello 4")

// // 1,2,3,4
// // 1,2,4,3

// Fetch

const getData = async () => {
  try {
    // const response = fetch("https://jsonplaceholder.typicode.com/posts")
    // response
    //   .then((res) => {
    //     console.log(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })

    // Async/Await
    const response = await fetch("https://jsonplaceholder.typicode.com/posts")

    console.log(response)
  } catch (err) {
    console.error(err)
  }
  //   Promise
}

getData()
