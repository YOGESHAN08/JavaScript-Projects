let react = document.querySelector("#center");

react.addEventListener("mousemove", function (details) {
    let rectangleLOcation = react.getBoundingClientRect();
    let insideReact = (Math.round(details.clientX - rectangleLOcation.left));

    if(insideReact<rectangleLOcation.width/2){
        console.log("left side");
                let redcolor = gsap.utils.mapRange(0,rectangleLOcation.width / 2,0,255,insideReact);
        gsap.to(react, {
            backgroundColor: `rgb(${redcolor},0,0)`,
            ease:Power4.out,
        });
    }
    else{
        console.log("right");
        let bluecolor = gsap.utils.mapRange(rectangleLOcation.width/2,rectangleLOcation.width,0,255,insideReact);
        gsap.to(react, {
            backgroundColor: `rgb(0,0,${bluecolor})`,
            ease:Power4.out,
        });
    }
});

react.addEventListener("mouseleave",function(){
    gsap.to(react,{
        backgroundColor: "white",
    });
});
