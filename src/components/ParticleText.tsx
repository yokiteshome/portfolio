import React, { useEffect, useRef } from "react";
import * as THREE from "three";
// @ts-ignore
import { FontLoader } from "three/examples/jsm/loaders/FontLoader";

const VERTEX_SHADER = `
  attribute float size;
  attribute vec3 customColor;
  varying vec3 vColor;
  void main() {
    vColor = customColor;
    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
    gl_PointSize = size * ( 300.0 / -mvPosition.z );
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 color;
  uniform sampler2D pointTexture;
  varying vec3 vColor;
  void main() {
    gl_FragColor = vec4( color * vColor, 1.0 );
    gl_FragColor = gl_FragColor * texture2D( pointTexture, gl_PointCoord );
    if (gl_FragColor.a < 0.1) discard;
  }
`;
const FONT_URL =
  "https://res.cloudinary.com/dydre7amr/raw/upload/v1612950355/font_zsd4dr.json";
const PARTICLE_URL =
  "https://res.cloudinary.com/dfvtkoboz/image/upload/v1605013866/particle_a64uzf.png";

interface ParticleTextProps {
  text?: string;
  height?: number;
  textSize?: number;
  color?: number;
}

const ParticleText = ({
  text = "Yordanos\nIS NOW",
  height = 220,
  textSize = 120,
  color,
}: ParticleTextProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useEffect(() => {
    // Always cleanup previous canvas before creating a new one
    if (mountRef.current) {
      while (mountRef.current.firstChild) {
        mountRef.current.removeChild(mountRef.current.firstChild);
      }
    }
    let renderer, scene, camera, particles, geometryCopy, planeArea;
    let animationId;
    let width = mountRef.current?.offsetWidth || 720;
    let heightPx = height;
    let mouse = new THREE.Vector2(-200, 200);
    let buttom = false;
    let colorChange = new THREE.Color();
    let raycaster = new THREE.Raycaster();
    let currenPosition = null;
    // currentScale is used to scale particle sizes and geometry based on container width
    let currentScale = Math.min(1.8, Math.max(0.5, width / 800));
    const data = {
      text: text,
      amount: 3500,
      particleSize: 2.5,
      particleColor: color,
      textSize: textSize,
      area: 250,
      ease: 0.02,
    };

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(65, width / heightPx, 1, 10000);
    camera.position.set(0, 0, 100);

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Load font
    const fontLoader = new FontLoader();
    fontLoader.load(FONT_URL, (font) => {
      createText(font);
    });

    function visibleHeightAtZDepth(depth, camera) {
      const cameraOffset = camera.position.z;
      if (depth < cameraOffset) depth -= cameraOffset;
      else depth += cameraOffset;
      const vFOV = (camera.fov * Math.PI) / 180;
      return 2 * Math.tan(vFOV / 2) * Math.abs(depth);
    }
    function visibleWidthAtZDepth(depth, camera) {
      const height = visibleHeightAtZDepth(depth, camera);
      return height * camera.aspect;
    }
    function distance(x1, y1, x2, y2) {
      return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
    }

    function createText(font) {
      let thePoints = [];
      let shapes = font.generateShapes(data.text, data.textSize);
      let geometry = new THREE.ShapeGeometry(shapes);
      geometry.computeBoundingBox();
      const xMid =
        -0.5 * (geometry.boundingBox.max.x - geometry.boundingBox.min.x);
      const yMid =
        (-0.5 * (geometry.boundingBox.max.y - geometry.boundingBox.min.y)) /
        2.85;
      geometry.center();
      let holeShapes = [];
      for (let q = 0; q < shapes.length; q++) {
        let shape = shapes[q];
        if (shape.holes && shape.holes.length > 0) {
          for (let j = 0; j < shape.holes.length; j++) {
            let hole = shape.holes[j];
            holeShapes.push(hole);
          }
        }
      }
      shapes.push.apply(shapes, holeShapes);
      let colors = [];
      let sizes = [];
      for (let x = 0; x < shapes.length; x++) {
        let shape = shapes[x];
        const amountPoints =
          shape.type === "Path" ? data.amount / 2 : data.amount;
        let points = shape.getSpacedPoints(amountPoints);
        points.forEach((element) => {
          const a = new THREE.Vector3(element.x, element.y, 0.5);
          thePoints.push(a);
          colors.push(colorChange.r, colorChange.g, colorChange.b);
          sizes.push(1);
        });
      }
      let geoParticles = new THREE.BufferGeometry().setFromPoints(thePoints);
      geoParticles.translate(xMid, yMid, 0);
      geoParticles.setAttribute(
        "customColor",
        new THREE.Float32BufferAttribute(colors, 3)
      );
      geoParticles.setAttribute(
        "size",
        new THREE.Float32BufferAttribute(sizes, 1)
      );
      const sprite = new THREE.TextureLoader().load(PARTICLE_URL);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          color: { value: new THREE.Color(color) },
          pointTexture: { value: sprite },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        transparent: true,
      });
      materialRef.current = material;
      particles = new THREE.Points(geoParticles, material);
      // apply an initial scale so the text responds to container width
      particles.scale.set(currentScale, currentScale, currentScale);
      scene.add(particles);
      geometryCopy = new THREE.BufferGeometry();
      geometryCopy.copy(particles.geometry);
      // Plane area for raycasting
      const geometryPlane = new THREE.PlaneGeometry(
        visibleWidthAtZDepth(100, camera),
        visibleHeightAtZDepth(100, camera)
      );
      const materialPlane = new THREE.MeshBasicMaterial({
        color: 0x00ff00,
        transparent: true,
      });
      planeArea = new THREE.Mesh(geometryPlane, materialPlane);
      planeArea.visible = false;
      scene.add(planeArea);
      // Animation loop and event handlers
      function onMouseDown(event) {
        mouse.set(
          (event.clientX / window.innerWidth) * 2 - 1,
          -(event.clientY / window.innerHeight) * 2 + 1
        );
        const vector = new THREE.Vector3(mouse.x, mouse.y, 0);
        vector.unproject(camera);
        const dir = vector.sub(camera.position).normalize();
        const distance = -camera.position.z / dir.z;
        currenPosition = camera.position
          .clone()
          .add(dir.multiplyScalar(distance));
        buttom = true;
        data.ease = 0.01;
      }
      function onMouseUp() {
        buttom = false;
        data.ease = 0.05;
      }
      function onMouseMove(event) {
        mouse.set(
          (event.clientX / window.innerWidth) * 2 - 1,
          -(event.clientY / window.innerHeight) * 2 + 1
        );
      }
      window.addEventListener("mousedown", onMouseDown);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      // Handle window resize: update renderer size, camera aspect and scale
      function onWindowResize() {
        const newWidth = mountRef.current?.offsetWidth || window.innerWidth || 720;
        if (!renderer || !camera) return;
        // compute new scale from width
        const newScale = Math.min(1.8, Math.max(0.5, newWidth / 800));
        currentScale = newScale;
        renderer.setSize(newWidth, heightPx);
        camera.aspect = newWidth / heightPx;
        camera.updateProjectionMatrix();
        // scale the particles and the interaction plane
        if (particles) particles.scale.set(newScale, newScale, newScale);
        if (planeArea) planeArea.scale.set(newScale, newScale, 1);
        // store updated width for calculations that might use it
        width = newWidth;
      }

      window.addEventListener("resize", onWindowResize);
      function animate() {
        animationId = requestAnimationFrame(animate);
        if (!particles || !geometryCopy || !planeArea) return;
        const time = ((0.001 * performance.now()) % 12) / 12;
        const zigzagTime = (1 + Math.sin(time * 2 * Math.PI)) / 6;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObject(planeArea);
        if (intersects.length > 0) {
          const pos = particles.geometry.attributes.position;
          const copy = geometryCopy.attributes.position;
          const coulors = particles.geometry.attributes.customColor;
          const size = particles.geometry.attributes.size;
          const mx = intersects[0].point.x;
          const my = intersects[0].point.y;
          const mz = intersects[0].point.z;
          for (var i = 0, l = pos.count; i < l; i++) {
            const initX = copy.getX(i);
            const initY = copy.getY(i);
            const initZ = copy.getZ(i);
            let px = pos.getX(i);
            let py = pos.getY(i);
            let pz = pos.getZ(i);
            // Gold color: HSL(0.13, 1, 0.5)
            colorChange.setHSL(0.13, 1, 0.5);
            coulors.setXYZ(i, colorChange.r, colorChange.g, colorChange.b);
            coulors.needsUpdate = true;
            size.array[i] = data.particleSize * currentScale;
            size.needsUpdate = true;
            let dx = mx - px;
            let dy = my - py;
            const dz = mz - pz;
            const mouseDistance = distance(mx, my, px, py);
            let d = (dx = mx - px) * dx + (dy = my - py) * dy;
            const f = -data.area / d;
            if (buttom) {
              const t = Math.atan2(dy, dx);
              px -= f * Math.cos(t);
              py -= f * Math.sin(t);
              // Gold color for interaction
              colorChange.setHSL(0.13, 1.0, 0.5);
              coulors.setXYZ(i, colorChange.r, colorChange.g, colorChange.b);
              coulors.needsUpdate = true;
              if (
                px > initX + 70 ||
                px < initX - 70 ||
                py > initY + 70 ||
                py < initY - 70
              ) {
                // Slightly darker gold
                colorChange.setHSL(0.13, 1.0, 0.35);
                coulors.setXYZ(i, colorChange.r, colorChange.g, colorChange.b);
                coulors.needsUpdate = true;
              }
            } else {
              if (mouseDistance < data.area) {
                if (i % 5 === 0) {
                  const t = Math.atan2(dy, dx);
                  px -= 0.03 * Math.cos(t);
                  py -= 0.03 * Math.sin(t);
                  // Slightly lighter gold
                  colorChange.setHSL(0.13, 1.0, 0.65);
                  coulors.setXYZ(
                    i,
                    colorChange.r,
                    colorChange.g,
                    colorChange.b
                  );
                  coulors.needsUpdate = true;
                  size.array[i] = (data.particleSize / 1.2) * currentScale;
                  size.needsUpdate = true;
                } else {
                  const t = Math.atan2(dy, dx);
                  px += f * Math.cos(t);
                  py += f * Math.sin(t);
                  pos.setXYZ(i, px, py, pz);
                  pos.needsUpdate = true;
                  size.array[i] = (data.particleSize * 1.3) * currentScale;
                  size.needsUpdate = true;
                }
                if (
                  px > initX + 10 ||
                  px < initX - 10 ||
                  py > initY + 10 ||
                  py < initY - 10
                ) {
                  // Even lighter gold
                  colorChange.setHSL(0.13, 1.0, 0.8);
                  coulors.setXYZ(
                    i,
                    colorChange.r,
                    colorChange.g,
                    colorChange.b
                  );
                  coulors.needsUpdate = true;
                  size.array[i] = (data.particleSize / 1.8) * currentScale;
                  size.needsUpdate = true;
                }
              }
            }
            px += (initX - px) * data.ease;
            py += (initY - py) * data.ease;
            pz += (initZ - pz) * data.ease;
            pos.setXYZ(i, px, py, pz);
            pos.needsUpdate = true;
          }
        }
        renderer.render(scene, camera);
      }
      animate();
      // Cleanup
      const cleanup = () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("resize", onWindowResize);
        if (renderer && mountRef.current) {
          renderer.dispose();
          if (
            renderer.domElement &&
            mountRef.current.contains(renderer.domElement)
          ) {
            mountRef.current.removeChild(renderer.domElement);
          }
        }
      };
      // Store cleanup for useEffect
      (window as any)._particleTextCleanup = cleanup;
    }
    // Cleanup for useEffect
    return () => {
      if ((window as any)._particleTextCleanup) {
        (window as any)._particleTextCleanup();
        delete (window as any)._particleTextCleanup;
      }
    };
  }, [text, height, textSize, color]);

  // Update material color when color prop changes (theme change)
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.color.value = new THREE.Color(color);
    }
  }, [color]);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100%",
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "visible",
      }}
    />
  );
};

export default ParticleText;
