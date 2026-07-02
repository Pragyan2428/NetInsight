function initHero() {

    const canvas = document.getElementById("networkCanvas");

    if (!canvas) return;

    const width = 650;
    const height = 650;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        width / height,
        0.1,
        1000
    );

    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(window.devicePixelRatio);

    renderer.setSize(width, height);

    //------------------------------------

    const globe = new THREE.Mesh(

        new THREE.SphereGeometry(2.2, 64, 64),

        new THREE.MeshBasicMaterial({

            color: 0x36BCF7,

            wireframe: true

        })

    );

    scene.add(globe);

    //------------------------------------

    const starsGeometry = new THREE.BufferGeometry();

    const stars = [];

    for(let i=0;i<2000;i++){

        stars.push(

            (Math.random()-0.5)*80,

            (Math.random()-0.5)*80,

            (Math.random()-0.5)*80

        );

    }

    starsGeometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(stars,3)

    );

    const starField = new THREE.Points(

        starsGeometry,

        new THREE.PointsMaterial({

            color:0xffffff,

            size:0.05

        })

    );

    scene.add(starField);

    //------------------------------------

    function animate(){

        requestAnimationFrame(animate);

        globe.rotation.y+=0.003;

        globe.rotation.x+=0.001;

        starField.rotation.y+=0.0004;

        renderer.render(scene,camera);

    }

    animate();

}

window.addEventListener("load",()=>{

    setTimeout(initHero,300);

});