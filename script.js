const  parent = document.querySelector(".parent"); 


parent.addEventListener("click" , (e)=>{
   console.log(e); 
   const child = e.target; 
   console.log(child); 
   
  document.body.style.backgroundColor = child.id ; 
  
   
}); 