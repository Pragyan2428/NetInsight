const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
45,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer({
alpha:true,
antialias:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

document
.getElementById("hero3d")
.appendChild(renderer.domElement);

// Globe

const geometry=new THREE.SphereGeometry(3,64,64);

const material=new THREE.MeshStandardMaterial({

color:0x36BCF7,

wireframe:true,

transparent:true,

opacity:.35

});

const sphere=new THREE.Mesh(
geometry,
material
);

scene.add(sphere);

// Light

const light=new THREE.PointLight(
0xffffff,
2
);

light.position.set(5,5,5);

scene.add(light);

camera.position.z=8;

// Particles

const starsGeometry=new THREE.BufferGeometry();

const stars=[];

for(let i=0;i<4000;i++){

stars.push(

(Math.random()-0.5)*120,

(Math.random()-0.5)*120,

(Math.random()-0.5)*120

);

}

starsGeometry.setAttribute(
'position',
new THREE.Float32BufferAttribute(stars,3)
);

const starsMaterial=new THREE.PointsMaterial({

color:0x00E5FF,

size:0.08

});

const starField=new THREE.Points(
starsGeometry,
starsMaterial
);

scene.add(starField);

// Animation

function animate(){

requestAnimationFrame(animate);

sphere.rotation.y+=0.002;

sphere.rotation.x+=0.0008;

starField.rotation.y+=0.0005;

renderer.render(scene,camera);

}

animate();

window.addEventListener("resize",()=>{

camera.aspect=window.innerWidth/window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(

window.innerWidth,

window.innerHeight

);

});