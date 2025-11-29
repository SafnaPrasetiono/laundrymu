import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import browserSync from 'vite-plugin-browser-sync';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        new browserSync({
            proxy: 'http://localhost:8000', // Ganti sesuai Laravel kamu
            files: [
                'app/**/*.php',
                'resources/views/**/*.blade.php',
                'routes/**/*.php',
            ],
            open: false,
        }),
    ],
    server: {
        // host: '192.168.18.137',
        // port: 5002,
        watch: {
            usePolling: true,
        },
    },
});

