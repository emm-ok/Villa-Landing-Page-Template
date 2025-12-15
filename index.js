
const icon = document.getElementById("icon");
const btnText = document.getElementById('btn-text');

icon.onclick = function(){
    icon.classList.toggle('click');
    btnText.classList.toggle('text-shift')
}

