

function PatchUser({id}) {
  async function patchFetch() {
    const reslove  = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
      method:"PATCH",
      headers:{
      "Content-Type":"application/json"
      },
      body:JSON.stringify()
    })
  }
}

export default PatchUser;