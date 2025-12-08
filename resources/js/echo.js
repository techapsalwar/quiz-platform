import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

// Lazy Echo initialization - only connect when needed
let echoInstance = null;

window.getEcho = () => {
    if (echoInstance) return echoInstance;

    const reverbKey = import.meta.env.VITE_REVERB_APP_KEY;

    if (!reverbKey) {
        console.warn('Reverb key not configured. Real-time features disabled.');
        return null;
    }

    echoInstance = new Echo({
        broadcaster: 'reverb',
        key: reverbKey,
        wsHost: import.meta.env.VITE_REVERB_HOST ?? 'localhost',
        wsPort: import.meta.env.VITE_REVERB_PORT ?? 8080,
        wssPort: import.meta.env.VITE_REVERB_PORT ?? 8080,
        forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'http') === 'https',
        enabledTransports: ['ws', 'wss'],
    });

    window.Echo = echoInstance;
    return echoInstance;
};

// Don't auto-connect - pages that need real-time will call getEcho()
