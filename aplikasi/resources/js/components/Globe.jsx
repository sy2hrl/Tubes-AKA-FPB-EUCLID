import React, { useEffect, useRef, useState } from "react";
import {
    AmbientLight,
    BufferGeometry,
    CanvasTexture,
    DirectionalLight,
    Group,
    Line,
    LineBasicMaterial,
    Mesh,
    MeshBasicMaterial,
    MeshPhongMaterial,
    PerspectiveCamera,
    Scene,
    SphereGeometry,
    SRGBColorSpace,
    Vector3,
    WebGLRenderer,
} from "three";

const locations = [
    [106.85, -6.21],
    [103.82, 1.35],
    [100.5, 13.76],
    [121.47, 31.23],
    [139.69, 35.68],
    [77.21, 28.61],
    [55.27, 25.2],
    [28.05, -26.2],
    [31.24, 30.04],
    [2.35, 48.86],
    [-0.13, 51.51],
    [13.4, 52.52],
    [-74.01, 40.71],
    [-118.24, 34.05],
    [-46.63, -23.55],
    [151.21, -33.87],
];

function createMapTexture(countries) {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 1024;
    const context = canvas.getContext("2d");
    context.fillStyle = "#9fcaf2";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#f2f8fb";
    context.strokeStyle = "#97b7cf";
    context.lineWidth = 1;

    for (const feature of countries.features) {
        const polygons =
            feature.geometry.type === "Polygon"
                ? [feature.geometry.coordinates]
                : feature.geometry.coordinates;

        for (const polygon of polygons) {
            context.beginPath();

            for (const ring of polygon) {
                ring.forEach(([longitude, latitude], index) => {
                    const x = ((longitude + 180) / 360) * canvas.width;
                    const y = ((90 - latitude) / 180) * canvas.height;
                    if (index === 0) context.moveTo(x, y);
                    else context.lineTo(x, y);
                });
                context.closePath();
            }

            context.fill("evenodd");
            context.stroke();
        }
    }

    return canvas;
}

function globePosition(longitude, latitude, radius) {
    const longitudeRadians = (longitude * Math.PI) / 180;
    const latitudeRadians = (latitude * Math.PI) / 180;

    return new Vector3(
        radius * Math.cos(latitudeRadians) * Math.cos(longitudeRadians),
        radius * Math.sin(latitudeRadians),
        -radius * Math.cos(latitudeRadians) * Math.sin(longitudeRadians),
    );
}

function createConnections(globe) {
    const connections = [
        [0, 1],
        [1, 4],
        [4, 13],
        [13, 12],
        [12, 10],
        [10, 9],
        [9, 11],
        [11, 8],
        [8, 6],
        [6, 5],
        [5, 2],
        [2, 0],
        [0, 15],
        [9, 7],
        [14, 9],
        [1, 3],
    ];

    return connections.map(([from, to], index) => {
        const start = globePosition(...locations[from], 1).normalize();
        const end = globePosition(...locations[to], 1).normalize();
        const angle = Math.acos(Math.max(-1, Math.min(1, start.dot(end))));
        const points = Array.from({ length: 81 }, (_, step) => {
            const progress = step / 80;
            const direction = start
                .clone()
                .multiplyScalar(Math.sin((1 - progress) * angle))
                .add(end.clone().multiplyScalar(Math.sin(progress * angle)))
                .normalize();
            return direction.multiplyScalar(
                1.525 +
                    Math.sin(progress * Math.PI) * Math.min(0.45, angle * 0.22),
            );
        });
        const geometry = new BufferGeometry().setFromPoints(points);
        const base = new Line(
            geometry,
            new LineBasicMaterial({
                color: 0x2976b2,
                transparent: true,
                opacity: 0.3,
                depthWrite: false,
            }),
        );
        const trail = new Line(
            geometry.clone(),
            new LineBasicMaterial({
                color: index % 3 === 0 ? 0x875ce1 : 0x087f8c,
                transparent: true,
                opacity: 0.9,
                depthWrite: false,
            }),
        );
        const particle = new Mesh(
            new SphereGeometry(0.017, 8, 6),
            new MeshBasicMaterial({
                color: index % 3 === 0 ? 0xc8a1ff : 0x00b8bb,
            }),
        );
        particle.position.copy(points[0]);
        globe.add(base, trail, particle);

        return { points, trail, particle, offset: index / connections.length };
    });
}

function updateConnections(connections, time) {
    for (const connection of connections) {
        const progress = (time * 0.00007 + connection.offset) % 1;
        const position = progress * (connection.points.length - 1);
        const index = Math.min(
            Math.floor(position),
            connection.points.length - 2,
        );
        connection.particle.position.lerpVectors(
            connection.points[index],
            connection.points[index + 1],
            position - index,
        );
        const start = Math.max(0, index - 14);
        connection.trail.geometry.setDrawRange(
            start,
            Math.max(2, index - start + 1),
        );
    }
}

export default function Globe({ suspended }) {
    const container = useRef(null);
    const pausedRef = useRef(suspended);
    const synchronize = useRef(() => {});
    const [reducedMotion, setReducedMotion] = useState(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    const [fallback, setFallback] = useState("");
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const preference = matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReducedMotion(preference.matches);
        preference.addEventListener("change", update);
        return () => preference.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        pausedRef.current = suspended || reducedMotion;
        synchronize.current();
    }, [suspended, reducedMotion]);

    useEffect(() => {
        const host = container.current;
        const abort = new AbortController();
        let renderer;
        let scene;
        let camera;
        let globe;
        let connections = [];
        const markers = [];
        let texture;
        let resizeObserver;
        let intersectionObserver;
        let frame;
        let previousTime = 0;
        let lastRender = 0;
        let visible = true;
        let disposed = false;

        const render = () => renderer?.render(scene, camera);
        const canAnimate = () =>
            !pausedRef.current && visible && !document.hidden && !disposed;

        function animate(time) {
            if (!canAnimate()) return;
            const delta = previousTime
                ? Math.min((time - previousTime) / 1000, 0.05)
                : 0;
            previousTime = time;
            globe.rotation.y += delta * 0.12;
            if (time - lastRender >= 1000 / 30) {
                updateConnections(connections, time);
                markers.forEach((marker, index) =>
                    marker.scale.setScalar(
                        1 + Math.sin(time * 0.002 + index) * 0.12,
                    ),
                );
                render();
                lastRender = time;
            }
            frame = requestAnimationFrame(animate);
        }

        function synchronizeAnimation() {
            cancelAnimationFrame(frame);
            previousTime = 0;
            render();
            if (renderer && canAnimate())
                frame = requestAnimationFrame(animate);
        }

        synchronize.current = synchronizeAnimation;
        document.addEventListener("visibilitychange", synchronizeAnimation);

        async function initialize() {
            let map;

            try {
                const response = await fetch("/data/world-countries.geojson", {
                    signal: abort.signal,
                });
                if (!response.ok) throw new Error("Peta tidak dapat dimuat.");
                map = createMapTexture(await response.json());
                if (disposed) return;
                renderer = new WebGLRenderer({
                    alpha: true,
                    antialias: true,
                    powerPreference: "low-power",
                });
                renderer.setPixelRatio(Math.min(devicePixelRatio, 1.4));
                renderer.setClearColor(0x000000, 0);
                renderer.domElement.setAttribute("role", "img");
                renderer.domElement.setAttribute(
                    "aria-label",
                    "Globe berputar dengan ilustrasi titik layanan kesehatan. Titik bukan lokasi pasien dataset.",
                );
                host.appendChild(renderer.domElement);
                scene = new Scene();
                camera = new PerspectiveCamera(36, 1, 0.1, 100);
                camera.position.z = 5.4;
                texture = new CanvasTexture(map);
                texture.colorSpace = SRGBColorSpace;
                texture.anisotropy = Math.min(
                    4,
                    renderer.capabilities.getMaxAnisotropy(),
                );
                globe = new Group();
                globe.rotation.set(0.12, Math.PI * 0.92, -0.12);
                globe.add(
                    new Mesh(
                        new SphereGeometry(1.5, 96, 64),
                        new MeshPhongMaterial({
                            map: texture,
                            shininess: 8,
                            specular: 0xaccae2,
                        }),
                    ),
                );

                locations.forEach(([longitude, latitude], index) => {
                    const marker = new Mesh(
                        new SphereGeometry(0.027, 12, 8),
                        new MeshBasicMaterial({
                            color: index % 3 === 0 ? 0x087f8c : 0x7262c4,
                        }),
                    );
                    marker.position.copy(
                        globePosition(longitude, latitude, 1.511),
                    );
                    globe.add(marker);
                    markers.push(marker);
                    const border = new Mesh(
                        new SphereGeometry(0.035, 12, 8),
                        new MeshBasicMaterial({ color: 0xffffff }),
                    );
                    border.position.copy(
                        globePosition(longitude, latitude, 1.497),
                    );
                    globe.add(border);
                });

                connections = createConnections(globe);
                updateConnections(connections, 0);
                scene.add(globe);
                scene.add(new AmbientLight(0xffffff, 2.1));
                const sunlight = new DirectionalLight(0xffffff, 1.6);
                sunlight.position.set(-3, 4, 5);
                scene.add(sunlight);
                resizeObserver = new ResizeObserver(() => {
                    const width = host.clientWidth;
                    const height = host.clientHeight;
                    renderer.setSize(width, height, false);
                    camera.aspect = width / height;
                    camera.updateProjectionMatrix();
                    render();
                });
                resizeObserver.observe(host);
                intersectionObserver = new IntersectionObserver(([entry]) => {
                    visible = entry.isIntersecting;
                    synchronizeAnimation();
                });
                intersectionObserver.observe(host);
                synchronizeAnimation();
            } catch (error) {
                if (error.name !== "AbortError" && !disposed) {
                    if (map) setFallback(map.toDataURL("image/png"));
                    setFailed(true);
                }
            }
        }

        initialize();

        return () => {
            disposed = true;
            abort.abort();
            cancelAnimationFrame(frame);
            document.removeEventListener(
                "visibilitychange",
                synchronizeAnimation,
            );
            resizeObserver?.disconnect();
            intersectionObserver?.disconnect();
            scene?.traverse((object) => {
                object.geometry?.dispose();
                object.material?.dispose();
            });
            texture?.dispose();
            renderer?.dispose();
            renderer?.domElement.remove();
            synchronize.current = () => {};
        };
    }, []);

    return (
        <div className="globe-visual">
            <div
                className="globe-stage"
                ref={container}
                aria-hidden={failed ? "true" : undefined}
            >
                {failed && (
                    <div
                        className="globe-fallback"
                        style={
                            fallback
                                ? { backgroundImage: `url(${fallback})` }
                                : undefined
                        }
                    />
                )}
            </div>
        </div>
    );
}
