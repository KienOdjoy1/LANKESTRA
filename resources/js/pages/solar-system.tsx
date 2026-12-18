import { Head } from '@inertiajs/react';
import AiAsk from '@/components/ai-ask';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import '@/../css/solar-system.css';

type Planet = {
    id: string;
    name: string;
    texture: string;
    radius: number;
    distance: number;
    orbitalPeriod: number;
    diameter: string;
    distanceFromSun: string;
    description: string;
    fact: string;
    color: string;
};

const planets: Planet[] = [
    {
        id: 'mercury', name: 'Mercury', texture: '/images/planets/mercury.jpg',
        radius: 0.38, distance: 5.3, orbitalPeriod: 88,
        diameter: '4,879 km', distanceFromSun: '57.9 million km',
        description: 'Mercury is the smallest planet and the closest planet to the Sun.',
        fact: 'A year on Mercury lasts only 88 Earth days.', color: '#aaa49b',
    },
    {
        id: 'venus', name: 'Venus', texture: '/images/planets/venus.jpg',
        radius: 0.58, distance: 7.4, orbitalPeriod: 224.7,
        diameter: '12,104 km', distanceFromSun: '108.2 million km',
        description: 'Venus has a thick atmosphere and is the hottest planet in our solar system.',
        fact: 'Venus rotates in the opposite direction to most planets.', color: '#e5ad72',
    },
    {
        id: 'earth', name: 'Earth', texture: '/images/planets/earth.jpg',
        radius: 0.62, distance: 9.7, orbitalPeriod: 365.25,
        diameter: '12,742 km', distanceFromSun: '149.6 million km',
        description: 'Earth is our home planet and the only world currently known to support life.',
        fact: 'About 71% of Earth’s surface is covered by water.', color: '#4d9eea',
    },
    {
        id: 'mars', name: 'Mars', texture: '/images/planets/mars.jpg',
        radius: 0.48, distance: 12.2, orbitalPeriod: 687,
        diameter: '6,779 km', distanceFromSun: '227.9 million km',
        description: 'Mars is known as the Red Planet because of iron-rich dust on its surface.',
        fact: 'Mars is home to Olympus Mons, the largest known volcano in the solar system.', color: '#df6847',
    },
    {
        id: 'jupiter', name: 'Jupiter', texture: '/images/planets/jupiter.jpg',
        radius: 1.35, distance: 16.1, orbitalPeriod: 4332.6,
        diameter: '139,820 km', distanceFromSun: '778.6 million km',
        description: 'Jupiter is the largest planet in our solar system and is known for its enormous storms.',
        fact: 'Jupiter’s Great Red Spot is a giant storm that has lasted for centuries.', color: '#d7a77c',
    },
    {
        id: 'saturn', name: 'Saturn', texture: '/images/planets/saturn.jpg',
        radius: 1.12, distance: 20.5, orbitalPeriod: 10759,
        diameter: '116,460 km', distanceFromSun: '1.43 billion km',
        description: 'Saturn is a gas giant famous for its spectacular ring system.',
        fact: 'Saturn’s rings are made mostly of ice and rocky particles.', color: '#d9c18d',
    },
    {
        id: 'uranus', name: 'Uranus', texture: '/images/planets/uranus.jpg',
        radius: 0.88, distance: 25.1, orbitalPeriod: 30687,
        diameter: '50,724 km', distanceFromSun: '2.87 billion km',
        description: 'Uranus is an ice giant with a blue-green atmosphere. It rotates on its side.',
        fact: 'Uranus has an extreme axial tilt of about 98 degrees.', color: '#83d6dc',
    },
    {
        id: 'neptune', name: 'Neptune', texture: '/images/planets/neptune.jpg',
        radius: 0.84, distance: 29.4, orbitalPeriod: 60190,
        diameter: '49,244 km', distanceFromSun: '4.50 billion km',
        description: 'Neptune is the most distant planet from the Sun and has extremely fast winds.',
        fact: 'Neptune takes about 165 Earth years to orbit the Sun.', color: '#4779ed',
    },
];

const sunInfo = {
    id: 'sun',
    name: 'The Sun',
    texture: '/images/planets/sun.jpg',
    diameter: '1.39 million km',
    distanceFromSun: 'Center of the Solar System',
    description: 'The Sun is the star at the center of our solar system. Its gravity holds the planets in orbit.',    fact: 'Sunlight takes about 8 minutes and 20 seconds to reach Earth.',
    color: '#ffad42',
};

type CelestialObject = Planet | typeof sunInfo;

const speedOptions = [
    { label: '1×', value: 1 },
    { label: '7×', value: 7 },
    { label: '30×', value: 30 },
    { label: '90×', value: 90 },
];

const START_DATE = new Date('2026-12-13T00:00:00Z');

function SolarSystemScene({
    paused,
    speed,
    resetToken,
    onSelect,
    onDaysChange,
}: {
    paused: boolean;
    speed: number;
    resetToken: number;
    onSelect: (object: CelestialObject) => void;
    onDaysChange: (days: number) => void;
}) {
    const mountRef = useRef<HTMLDivElement>(null);
    const pausedRef = useRef(paused);
    const speedRef = useRef(speed);
    const resetRef = useRef(resetToken);
    const selectRef = useRef(onSelect);
    const daysCallbackRef = useRef(onDaysChange);

    useEffect(() => { pausedRef.current = paused; }, [paused]);
    useEffect(() => { speedRef.current = speed; }, [speed]);
    useEffect(() => { resetRef.current = resetToken; }, [resetToken]);
    useEffect(() => { selectRef.current = onSelect; }, [onSelect]);
    useEffect(() => { daysCallbackRef.current = onDaysChange; }, [onDaysChange]);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#050817');
        scene.fog = new THREE.FogExp2('#050817', 0.0018);

        const camera = new THREE.PerspectiveCamera(
            45, mount.clientWidth / mount.clientHeight, 0.1, 500,
        );
        camera.position.set(0, 28, 43);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        mount.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.045;
        controls.enablePan = false;
        controls.minDistance = 20;
        controls.maxDistance = 75;
        controls.maxPolarAngle = Math.PI * 0.48;

        scene.add(new THREE.AmbientLight(0xffffff, 0.7));

        const sunlight = new THREE.PointLight(0xffffff, 1500, 180, 1.5);
        scene.add(sunlight);

        const fill = new THREE.DirectionalLight(0x8caeff, 0.25);
        fill.position.set(-20, 15, -25);
        scene.add(fill);

        const starPositions = new Float32Array(2600 * 3);

        for (let i = 0; i < 2600; i++) {
            starPositions[i * 3] = (Math.random() - 0.5) * 180;
            starPositions[i * 3 + 1] = (Math.random() - 0.5) * 100;
            starPositions[i * 3 + 2] = (Math.random() - 0.5) * 180;
        }

        const starGeometry = new THREE.BufferGeometry();

        starGeometry.setAttribute(
            'position',
            new THREE.BufferAttribute(starPositions, 3),
        );

        const stars = new THREE.Points(
            starGeometry,
            new THREE.PointsMaterial({
                color: 0xd9e5ff,
                size: 0.16,
                transparent: true,
                opacity: 0.85,
            }),
        );

        scene.add(stars);

        const loader = new THREE.TextureLoader();
        const anisotropy = renderer.capabilities.getMaxAnisotropy();

        const loadTexture = (path: string) => {
            const texture = loader.load(path);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.anisotropy = anisotropy;
            return texture;
        };

        // SUN GLOW
        const glowCanvas = document.createElement('canvas');
        glowCanvas.width = 256;
        glowCanvas.height = 256;

        const ctx = glowCanvas.getContext('2d');

        if (ctx) {
            const gradient = ctx.createRadialGradient(
                128, 128, 8, 128, 128, 128,
            );

            gradient.addColorStop(0, 'rgba(255,220,120,0.38)');
            gradient.addColorStop(0.28, 'rgba(255,145,45,0.13)');
            gradient.addColorStop(1, 'rgba(255,90,20,0)');

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 256, 256);
        }

        const glowTexture = new THREE.CanvasTexture(glowCanvas);

        const glow = new THREE.Sprite(
            new THREE.SpriteMaterial({
                map: glowTexture,
                transparent: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            }),
        );

        glow.scale.set(7, 7, 1);
        scene.add(glow);

        // SUN
        const sun = new THREE.Mesh(
            new THREE.SphereGeometry(2.5, 64, 64),
            new THREE.MeshBasicMaterial({
                map: loadTexture(sunInfo.texture),
            }),
        );

        sun.userData.objectId = 'sun';
        scene.add(sun);

        const corona = new THREE.Mesh(
            new THREE.SphereGeometry(2.62, 48, 48),
            new THREE.MeshBasicMaterial({
                color: 0xff9d36,
                transparent: true,
                opacity: 0.035,
                side: THREE.BackSide,
                depthWrite: false,
            }),
        );

        scene.add(corona);

        const pivots: THREE.Group[] = [];
        const meshes: THREE.Mesh[] = [];
        const clickable: THREE.Object3D[] = [sun];

        // PLANETS AND ORBITS
        planets.forEach((planet, index) => {
            const points: THREE.Vector3[] = [];

            for (let i = 0; i < 240; i++) {
                const angle = (i / 240) * Math.PI * 2;

                points.push(
                    new THREE.Vector3(
                        Math.cos(angle) * planet.distance,
                        0,
                        Math.sin(angle) * planet.distance,
                    ),
                );
            }

            const orbit = new THREE.LineLoop(
                new THREE.BufferGeometry().setFromPoints(points),
                new THREE.LineBasicMaterial({
                    color: index % 2 === 0 ? 0x6178b5 : 0x7865a8,
                    transparent: true,
                    opacity: 0.32,
                }),
            );

            scene.add(orbit);

            const pivot = new THREE.Group();
            scene.add(pivot);
            pivots.push(pivot);

            const group = new THREE.Group();
            group.position.x = planet.distance;
            pivot.add(group);

            // PLANET SURFACE
            const mesh = new THREE.Mesh(
                new THREE.SphereGeometry(planet.radius, 64, 64),
                new THREE.MeshStandardMaterial({
                    map: loadTexture(planet.texture),
                    roughness: 0.92,
                    metalness: 0,
                    emissive: new THREE.Color(planet.color),
                    emissiveIntensity: 0.025,
                }),
            );

            mesh.userData.objectId = planet.id;
            group.add(mesh);
            meshes.push(mesh);
            clickable.push(mesh);

            // SATURN'S TEXTURED RING SYSTEM
            if (planet.id === 'saturn') {
                const innerRadius = 1.45;
                const outerRadius = 2.45;

                const ringGeometry = new THREE.RingGeometry(
                    innerRadius,
                    outerRadius,
                    192,
                    1,
                );

                // Custom UV mapping:
                // U = distance from Saturn (radial direction)
                // V = angle around Saturn (circular direction)
                // This allows the horizontal bands in the image
                // to become circular bands around the planet.

                const positions = ringGeometry.attributes.position;
                const uvs = ringGeometry.attributes.uv;

                for (let i = 0; i < positions.count; i++) {
                    const x = positions.getX(i);
                    const y = positions.getY(i);

                    const radius = Math.sqrt(x * x + y * y);
                    const angle = Math.atan2(y, x);

                    const radialUV =
                        (radius - innerRadius) /
                        (outerRadius - innerRadius);

                    const angularUV =
                        (angle + Math.PI) / (Math.PI * 2);

                    uvs.setXY(
                        i,
                        radialUV,
                        angularUV,
                    );
                }

                uvs.needsUpdate = true;

                const ringTexture = loadTexture(
                    '/images/planets/saturn-ring.png',
                );

                ringTexture.wrapS = THREE.ClampToEdgeWrapping;
                ringTexture.wrapT = THREE.RepeatWrapping;
                ringTexture.colorSpace = THREE.SRGBColorSpace;

                const ringMaterial = new THREE.MeshBasicMaterial({
                    map: ringTexture,
                    color: 0xffffff,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 1,
                    alphaTest: 0.025,
                    depthWrite: false,
                });

                const ring = new THREE.Mesh(
                    ringGeometry,
                    ringMaterial,
                );

                // Saturn's tilted ring plane
                ring.rotation.x = -Math.PI / 2.35;

                ring.userData.objectId = planet.id;

                group.add(ring);
                clickable.push(ring);
            }
        });

        // PLANET SELECTION
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        let pointerStart: { x: number; y: number } | null = null;

        const intersectionsAt = (event: PointerEvent) => {
            const rect = renderer.domElement.getBoundingClientRect();

            pointer.x =
                ((event.clientX - rect.left) / rect.width) * 2 - 1;

            pointer.y =
                -((event.clientY - rect.top) / rect.height) * 2 + 1;

            raycaster.setFromCamera(pointer, camera);

            return raycaster.intersectObjects(clickable, true);
        };

        const handleMove = (event: PointerEvent) => {
            renderer.domElement.style.cursor =
                intersectionsAt(event).length ? 'pointer' : 'grab';
        };

        const handleDown = (event: PointerEvent) => {
            pointerStart = {
                x: event.clientX,
                y: event.clientY,
            };
        };

        const handleUp = (event: PointerEvent) => {
            if (!pointerStart) return;

            const moved = Math.hypot(
                event.clientX - pointerStart.x,
                event.clientY - pointerStart.y,
            );

            pointerStart = null;

            if (moved > 6) return;

            const hit = intersectionsAt(event)[0];

            if (!hit) return;

            let object: THREE.Object3D | null = hit.object;

            while (object && !object.userData.objectId) {
                object = object.parent;
            }

            const id = object?.userData.objectId;

            if (id === 'sun') {
                selectRef.current(sunInfo);
            } else {
                const planet = planets.find(
                    (item) => item.id === id,
                );

                if (planet) {
                    selectRef.current(planet);
                }
            }
        };

        renderer.domElement.addEventListener(
            'pointermove',
            handleMove,
        );

        renderer.domElement.addEventListener(
            'pointerdown',
            handleDown,
        );

        renderer.domElement.addEventListener(
            'pointerup',
            handleUp,
        );

        // RESPONSIVE CANVAS
        const resizeObserver = new ResizeObserver(() => {
            const width = mount.clientWidth;
            const height = mount.clientHeight;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        });

        resizeObserver.observe(mount);

        // SIMULATION
        const clock = new THREE.Clock();

        let elapsedDays = 0;
        let lastReported = 0;
        let lastResetToken = resetRef.current;
        let uiUpdateAccumulator = 0;
        let frame = 0;

        const animate = () => {
            frame = requestAnimationFrame(animate);

            const delta = Math.min(clock.getDelta(), 0.1);

            if (resetRef.current !== lastResetToken) {
                lastResetToken = resetRef.current;
                elapsedDays = 0;
                lastReported = 0;
                uiUpdateAccumulator = 0;

                daysCallbackRef.current(0);
            }

            if (!pausedRef.current) {
                elapsedDays += delta * speedRef.current;

                pivots.forEach((pivot, index) => {
                    const period = planets[index].orbitalPeriod;
                    const startingAngle = index * 0.73;

                    pivot.rotation.y =
                        startingAngle +
                        (elapsedDays / period) * Math.PI * 2;
                });

                meshes.forEach((mesh, index) => {
                    mesh.rotation.y += delta * (0.2 + index * 0.015);
                });

                sun.rotation.y += delta * 0.09;
                stars.rotation.y += delta * 0.002;

                // Limit React updates to approximately 10 times per second.
                uiUpdateAccumulator += delta;

                if (uiUpdateAccumulator >= 0.1) {
                    uiUpdateAccumulator = 0;
                    lastReported = elapsedDays;

                    daysCallbackRef.current(elapsedDays);
                }
            }

            controls.update();
            renderer.render(scene, camera);
        };

        animate();

        // CLEANUP
        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            controls.dispose();

            renderer.domElement.removeEventListener(
                'pointermove',
                handleMove,
            );

            renderer.domElement.removeEventListener(
                'pointerdown',
                handleDown,
            );

            renderer.domElement.removeEventListener(
                'pointerup',
                handleUp,
            );

            scene.traverse((object) => {
                if (
                    object instanceof THREE.Mesh ||
                    object instanceof THREE.Line ||
                    object instanceof THREE.Points
                ) {
                    object.geometry.dispose();

                    const material = object.material;

                    const materials = Array.isArray(material)
                        ? material
                        : [material];

                    materials.forEach((item) => {
                        if ('map' in item && item.map) {
                            item.map.dispose();
                        }

                        item.dispose();
                    });
                }
            });

            glowTexture.dispose();
            renderer.dispose();

            if (mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="solar-system-canvas"
        />
    );
}

export default function SolarSystem() {
    const [selected, setSelected] =
        useState<CelestialObject>(sunInfo);

    const [paused, setPaused] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [elapsedDays, setElapsedDays] = useState(0);
    const [resetToken, setResetToken] = useState(0);

    const simulatedDate = new Date(
        START_DATE.getTime() + elapsedDays * 86400000,
    );

    const formattedDate = simulatedDate.toLocaleDateString(
        'en-US',
        {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            timeZone: 'UTC',
        },
    );

    const formattedTime = simulatedDate.toLocaleTimeString(
        'en-US',
        {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZone: 'UTC',
            hour12: true,
        },
    );

    const resetSimulation = () => {
        setPaused(false);
        setSpeed(1);
        setElapsedDays(0);
        setResetToken((value) => value + 1);
    };

    return (
        <>
            <Head title="Solar System | LANKESTRA" />

            <main className="solar-page">
                <div className="solar-background-glow solar-glow-one" />
                <div className="solar-background-glow solar-glow-two" />

                <section className="solar-intro">
                    <div className="solar-eyebrow">
                        <span className="solar-eyebrow-dot" />
                        EXPLORE THE COSMOS
                    </div>

                    <h1>
                        Our Solar <span>System</span>
                    </h1>

                    <p>
                        Explore the planets, follow their orbital motion,
                        and experience our cosmic neighborhood.
                    </p>
                </section>

                <section className="solar-explorer">
                    <div className="solar-scene-topbar">
                        <div className="solar-scene-title">
                            <div className="solar-scene-status">
                                <span className="solar-live-dot" />
                                LIVE SOLAR SYSTEM SIMULATION
                            </div>

                            <span className="solar-scene-profile">
                                ✦ CELESTIAL OBJECT PROFILE · {selected.name.toUpperCase()}
                            </span>
                        </div>

                        <div className="solar-scene-actions">
                            <span className="solar-scene-hint">
                                Drag to rotate · Scroll to zoom · Click a planet
                            </span>

                            <button
                                className="solar-pause-button"
                                onClick={() => setPaused((value) => !value)}
                            >
                                {paused ? '▶ Resume' : '⏸ Pause'}
                            </button>
                        </div>
                    </div>

                    <div className="solar-simulation-controls">
                        <div className="simulation-clock">
                            <span className="simulation-label">
                                SIMULATED DATE & TIME · UTC
                            </span>

                            <strong>{formattedDate}</strong>

                            <span className="simulation-time">
                                {formattedTime}
                            </span>
                        </div>

                        <div className="simulation-speed">
                            <span className="simulation-label">
                                ORBIT SPEED
                            </span>

                            <div className="speed-buttons">
                                {speedOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        className={
                                            speed === option.value
                                                ? 'speed-button active'
                                                : 'speed-button'
                                        }
                                        onClick={() => setSpeed(option.value)}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>

                            <span className="speed-caption">
                                {speed} simulated {speed === 1 ? 'day' : 'days'} per second
                            </span>
                        </div>

                        <button
                            className="simulation-reset"
                            onClick={resetSimulation}
                        >
                            ↻ Reset
                        </button>
                    </div>

                    <div className="solar-scene-layout">
                        <div className="solar-scene-main">
                            <SolarSystemScene
                                paused={paused}
                                speed={speed}
                                resetToken={resetToken}
                                onSelect={setSelected}
                                onDaysChange={setElapsedDays}
                            />

                            <div className="solar-scene-footer">
                                <span>THE SUN AND 8 PLANETS</span>
                                <span>ILLUSTRATIVE ORBIT DISTANCES · NOT TO SCALE</span>
                            </div>
                        </div>

                        <aside
                            className="planet-details"
                            key={selected.id}
                        >
                            <div className="planet-details-heading">
                                <span className="planet-details-eyebrow">
                                    SELECTED OBJECT
                                </span>

                                <h2>
                                    Discover <span>{selected.name}</span>
                                </h2>

                                <p>
                                    Explore the facts and characteristics
                                    of this celestial object.
                                </p>

                                <div className="planet-selected-indicator">
                                    <span /> SELECTED
                                </div>
                            </div>

                            <article className="planet-main-info">
                                <div
                                    className="planet-info-orb"
                                    style={{
                                        backgroundImage: `url("${selected.texture}")`,
                                        '--orb-color': selected.color,
                                    } as React.CSSProperties}
                                >
                                    <div className="planet-info-orb-core" />
                                </div>

                                <div className="planet-info-copy">
                                    <span className="planet-info-label">
                                        ABOUT THIS OBJECT
                                    </span>

                                    <h3>{selected.name}</h3>

                                    <p className="text-justify">
                                        {selected.description}</p>
                                </div>
                            </article>

                            <div className="planet-stat-grid">
                                <article className="planet-stat-card">
                                    <span className="planet-stat-icon">◉</span>
                                    <span className="planet-stat-label">
                                        DIAMETER
                                    </span>
                                    <strong>{selected.diameter}</strong>
                                </article>

                                <article className="planet-stat-card">
                                    <span className="planet-stat-icon">✧</span>
                                    <span className="planet-stat-label">
                                        LOCATION
                                    </span>
                                    <strong>{selected.distanceFromSun}</strong>
                                </article>
                            </div>

                            <article className="planet-fact-card">
                                <span className="planet-fact-label">
                                    ✦ DID YOU KNOW?
                                </span>

                                <p>{selected.fact}</p>
                            </article>
                        </aside>
                    </div>
                </section>

                <footer className="solar-page-footer">
                    <span>THE UNIVERSE IS YOURS TO DISCOVER</span>
                </footer>
            </main>

            <AiAsk />
        </>
    );
}
