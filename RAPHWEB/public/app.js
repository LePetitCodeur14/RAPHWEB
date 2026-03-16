
async function login(){
let id=document.getElementById("id").value
let code=document.getElementById("code").value

let res=await fetch("/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({id,code})
})

let data=await res.json()

document.getElementById("result").innerText =
data.success ? "Connexion réussie" : "Erreur"
}

function getForm(){
return{
id:document.getElementById("id").value,
code:document.getElementById("code").value,
prenom:document.getElementById("prenom").value,
nom:document.getElementById("nom").value,
qr:document.getElementById("qr").value,
numero:document.getElementById("numero").value,
hasCode:document.getElementById("hasCode").checked,
hasNumber:document.getElementById("hasNumber").checked
}
}

async function createAccount(){
let acc=getForm()

await fetch("/create",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(acc)
})

document.getElementById("msg").innerText="Compte créé"
}

async function updateAccount(){
let acc=getForm()

await fetch("/update",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(acc)
})

document.getElementById("msg").innerText="Compte modifié"
}
