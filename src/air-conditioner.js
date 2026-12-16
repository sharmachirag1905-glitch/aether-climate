import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const host = document.querySelector('#ac-scene');

if (host) {
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(5.2, 3.8, 8.5);
    camera.lookAt(0, 1.8, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.append(renderer.domElement);
    host.querySelector('.scene-fallback')?.remove();

    scene.add(new THREE.HemisphereLight(0xd9f4f3, 0x15202a, 2.2));

    const keyLight = new THREE.DirectionalLight(0xffe6c6, 4.1);
    keyLight.position.set(-4, 7, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x54d5c9, 23, 12, 2);
    rimLight.position.set(4.2, 3.2, -0.5);
    scene.add(rimLight);

    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x151f26, roughness: 0.96, metalness: 0 }),
    );
    wall.position.set(0, 1.5, -0.95);
    scene.add(wall);

    const ac = new THREE.Group();
    ac.position.set(0, 2.5, 0);
    scene.add(ac);

    const shellMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf2f1e9,
      roughness: 0.28,
      metalness: 0.08,
      clearcoat: 0.5,
      clearcoatRoughness: 0.26,
    });
    const trimMaterial = new THREE.MeshStandardMaterial({ color: 0xaeb8b6, roughness: 0.35, metalness: 0.35 });
    const ventMaterial = new THREE.MeshStandardMaterial({ color: 0x202c31, roughness: 0.48, metalness: 0.22 });
    const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x64e2d0 });
    const body = new THREE.Mesh(new RoundedBoxGeometry(4.1, 1.02, 0.86, 8, 0.18), shellMaterial);
    ac.add(body);

    const front = new THREE.Mesh(new RoundedBoxGeometry(3.88, 0.67, 0.08, 6, 0.12), new THREE.MeshPhysicalMaterial({
      color: 0xf7f6f0,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.6,
    }));
    front.position.set(0, 0.06, 0.427);
    ac.add(front);

    const lowerTrim = new THREE.Mesh(new RoundedBoxGeometry(3.82, 0.085, 0.11, 4, 0.035), trimMaterial);
    lowerTrim.position.set(0, -0.32, 0.44);
    ac.add(lowerTrim);

    const intake = new THREE.Mesh(new RoundedBoxGeometry(3.28, 0.15, 0.1, 4, 0.05), ventMaterial);
    intake.position.set(0, -0.44, 0.38);
    ac.add(intake);

    for (let index = 0; index < 19; index += 1) {
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.026, 0.13, 0.035),
        new THREE.MeshStandardMaterial({ color: index % 2 ? 0x506169 : 0x35434a, roughness: 0.5 }),
      );
      fin.position.set(-1.54 + index * 0.171, -0.44, 0.446);
      ac.add(fin);
    }

    const display = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.018, 0.012),
      new THREE.MeshBasicMaterial({ color: 0x53646a }),
    );
    display.position.set(-1.52, 0.065, 0.471);
    ac.add(display);

    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.035, 28), glowMaterial);
    badge.position.set(1.73, -0.235, 0.481);
    ac.add(badge);

    const topSeam = new THREE.Mesh(
      new THREE.BoxGeometry(3.55, 0.012, 0.012),
      new THREE.MeshStandardMaterial({ color: 0xb6c1be, roughness: 0.4 }),
    );
    topSeam.position.set(0.03, 0.44, 0.2);
    ac.add(topSeam);

    const mount = new THREE.Mesh(
      new RoundedBoxGeometry(3.84, 0.16, 0.1, 4, 0.035),
      new THREE.MeshStandardMaterial({ color: 0x9ca8a7, roughness: 0.5, metalness: 0.2 }),
    );
    mount.position.set(0, -0.54, -0.2);
    ac.add(mount);

    const airMaterial = new THREE.MeshBasicMaterial({ color: 0x64d6cd, transparent: true, opacity: 0.35 });
    const airflowCurves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.88, -0.62, 0.25),
        new THREE.Vector3(-1.08, -0.91, 0.2),
        new THREE.Vector3(-0.7, -1.18, 0.13),
        new THREE.Vector3(-0.86, -1.45, 0.06),
        new THREE.Vector3(-0.48, -1.72, 0.01),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.36, -0.62, 0.25),
        new THREE.Vector3(0.12, -0.95, 0.2),
        new THREE.Vector3(0.47, -1.23, 0.13),
        new THREE.Vector3(0.22, -1.51, 0.06),
        new THREE.Vector3(0.62, -1.74, 0.01),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.1, -0.62, 0.25),
        new THREE.Vector3(1.28, -0.91, 0.2),
        new THREE.Vector3(1.02, -1.18, 0.13),
        new THREE.Vector3(1.25, -1.47, 0.06),
      ]),
    ];
    airflowCurves.forEach((curve) => {
      const airflow = new THREE.Mesh(new THREE.TubeGeometry(curve, 42, 0.018, 7, false), airMaterial);
      ac.add(airflow);
    });

    const pivot = new THREE.Group();
    pivot.position.set(0, 2.5, 0);
    scene.add(pivot);
    pivot.add(ac);
    ac.position.y = 0;

    let dragging = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let rotationY = -0.1;
    let rotationX = 0;
    let animationFrame = 0;

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.position.set(width < 440 ? 5.3 : 5.2, 3.8, width < 440 ? 10.1 : 8.5);
      camera.lookAt(0, 1.65, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const onPointerDown = (event) => {
      dragging = true;
      previousPointerX = event.clientX;
      previousPointerY = event.clientY;
      host.setPointerCapture(event.pointerId);
      host.classList.add('is-dragging');
    };
    const onPointerMove = (event) => {
      if (!dragging) return;
      rotationY += (event.clientX - previousPointerX) * 0.009;
      rotationX = THREE.MathUtils.clamp(rotationX + (event.clientY - previousPointerY) * 0.004, -0.18, 0.18);
      previousPointerX = event.clientX;
      previousPointerY = event.clientY;
    };
    const onPointerUp = (event) => {
      dragging = false;
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
      host.classList.remove('is-dragging');
    };
    host.addEventListener('pointerdown', onPointerDown);
    host.addEventListener('pointermove', onPointerMove);
    host.addEventListener('pointerup', onPointerUp);
    host.addEventListener('pointercancel', onPointerUp);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const startTime = performance.now();
    const animate = (now) => {
      if (!reduceMotion.matches && !dragging) {
        pivot.rotation.y = rotationY + Math.sin((now - startTime) * 0.00028) * 0.035;
        pivot.rotation.x = rotationX + Math.sin((now - startTime) * 0.0004) * 0.008;
      } else {
        pivot.rotation.y = rotationY;
        pivot.rotation.x = rotationX;
      }
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) {
        pivot.rotation.y = rotationY;
        pivot.rotation.x = rotationX;
      }
    });
    window.addEventListener('pagehide', () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerup', onPointerUp);
      host.removeEventListener('pointercancel', onPointerUp);
      renderer.dispose();
    }, { once: true });
  } catch (error) {
    console.error('Unable to create the interactive air conditioner model.', error);
    const fallback = host.querySelector('.scene-fallback');
    if (fallback) fallback.textContent = 'The interactive 3D preview is unavailable in this browser.';
  }
}
