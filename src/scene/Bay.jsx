import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import { Color, IcosahedronGeometry, BufferGeometry, Float32BufferAttribute, Quaternion, Vector3 } from "three";

import { scroll, smooth, clamp01, spring, reducedMotion, sectionSpan } from "../scroll";
import { targetTexture, wallTexture, WALL_W, WALL_H } from "./textures";

const GROUND = "#e9e7e1";
const SPECIMEN_Y = 1.15;

// One faceted specimen, split into thick triangular fragments that fly apart.
const buildFragments = () => {
  const ico = new IcosahedronGeometry(1, 1).toNonIndexed();
  const p = ico.attributes.position;
  const frags = [];
  const rnd = mulberry(7);
  for (let i = 0; i < p.count; i += 3) {
    const a = new Vector3().fromBufferAttribute(p, i);
    const b = new Vector3().fromBufferAttribute(p, i + 1);
    const c = new Vector3().fromBufferAttribute(p, i + 2);
    const centroid = a.clone().add(b).add(c).divideScalar(3);
    const normal = centroid.clone().normalize();
    frags.push({
      centroid,
      normal,
      geometry: prism(a.sub(centroid), b.sub(centroid), c.sub(centroid), normal, 0.14),
      speed: 0.7 + rnd() * 1.1,
      axis: new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
      spin: (rnd() - 0.5) * 5,
      drop: rnd(),
    });
  }
  return frags;
};

function prism(a, b, c, n, depth) {
  const inset = (v) => v.clone().multiplyScalar(0.82).sub(n.clone().multiplyScalar(depth));
  const [a2, b2, c2] = [a, b, c].map(inset);
  const tris = [
    [a, b, c],
    [a2, c2, b2],
    [a, a2, b], [b, a2, b2],
    [b, b2, c], [c, b2, c2],
    [c, c2, a], [a, c2, a2],
  ];
  const pos = [];
  for (const t of tris) for (const v of t) pos.push(v.x, v.y, v.z);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

function mulberry(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Where the story is, from scroll position alone.
const phase = (mobile) => {
  const { y, vh } = scroll;
  const hero = sectionSpan("top");
  const research = sectionSpan("research");
  const contact = sectionSpan("contact");
  const hp = clamp01(y / Math.max(1, hero.height));
  const rp = clamp01((y + vh * 0.6 - research.top) / research.height);
  const cp = smooth(0.15, 0.85, (y + vh - contact.top) / vh);

  const impact = smooth(0.12, 0.7, hp);
  let explode, reassembled;
  if (mobile) {
    // phones: the bay is seen through bands; progress = how far a band has risen through the screen
    const rise = (id) => {
      const b = sectionSpan(id);
      return clamp01(1 - (b.top - y + b.height / 2) / vh);
    };
    reassembled = smooth(0.12, 0.45, rise("bay-contact"));
    explode = (0.16 * impact + 0.84 * smooth(0.2, 0.65, rise("bay-research"))) * (1 - reassembled);
  } else {
    reassembled = cp;
    explode = (0.16 * impact + 0.84 * smooth(0.0, 0.75, rp)) * (1 - cp);
  }

  // screen x of the specimen, camera distance
  let fx = mobile ? 0.5 : 0.7;
  // phones: specimen high behind the hero copy, then centred for the band windows
  let fy = mobile ? 0.27 + 0.23 * smooth(0.5, 1, hp) : 0.46;
  let dist = mobile ? 11 - 1.5 * smooth(0.5, 1, hp) : 7.1;
  if (!mobile) {
    const r = smooth(0.0, 0.25, rp) * (1 - smooth(0.0, 0.3, (y - research.top - research.height + vh * 0.4) / vh));
    fx += (0.79 - fx) * r;
    dist += (6.2 - dist) * r;
    fx += (0.74 - fx) * cp;
    dist += (8.6 - dist) * cp;
  }
  if (mobile) dist += 3.5 * explode;
  const orbit = 0.55 + (mobile ? explode : rp) * 0.9 - (mobile ? 0 : cp * 1.1);
  return { impact, explode, fx, fy, dist, orbit, reassembled };
};

const Specimen = ({ mobile }) => {
  const frags = useMemo(buildFragments, []);
  const target = useMemo(targetTexture, []);
  const refs = useRef([]);
  const core = useRef();
  const ring = useRef();
  const flash = useRef();
  const group = useRef();
  const s = useRef({ x: 0, v: 0 });
  const q = useMemo(() => new Quaternion(), []);
  const v = useMemo(() => new Vector3(), []);

  // three faces facing the camera carry quadrant targets
  const targeted = useMemo(() => {
    const view = new Vector3(0.55, 0.35, 1).normalize();
    return frags
      .map((f, i) => [i, f.normal.dot(view)])
      .sort((a, b) => b[1] - a[1])
      .filter((_, k) => k === 0 || k === 5 || k === 11)
      .map(([i]) => i);
  }, [frags]);

  useFrame((state, dt) => {
    const d = Math.min(dt, 1 / 30);
    const ph = phase(mobile);
    const e = reducedMotion ? 0.25 : spring(s.current, ph.explode, d);
    frags.forEach((f, i) => {
      const o = refs.current[i];
      if (!o) return;
      const k = Math.max(0, e) * f.speed;
      v.copy(f.normal).multiplyScalar(k * 1.5).add(f.centroid);
      v.y -= e * e * f.drop * 0.5;
      o.position.copy(v);
      o.quaternion.copy(q.setFromAxisAngle(f.axis, e * f.spin));
    });
    core.current.scale.setScalar(0.55 + Math.max(0, e) * 0.08);
    core.current.rotation.y += d * 0.3;
    group.current.rotation.y = reducedMotion ? 0.5 : 0.5 + state.clock.elapsedTime * 0.04;

    // the impact: the one moment red is allowed, as the fracture begins
    const rt = ph.reassembled > 0.001 ? 0 : smooth(0.1, 0.55, ph.explode);
    const r = ring.current;
    r.visible = !reducedMotion && rt > 0.001 && rt < 0.999;
    r.quaternion.copy(state.camera.quaternion);
    r.scale.setScalar(0.4 + rt * 4.2);
    r.material.opacity = (1 - rt) * 0.95;
    flash.current.intensity = reducedMotion ? 0 : Math.sin(rt * Math.PI) * 9;
  });

  return (
    <group position={[0, SPECIMEN_Y, 0]}>
      <group ref={group}>
        {frags.map((f, i) => (
          <group key={i} ref={(el) => (refs.current[i] = el)} position={f.centroid}>
            <mesh geometry={f.geometry} castShadow>
              <meshStandardMaterial color="#efece4" roughness={0.5} flatShading />
            </mesh>
            {targeted.includes(i) && (
              <mesh
                position={f.normal.clone().multiplyScalar(0.004)}
                quaternion={new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), f.normal)}
              >
                <circleGeometry args={[0.15, 40]} />
                <meshStandardMaterial map={target} roughness={0.6} />
              </mesh>
            )}
          </group>
        ))}
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#f2c200" roughness={0.4} flatShading />
        </mesh>
      </group>
      <pointLight ref={flash} position={[1.1, 0.25, 0.9]} color="#d8382c" intensity={0} distance={5} decay={2} />
      <mesh ref={ring} position={[0.95, 0.15, 0.55]} rotation={[0, 1.05, 0]}>
        <ringGeometry args={[0.93, 1, 72]} />
        <meshBasicMaterial color="#d8382c" transparent depthWrite={false} />
      </mesh>
    </group>
  );
};

const Rig = ({ mobile }) => {
  const wall = useMemo(wallTexture, []);
  const { camera, size } = useThree();
  const st = useRef({ fx: { x: mobile ? 0.5 : 0.7, v: 0 }, fy: { x: mobile ? 0.27 : 0.46, v: 0 }, d: { x: mobile ? 11 : 7.1, v: 0 }, o: { x: 0.55, v: 0 }, px: { x: 0, v: 0 }, py: { x: 0, v: 0 } });

  useFrame((_, dt) => {
    const d = Math.min(dt, 1 / 30);
    const ph = phase(mobile);
    const S = st.current;
    const go = (s, t, k = 30, c = 10) => (reducedMotion ? (s.x = t) : spring(s, t, d, k, c));
    const fx = go(S.fx, ph.fx);
    const fy = go(S.fy, ph.fy);
    const dist = go(S.d, ph.dist);
    const orbit = go(S.o, ph.orbit, 20, 9);
    const px = reducedMotion || mobile ? 0 : go(S.px, scroll.pointer.x * 0.18, 18, 8);
    const py = reducedMotion || mobile ? 0 : go(S.py, scroll.pointer.y * 0.1, 18, 8);

    camera.position.set(Math.sin(orbit + px) * dist, SPECIMEN_Y + 0.9 + py * 2, Math.cos(orbit + px) * dist);
    camera.lookAt(0, SPECIMEN_Y, 0);
    const w = size.width;
    const h = size.height;
    camera.setViewOffset(w, h, (0.5 - fx) * w, (0.5 - fy) * h, w, h);
  });

  return (
    <>
      <color attach="background" args={[GROUND]} />
      <fog attach="fog" args={[GROUND, 12, 30]} />
      <hemisphereLight args={["#ffffff", "#a9a397", 1.35]} />
      <directionalLight
        position={[-4, 7, 5]}
        intensity={3.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
      />
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#e2dfd7" roughness={0.95} />
      </mesh>
      <Grid
        position={[0, 0.002, 0]}
        args={[40, 40]}
        cellSize={0.25}
        cellThickness={0.6}
        cellColor="#bfbbb1"
        sectionSize={1}
        sectionThickness={1.1}
        sectionColor="#8f8b82"
        fadeDistance={22}
        fadeStrength={1.4}
        infiniteGrid
      />
      <mesh position={[0, WALL_H / 2, -6.5]} receiveShadow>
        <planeGeometry args={[WALL_W, WALL_H]} />
        <meshStandardMaterial map={wall} roughness={0.9} />
      </mesh>
      <Specimen mobile={mobile} />
    </>
  );
};

// Render only while a window onto the bay is on screen.
const Frameloop = ({ windows }) => {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      setFrameloop(visible.size ? "always" : "never");
    });
    windows().forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [setFrameloop, windows]);
  return null;
};

const findWindows = () => [...document.querySelectorAll("[data-bay-window]")].filter((el) => el.offsetParent !== null);

const Bay = () => {
  const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        shadows="percentage"
        dpr={[1, mobile ? 1.5 : 2]}
        camera={{ fov: 34, near: 0.1, far: 60, position: [4, 1.7, 5] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ scene }) => (scene.background = new Color(GROUND))}
      >
        <Frameloop windows={findWindows} />
        <Rig mobile={mobile} />
      </Canvas>
    </div>
  );
};

export default Bay;
