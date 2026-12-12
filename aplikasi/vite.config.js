import { defineConfig } from "vite";

export default defineConfig({
    publicDir: false,
    build: {
        outDir: "public/build",
        emptyOutDir: true,
        rolldownOptions: {
            input: "resources/js/app.jsx",
            output: {
                entryFileNames: "app.js",
                assetFileNames: "app.[ext]",
            },
        },
    },
});
