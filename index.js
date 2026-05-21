 document.addEventListener("DOMContentLoaded", () => {

    const btnAll=document.querySelector(".btn1");
    const btnDesign=document.querySelector(".btn2");
    const btnPhoto=document.querySelector(".btn3");

    const cards=document.querySelectorAll(".img");

    // Categorías de diseño y fotografía
    const design=[5,1,0];
    const photo=[3,4,2];

      //mostrar todos los elementos
      btnAll.addEventListener("click",()=>{
          cards.forEach(card=> {
            card.style.display="block";
          });


          btnAll.style.backgroundColor="black";
          btnAll.style.color="white"; 

          btnDesign.style="none";
          btnPhoto.style="none";
      });
       // mostrar elemento design

      btnDesign.addEventListener("click",()=>{
          cards.forEach((card,index)=>{ 

            if(design.includes(index)){
              card.style.display="block";
            
            }  else{
                card.style.display="none";
                
              }

          });


          btnDesign.style.backgroundColor="black";
          btnDesign.style.color="white";

          btnAll.style="none";
          btnPhoto.style="none";
          

      });    
                // mostrar elemento photo
            btnPhoto.addEventListener("click",()=>{
              cards.forEach((card,index)=>{
                if(photo.includes(index)){
                  card.style.display="block";

                } else{
                  card.style.display="none";
                  
                }
              });


              btnPhoto.style.backgroundColor="black";
              btnPhoto.style.color="white";

              btnAll.style="none";
              btnDesign.style="none";

            });


            

  });
            
     


// Esperar a que el DOM esté completamente cargado
/*document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar botones y elementos de la galería
    const btnAll = document.querySelector('.btn1');
    const btnDesign = document.querySelector('.btn2');
    const btnPhoto = document.querySelector('.btn3');
    const items = document.querySelectorAll('.section .img');

    // Función principal para filtrar los elementos
    const filterItems = (category) => {
        items.forEach(item => {
            if (category === 'all' || item.classList.contains(category)) {
                item.style.display = 'block'; // Mostrar
            } else {
                item.style.display = 'none';  // Ocultar
            }
        });
    };

     
    // Escuchadores de eventos para los botones
    btnAll.addEventListener('click', () => filterItems('all'));
    btnDesign.addEventListener('click', () => filterItems('design'));
    btnPhoto.addEventListener('click', () => filterItems('photo'));
});

 NOTA: Para que esto funcione, asegúrate de que cada elemento de la galería tenga una clase que corresponda a su categoría (por ejemplo, 'design' o 'photo') consulta el html la section img.
*/
