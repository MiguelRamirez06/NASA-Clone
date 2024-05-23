currentSlideID = 1;

totalSlides = 4;
unoElement = document.getElementById('uno')
dosElement = document.getElementById('dos')
tresElement = document.getElementById('tres')
cuatroElement = document.getElementById('cuatro')


function uno(){
    currentSlideID= 1
    if(currentSlideID ==1){
        unoElement.classList.remove('hidden')
        dosElement.classList.add('hidden')
        tresElement.classList.add('hidden')
        cuatroElement.classList.add('hidden')
    }
}

function dos(){
    currentSlideID= 2
    if(currentSlideID ==2){
        dosElement.classList.remove('hidden')
        unoElement.classList.add('hidden')
        cuatroElement.classList.add('hidden')
        tresElement.classList.add('hidden')

    }
}

function tres(){
    currentSlideID= 3
    if(currentSlideID ==3){
        tresElement.classList.remove('hidden')
        dosElement.classList.add('hidden')
        unoElement.classList.add('hidden')
        cuatroElement.classList.add('hidden')
        

    }
}

function cuatro(){
    currentSlideID= 4
    if(currentSlideID ==4){
        cuatroElement.classList.remove('hidden')
        dosElement.classList.add('hidden')
        unoElement.classList.add('hidden')
        tresElement.classList.add('hidden')
        

    }
}



/*

function next(){
    if(currentSlideID<totalSlides){
        currentSlideID++;
        showSlide()
    }

}

function prev(){

        if(currentSlideID>1)
            {
                currentSlideID--;
                showSlide()
            }
}

function showSlide(){
    
    if(currentSlideID== 1){
        dos.classList.add('hidden')
        tres.classList.add('hidden')
        cuatro.classList.add('hidden')
        uno.classList.remove('hidden')

    }else if(currentSlideID== 2){
        uno.classList.add('hidden')
        tres.classList.add('hidden')
        cuatro.classList.add('hidden')
        dos.classList.remove('hidden')
    }else if(currentSlideID== 3){
        uno.classList.add('hidden')
        dos.classList.add('hidden')
        cuatro.classList.add('hidden')
        tres.classList.remove('hidden')
    }else if(currentSlideID==4 ){
        uno.classList.add('hidden')
        dos.classList.add('hidden')
        tres.classList.add('hidden')
        cuatro.classList.remove('hidden')
    }




}
*/


