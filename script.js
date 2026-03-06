const Engine = Matter.Engine,
Render = Matter.Render,
Runner = Matter.Runner,
Bodies = Matter.Bodies,
Composite = Matter.Composite,
Events = Matter.Events,
Mouse = Matter.Mouse,
MouseConstraint = Matter.MouseConstraint,
Common = Matter.Common; 

const engine = Engine.create();
const world = engine.world;

const render = Render.create({
    element: document.body,
    engine: engine,
    options: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: "transparent"
    }
});

Render.run(render);
const runner = Runner.create();
Runner.run(runner, engine);

const colorListItems = document.querySelectorAll("#color-source li");
const colors = Array.from(colorListItems).map((li) => li.textContent.trim());

const sceneContainer = document.getElementById("scene-container");

const bodies = [];

const audioCtx = new (window.AudioContext || window.webkitAucioContext)();

function playCollisionSound(velocity) {
    if (audioCtx.state === "suspended") audioCtx.resume();

    const intensity = Math.max(0, Math.min(velocity / 15, 1));
    if (intensity < 0.1) return;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const baseFreq = 300 + Math.random() * 200;
    osc.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
    osc.type = "sine";

    const now = audioCtx.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(intensity * 0.3, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.start(now);
    osc.stop(now + 0.15);
}

Events.on(engine, "collisionStart", (event) => {
    const pairs = event.pairs;
    if (pairs.length > 8) return;
    
     for (let i = 0; i < pairs.length; i++) {
        const pair = pairs[i];
        const speedA = pair.bodyA.velocity
        ? Math.hypot(pair.bodyA.velocity.x, pair.bodyA.velocity.y)
        : 0;
        const speedB = pair.bodyB.velocity
        ? Math.hypot(pair.bodyB.velocity.x, pair.bodyB.velocity.y)
        : 0;
        const impact = speeddA + speedB;

        playCollisionSound(impact);
        
     }
});

function createWalls() {
    const thickeness = 100;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const spawHeight = 4000;

    const existing = Composite.allBodies(world).filter((b) => b.label === "wall" || b.label === "floor");
    Composite.remove(world, existing);

    const walls = [
        Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, {
            isStatic: true,
            label: "floor",
            friction: 0.5 
        }),

          Bodies.rectangle( 0 - thickness / 2, height - (height + apawnHeight) / 2, thickness, height + spawHeight, {
            isStatic: true,
            label: "wall",
            friction: 0
          }
        ),

          Bodies.rectangle(width + thickness / 2, height - (height + spawnHeight) / 2, thickness, height + spawnHeight,{
            isStatic: true,
            label: "wall",
            friction: 0 
        }
    )
      
    ];


}