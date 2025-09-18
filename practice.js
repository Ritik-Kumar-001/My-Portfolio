function moveminicircle(){
    window.addEventListener("mousemove", function(dets){
        document.querySelector("#minicircle").style.trasform = `translate(${dets.clientX}px, ${dets.clientY}px)`;
    })
}

moveminicircle();

function circleMouseFollower(){
    window.addEventListener("mousemove", function(dets){
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)`;
    })
}

circleMouseFollower();