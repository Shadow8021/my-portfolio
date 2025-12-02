async function getUsers() {
  let response= await fetch("https://jsonplaceholder.typicode.com/users")
    if(response.ok===true){
      return response.json()
    }
    throw new Error("impossible se connecter au seveur")
    
}
getUsers().then(users=>users.map((el)=>console.log(el.name)
))

let fruits= ["martial","shadow","mercredi","samedi","lundi"]

fruits.map((el)=>{
  console.log(el);
  
})