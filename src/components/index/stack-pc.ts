import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { easeInOut } from "motion";

// layer meshes in the model, bottom to top (scripts/build-pc.py builds them)
const LAYERS = ["base", "board", "drives", "cards", "lid", "monitor"];
// how far each layer rises above the one under it when the machine is apart.
// each value clears the parts the layer covers when it sits in place
const LIFT = [0, 0.16, 0.18, 0.18, 0.24, 0.14];
// every gap opens with the scroll. each one takes this part of the scroll,
// and the upper gaps start a little before the lower ones
const SPAN = 0.75;
// the monitor also comes apart front to back, around its picture tube
const MONITOR_FRONT = 0.2;
const MONITOR_BACK = 0.3;
// the widest reach of the model from its axis: the monitor housing when it is apart
const REACH = 0.52;
const FOV = 28;
// one rendered pixel covers this many CSS pixels, for the low resolution of an old console
const PIXEL = 2;
// the machine shows its front, seen a little from the right, and turns this much more over the whole scroll
const START_ANGLE = -0.6;
const TURN = 0.3;
const BLINK_MS = 530;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export type PcScene = {
    setProgress: (progress: number) => void;
    // still: no blinking, for reduced motion
    setStill: (still: boolean) => void;
    dispose: () => void;
};

// the CRT shows a shell prompt
function drawPrompt(context: CanvasRenderingContext2D, cursor: boolean) {
    const { width, height } = context.canvas;
    context.fillStyle = "#0f1411";
    context.fillRect(0, 0, width, height);
    context.fillStyle = "#4fd16e";
    context.font = "bold 30px ui-monospace, Consolas, monospace";
    context.fillText("~$", 12, 38);
    if (cursor) context.fillRect(18 + context.measureText("~$").width, 36, 16, 4);
}

export async function createPcScene(canvas: HTMLCanvasElement, src: string): Promise<PcScene> {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);

    // dusk light, as in the hero painting: warm from the front left, cool from behind
    scene.add(new THREE.HemisphereLight("#f6efe1", "#2c2820", 1.6));
    const key = new THREE.DirectionalLight("#f6efe1", 2.2);
    key.position.set(-1.5, 2, 2);
    const warm = new THREE.DirectionalLight("#d9922e", 1.2);
    warm.position.set(-2, 0.3, 0.5);
    const rim = new THREE.DirectionalLight("#7d98f5", 0.7);
    rim.position.set(1.5, 1, -2);
    scene.add(key, warm, rim);

    const gltf = await new GLTFLoader().loadAsync(src);
    const model = gltf.scene;
    scene.add(model);
    const part = (name: string) => model.getObjectByName(name) ?? new THREE.Object3D();
    const layers = LAYERS.map(part);
    const monitorFront = part("monitor_front");
    const monitorBack = part("monitor_back");
    // hard texels up close. mipmaps stay, or the vent lines flicker when they get small
    model.traverse((node) => {
        const map = node instanceof THREE.Mesh && (node.material as THREE.MeshStandardMaterial).map;
        if (!map) return;
        map.magFilter = THREE.NearestFilter;
        map.minFilter = THREE.NearestMipmapLinearFilter;
        map.needsUpdate = true;
    });

    const height = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).y;
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 128;
    screenCanvas.height = 96;
    const screenContext = screenCanvas.getContext("2d");
    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.magFilter = screenTexture.minFilter = THREE.NearestFilter;
    // glTF UVs start at the top left
    screenTexture.flipY = false;
    const screen = part("screen");
    if (screen instanceof THREE.Mesh) screen.material = new THREE.MeshBasicMaterial({ map: screenTexture });

    let progress = 0;
    let still = false;
    let visible = true;
    let cursorOn = true;
    let frame = 0;

    function render() {
        frame = 0;
        let lift = 0;
        layers.forEach((layer, i) => {
            const start = ((LAYERS.length - 1 - i) / (LAYERS.length - 1)) * (1 - SPAN);
            lift += LIFT[i] * easeInOut(clamp01((progress - start) / SPAN));
            layer.position.y = lift;
        });
        // glTF is Y up, and the front of the machine faces +Z
        const split = easeInOut(clamp01((progress - 0.1) / SPAN));
        monitorFront.position.z = MONITOR_FRONT * split;
        monitorBack.position.z = -MONITOR_BACK * split;

        model.rotation.y = START_ANGLE + TURN * progress;

        // keep the whole stack in frame while it grows
        const top = height + lift;
        const target = new THREE.Vector3(0, top / 2 - 0.03, 0);
        const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
        const distance = Math.max((top / 2 + 0.12) / tan, REACH / (tan * camera.aspect)) + REACH / 3;
        const tilt = 0.3 - progress * 0.08;
        camera.position.set(0, target.y + Math.sin(tilt) * distance, Math.cos(tilt) * distance);
        camera.lookAt(target);
        renderer.render(scene, camera);
    }

    const requestRender = () => {
        if (!frame) frame = requestAnimationFrame(render);
    };

    const resize = new ResizeObserver(() => {
        const { clientWidth, clientHeight } = canvas;
        if (!clientWidth || !clientHeight) return;
        renderer.setSize(Math.ceil(clientWidth / PIXEL), Math.ceil(clientHeight / PIXEL), false);
        camera.aspect = clientWidth / clientHeight;
        camera.updateProjectionMatrix();
        requestRender();
    });
    resize.observe(canvas);

    const watch = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
    });
    watch.observe(canvas);

    const showCursor = (on: boolean) => {
        if (!screenContext) return;
        cursorOn = on;
        drawPrompt(screenContext, on);
        screenTexture.needsUpdate = true;
        requestRender();
    };
    showCursor(true);
    // the cursor blinks only while the canvas is on screen
    const blink = setInterval(() => {
        if (visible && !still) showCursor(!cursorOn);
    }, BLINK_MS);

    return {
        setProgress(value) {
            progress = clamp01(value);
            requestRender();
        },
        setStill(value) {
            still = value;
            if (still) showCursor(true);
        },
        dispose() {
            cancelAnimationFrame(frame);
            clearInterval(blink);
            resize.disconnect();
            watch.disconnect();
            model.traverse((node) => {
                if (!(node instanceof THREE.Mesh)) return;
                node.geometry.dispose();
                (Array.isArray(node.material) ? node.material : [node.material]).forEach((m) => m.dispose());
            });
            screenTexture.dispose();
            renderer.dispose();
        },
    };
}
