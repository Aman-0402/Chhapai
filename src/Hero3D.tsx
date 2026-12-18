import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping, AmbientLight, DirectionalLight, Group, Material, Mesh, PMREMGenerator, PerspectiveCamera,
  PointLight, SRGBColorSpace, Scene, WebGLRenderer,
  BoxGeometry, CylinderGeometry, MeshStandardMaterial,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Four sheets in the four ink colours, fanned like a riffled stack, and a roll of paper beside them. */
function build() {
  const inks = [0x00a8e8, 0xe6007e, 0xffd400, 0x1a1a2e];
  const sheets: Mesh[] = inks.map((c) => new Mesh(new BoxGeometry(3, 0.07, 4.1), new MeshStandardMaterial({ color: c, roughness: 0.45 })));
  const pile = new Group();
  sheets.forEach((s, i) => {
    s.position.y = i * 0.2;
    pile.add(s);
  });
  const white = new MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.8 });
  const base = new Mesh(new BoxGeometry(3.05, 0.5, 4.15), white);
  base.position.y = -0.35;
  pile.add(base);

  const roll = new Group();
  const paper = new Mesh(new CylinderGeometry(0.95, 0.95, 3.2, 36), white);
  const core = new Mesh(new CylinderGeometry(0.34, 0.34, 3.3, 20), new MeshStandardMaterial({ color: 0xb98a52, roughness: 0.7 }));
  const band = new Mesh(new CylinderGeometry(0.97, 0.97, 0.5, 36), new MeshStandardMaterial({ color: 0xe6007e, roughness: 0.4 }));
  band.position.y = 0.6;
  roll.add(paper, core, band);
  roll.rotation.z = Math.PI / 2;
  roll.position.set(-2.7, -0.1, 0.4);

  const rig = new Group();
  rig.add(pile, roll);
  rig.position.y = 0.2;
  rig.scale.setScalar(0.52);
  const group = new Group();
  group.add(rig);

  const tick = (t: number, px: number, py: number) => {
    rig.rotation.y = -0.6 + t * 0.28 + px * 0.25;
    rig.rotation.x = 0.4 + py * 0.1;
    // The sheets fan out and close again, one after another.
    sheets.forEach((s, i) => {
      const open = (Math.sin(t * 1.1 - i * 0.5) + 1) / 2;
      s.rotation.y = (i - 1.5) * 0.22 * open;
      s.position.y = i * (0.2 + open * 0.22);
    });
    roll.rotation.x = t * 0.9;
  };
  return { group, tick };
}

/** Turning sheets and a paper roll that lean towards the pointer. Drawing stops off screen and in hidden tabs. */
export default function Hero3D() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(new AmbientLight(0xffffff, 0.5));
    const key = new DirectionalLight(0xffffff, 2.4);
    key.position.set(3, 5, 5);
    scene.add(key);
    const glow = new PointLight(0xe6007e, 50, 16);
    glow.position.set(-4, -1, 3);
    scene.add(glow);

    const { group, tick } = build();
    scene.add(group);

    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 1, 12);

    const size = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(host);

    let px = 0;
    let py = 0;
    const move = (e: PointerEvent) => {
      px = (e.clientX / innerWidth - 0.5) * 2;
      py = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener("pointermove", move, { passive: true });

    let onScreen = true;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(host);

    let frame = 0;
    let turn = 0;
    let last = performance.now();
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!onScreen || document.hidden) {
        last = now;
        return;
      }
      turn += (now - last) / 1000;
      last = now;
      tick(turn, px, py);
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      resize.disconnect();
      seen.disconnect();
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: Material) => m.dispose());
      });
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={box} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] md:block" aria-hidden />;
}
