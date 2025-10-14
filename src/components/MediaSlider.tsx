import { useState } from 'react';

interface MediaItem {
    type: 'image' | 'video';
    src: string | null;
}

interface MediaSliderProps {
    media: MediaItem[];
    title: string;
}

const MediaSlider = ({ media, title }: MediaSliderProps) => {
    const validMedia = media.filter(m => m.src);
    const [active, setActive] = useState(0);

    if (validMedia.length === 0) return null;

    return (
        <div
            className="relative w-full min-h-56 max-h-56 overflow-hidden rounded-2xl shadow-xl border-2 border-primary/20 bg-gradient-to-br from-secondary/40 to-background group flex items-center justify-center"
            onMouseEnter={() => {
                if (validMedia.length > 1) {
                    let i = active;
                    const interval = setInterval(() => {
                        i = (i + 1) % validMedia.length;
                        setActive(i);
                    }, 1200);
                    (window as any).mediaSliderInterval = interval;
                }
            }}
            onMouseLeave={() => {
                setActive(0);
                clearInterval((window as any).mediaSliderInterval);
            }}
        >
            {validMedia.map((item, idx) => (
                <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-700 ${active === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    {item.type === 'image' ? (
                        <img src={item.src!} alt={title + ' image'} className="w-full h-56 object-contain rounded-2xl bg-muted" />
                    ) : (
                        <video controls src={item.src!} className="w-full h-56 object-cover" />
                    )}
                </div>
            ))}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                {validMedia.map((_, idx) => (
                    <span
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${active === idx ? 'bg-primary' : 'bg-muted'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default MediaSlider;
