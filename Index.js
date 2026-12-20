let angka = 2
// while(count <= 10){
//   console.log(count - 1)
//   count = count + 1
// }
let i = 5
for(i; i < 10; i= i+5){
  console.log(i)
}
const text= document.querySelector(".text")
const btncek= document.querySelector(".btn-cek")
const btntambah= document.querySelector(".btn-tambah")
const btnreset= document.querySelector(".btn-reset")
const input= document.querySelector(".input")
const p= document.querySelector(".p")
let count = 0
let banding;

btntambah.addEventListener('click', function(){
  let value= parseInt(input.value)
  if(!parseInt(value) || value===""){
    console.log('not way')
    input.value=""
    return
  }
  banding = value
})


  btncek.addEventListener('click', function() {
    function click(){
      if(banding === undefined || banding === "" || count === typeof(null)){
        return
      }
      
const elementH1= document.createElement('h1')
    let teks;
    elementH1.textContent = count = count + 1
      if(count === banding){
       teks = 'succes'
    text.appendChild(elementH1)
      }else if(count < banding){
        teks = 'failed'
    text.appendChild(elementH1)
      } else{
        count = undefined
        teks = "tidak dapat menambah angka lagi"
      }
      console.log(count)
    p.textContent= teks
    }
    click()
  })

btnreset.addEventListener('click', function(){
  count = null
  input.value=""
  banding=undefined
  text.textContent = ""
  p.textContent = ""
})