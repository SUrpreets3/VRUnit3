let rnd = (l,u) => Math.random() * (u-l) + l
let scene, camera, dart, blocks = [];

let maze = [
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "------------------------------------------x",
  "--------------------------------------xxxxx",
  "xxxx----------------------------------x---x",
  "---x--xxxxxxxx------------------------xx--x",
  "---x---------x--xxxxxxx--x-------------x--x",
  "--xxxxxxxxx--x-----------x----------------x",
  "---x--x--x---x--x--xxxx--x------------xx--x",
  "---------x-----x--------x----------x------x",
  "--x--xx--xxxxx--xxxxxxx--xxxxxxxx--x--xx--x",
  "--x--x-----------------------------x------x",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--x",
];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Block(c,1,r)
      }
      else if(cols[c] == "T"){
        new Tree(c,1,r);
      }else if(cols[c]=="o"){
        new Rock(c,1,r)
      }
    }

  }

  window.onclick = ()=>{
    dart = new Dart();
  } 
  for(let i = 0; i < 20; i++){
    let x = rnd(-10,10);
    let z = rnd(-10,10);
    blocks.push(new Block(x,z));
  }
  setTimeout(loop,100);
})

function loop(){
  for(let block of blocks){
    if(dart && distance(block.obj,dart.obj) < 1){
      block.obj.setAttribute("opacity",0);
    }
  }
  if(dart){
    dart.fly();
  }
  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}