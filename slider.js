let images = ['images1/template_coffee.jpg','images1/hf.png','images1/2img.jpg'];
let i = 0;
let x;
let y;
let z;
    function mation () {
        i = (i+1)%images.length;
    }
function slider() {
    let img = images[i];
    x = document.querySelector('.js-center');
    y = x.style.background = `url('${img}') no-repeat center/cover`;
}

slider()
let auto = setInterval(
     function mot() {
        mation()
        slider()
        
     } , 3000
);