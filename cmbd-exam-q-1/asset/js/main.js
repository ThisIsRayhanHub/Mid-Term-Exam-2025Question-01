const tabs = document.querySelectorAll('.tabBtn');
       const allcontent = document.querySelectorAll('.content');
       const lin = document.querySelector('.line');

        tabs.forEach((tab, index)=>{
            tab.addEventListener('click', (e)=>{
                tabs.forEach(tab=>{tab.classList.remove('active')});
                tab.classList.add('active');
                  
                lin.style.width = e.target.offsetWidth + 'px';
                lin.style.left = e.target.offsetLeft + 'px'
                  allcontent.forEach(content=>{ content.classList.remove('active')})
          
                  allcontent[index].classList.add('active')

            })
          })


        //   * <!-- and js accordion code start hare  --> */

        const items=document.querySelectorAll('.accordin-btn');


            items.forEach(item => item.addEventListener('click',function(){
                const itemToggle= this.getAttribute('aria-expanded');
                for(i=0; i<items.length; i++){

                    items[i].setAttribute('aria-expanded','false')
                    if (itemToggle =='false') {
                    this.setAttribute('aria-expanded','true')
                    }
                }
                
            }))

    /* <!-- or digital clock code start hare  --> */
 
   function desplyTime() {
    let deteTime = new Date();
    let hrs =deteTime.getHours().toString().padStart(2, '0');
    let min =deteTime.getMinutes().toString().padStart(2, '0');
    let sec =deteTime.getSeconds().toString().padStart(2, '0');
    let sesion= document.getElementById('sesion');
     
    if (hrs >=12){
        sesion.innerHTML = 'pm'
    }else{
       sesion.innerHTML ='am'
    }

    document.getElementById('hrs').innerHTML=hrs;
    document.getElementById('min').innerHTML=min;
    document.getElementById('sec').innerHTML=sec;
    
   }
     setInterval(desplyTime,10)