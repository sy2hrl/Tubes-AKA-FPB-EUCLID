import React, { useEffect, useRef, useState } from "react";
import {
    AmbientLight,
    DirectionalLight,
    Mesh,
    MeshPhongMaterial,
    PerspectiveCamera,
    Scene,
    SphereGeometry,
    SRGBColorSpace,
    Texture,
    WebGLRenderer,
} from "three";

const earthImage = "/images/bumi-blue-marble.png";

export default function Globe({ suspended }) {
    const container = useRef(null);
    const pausedRef = useRef(suspended);
    const synchronize = useRef(() => {});
    const [reducedMotion, setReducedMotion] = useState(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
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
        let earth;
        let texture;
        let imageUrl;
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
            earth.rotation.y += delta * 0.085;

            if (time - lastRender >= 1000 / 30) {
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
            try {
                const response = await fetch(earthImage, {
                    signal: abort.signal,
                });
                if (!response.ok)
                    throw new Error("Citra Bumi tidak dapat dimuat.");
                const blob = await response.blob();
                if (disposed) return;
                imageUrl = URL.createObjectURL(blob);
                const image = new Image();
                image.src = imageUrl;
                await image.decode();
                if (disposed) return;

                scene = new Scene();
                camera = new PerspectiveCamera(36, 1, 0.1, 100);
                camera.position.z = 5.4;
                renderer = new WebGLRenderer({
                    alpha: true,
                    antialias: true,
                    powerPreference: "low-power",
                });
                renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
                renderer.setClearColor(0x000000, 0);
                renderer.domElement.setAttribute("role", "img");
                renderer.domElement.setAttribute(
                    "aria-label",
                    "Bumi berputar menggunakan citra permukaan NASA Blue Marble.",
                );
                host.appendChild(renderer.domElement);
                texture = new Texture(image);
                texture.colorSpace = SRGBColorSpace;
                texture.anisotropy = Math.min(
                    4,
                    renderer.capabilities.getMaxAnisotropy(),
                );
                texture.needsUpdate = true;
                earth = new Mesh(
                    new SphereGeometry(1.5, 64, 48),
                    new MeshPhongMaterial({
                        map: texture,
                        shininess: 8,
                        specular: 0x182a40,
                    }),
                );
                earth.rotation.set(0.12, Math.PI * 0.92, -0.12);
                scene.add(earth);
                scene.add(new AmbientLight(0xffffff, 1.1));
                const sunlight = new DirectionalLight(0xffffff, 2.1);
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
                if (error.name !== "AbortError" && !disposed) setFailed(true);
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
            earth?.geometry.dispose();
            earth?.material.dispose();
            texture?.dispose();
            renderer?.dispose();
            renderer?.domElement.remove();
            if (imageUrl) URL.revokeObjectURL(imageUrl);
            synchronize.current = () => {};
        };
    }, []);

    return (
        <div className="globe-visual">
            <div className="globe-stage" ref={container}>
                {failed && (
                    <img
                        className="earth-image-fallback"
                        src={earthImage}
                        alt="Peta permukaan Bumi dari citra NASA Blue Marble"
                    />
                )}
            </div>
        </div>
    );
}
