const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
const cubegeo = new THREE.BoxGeometry(2,2,3);
const cubemat = new THREE.MeshStandardMaterial({color:"red"});
// For Physical material and standard material we need lights 
// Adding Lights
//Ambient light is nothing but light comes from all directions
/*let ambilight = new THREE.AmbientLight("white",0.1); //0 is less or low and 1 is max it is normal but you can extend it upto 5 
scene.add(ambilight);
// Directional Light comes from one direction
// you can use directionallight helper for seeing that from which direction the light is coming  
let direlight = new THREE.DirectionalLight("white",1);
direlight.position.set(2,2,0);
scene.add(direlight);
/*Point light comes from specific point 
you can use pointlight helper to know from which direction the light is coming
let pointlight = new THREE.PointLight("white",1,100);
pointlight.position.set(2,2,2);
scene.add(pointlight);*/
/*Spot light gives the light on a specific area
you can use spotlight helper to know from which side the the light is coming */
let spotlight = new THREE.SpotLight("white",1,100);
spotlight.position.set(2,2,2);
scene.add(spotlight); 
const cube = new THREE.Mesh(cubegeo,cubemat);       
scene.add(cube);
camera.position.z = 8;
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.render(scene, camera);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
const mouse = {
    x:0,
    y:0,
}
// Raycaster complete detailed information 
window.addEventListener("mousemove",function (e){
    mouse.x = e.clientX/window.innerWidth;
    mouse.y = e.clientY/window.innerHeight;
});
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
function onPointerMove(event){
    pointer.x = (event.clientX/window.innerWidth)*2-1;
    pointer.y = -(event.clientY/window.innerHeight)*2+1;
    raycaster.setFromCamera(pointer,camera);
    let intersects = raycaster.intersectObjects([cube]);
    if (intersects.length>0){
        intersects[0].object.material.color.set("white");
    }

}
window.addEventListener("mousemove", onPointerMove);
let isHovered = false;
const originalColor = "red";

window.addEventListener("mousemove", (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    let intersects = raycaster.intersectObjects([cube]);
    
    if (intersects.length > 0) {
        intersects[0].object.material.color.set("white");
        isHovered = true;
    } else {
        if (isHovered) {
            cube.material.color.set(originalColor);
            isHovered = false;
        }
    }
});

let clock = new THREE.Clock();
function animate(){
    window.requestAnimationFrame(animate);
    renderer.render(scene,camera);
    cube.lookAt(new THREE.Vector3(mouse.x-0.5,-mouse.y+0.5,1))  
}
animate(); 
window.addEventListener("resize",function(e){
    camera.aspect=window.innerWidth/window.innerHeight;
    renderer.setSize(window.innerWidth/window.innerHeight);
    camera.updateProjectionMatrix();
});

