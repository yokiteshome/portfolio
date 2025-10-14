import React from 'react';

interface MediaItem {
    type: 'image' | 'video';
    src: string | null;
    cover?: boolean;
}

interface MediaPreviewProps {
    media: MediaItem[];
    title: string;
    open: boolean;
    onClose: () => void;
}

const MediaPreview = ({ media, title, open, onClose }: MediaPreviewProps) => {
    const [active, setActive] = React.useState(0);
    const [fullscreen, setFullscreen] = React.useState(false);
    const startX = React.useRef<number | null>(null);
    const validMedia = media.filter(m => m.src);
    const modalRef = React.useRef<HTMLDivElement>(null);

    // Handle browser fullscreen API
    React.useEffect(() => {
        if (fullscreen && modalRef.current) {
            if (document.fullscreenElement !== modalRef.current) {
                modalRef.current.requestFullscreen?.();
            }
        } else if (!fullscreen && document.fullscreenElement) {
            document.exitFullscreen?.();
        }
        // Exit fullscreen if modal closes
        if (!open && document.fullscreenElement) {
            document.exitFullscreen?.();
        }
    }, [fullscreen, open]);

    // Exit fullscreen if user presses Escape or closes via browser
    React.useEffect(() => {
        const handleFsChange = () => {
            if (!document.fullscreenElement) {
                setFullscreen(false);
            }
        };
        document.addEventListener('fullscreenchange', handleFsChange);
        return () => document.removeEventListener('fullscreenchange', handleFsChange);
    }, []);

    React.useEffect(() => {
        if (!open) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') setActive(a => (a - 1 + validMedia.length) % validMedia.length);
            if (e.key === 'ArrowRight') setActive(a => (a + 1) % validMedia.length);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [open, validMedia.length, onClose]);

    if (!open || !media || media.length === 0) return null;

    const handleTouchStart = (e: React.TouchEvent) => {
        startX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e: React.TouchEvent) => {
        if (startX.current === null) return;
        const endX = e.changedTouches[0].clientX;
        const diff = endX - startX.current;
        if (Math.abs(diff) > 50) {
            if (diff > 0) setActive(a => (a - 1 + validMedia.length) % validMedia.length);
            else setActive(a => (a + 1) % validMedia.length);
        }
        startX.current = null;
    };

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 ${fullscreen ? 'bg-black' : ''}`}
            onClick={e => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                ref={modalRef}
                className={`relative bg-background rounded-2xl shadow-2xl p-6 ${fullscreen ? 'w-screen h-screen max-w-none' : 'max-w-4xl w-full'} flex flex-col items-center justify-center`}
                style={fullscreen ? { minHeight: '100vh', maxHeight: '100vh' } : undefined}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                tabIndex={-1}
            >
                {/* Left Arrow */}
                {validMedia.length > 1 && (
                    <button
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-muted/80 hover:bg-primary/20 text-primary rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
                        onClick={e => {
                            e.stopPropagation();
                            setActive(a => (a - 1 + validMedia.length) % validMedia.length);
                        }}
                        aria-label="Previous media"
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
                    </button>
                )}
                <button
                    className="absolute top-4 right-4 text-primary bg-muted rounded-full w-8 h-8 flex items-center justify-center hover:bg-primary/20 transition"
                    onClick={onClose}
                    aria-label="Close preview"
                >
                    &times;
                </button>
                <button
                    className="fixed md:absolute bottom-6 right-6 md:bottom-6 md:right-6 text-primary bg-muted rounded-full w-10 h-10 flex items-center justify-center hover:bg-primary/20 transition shadow-lg z-20"
                    style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }}
                    onClick={e => { e.stopPropagation(); setFullscreen(f => !f); }}
                    aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                >
                    {fullscreen ? (
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 15V19H5" /><path d="M15 9V5H19" /><path d="M5 5L19 19" /></svg>
                    ) : (
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 15H19V19" /><path d="M9 9H5V5" /><path d="M19 5L5 19" /></svg>
                    )}
                </button>
                <div className="w-full mb-4 select-none flex items-center justify-center" style={fullscreen ? { minHeight: '80vh', maxHeight: '90vh' } : { minHeight: '40vh', maxHeight: '70vh' }}>
                    {/* Swipe hint for mobile */}
                    {validMedia.length > 1 && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground pointer-events-none select-none md:hidden">
                            <span className="bg-muted/80 px-3 py-1 rounded-full">Swipe left/right</span>
                        </div>
                    )}
                    {validMedia[active].type === 'image' ? (
                        <img src={validMedia[active].src!} alt={title + ' image'} className={`w-full ${fullscreen ? 'max-h-[90vh]' : 'max-h-[70vh]'} object-contain rounded-xl bg-muted`} draggable={false} />
                    ) : (
                        <video controls src={validMedia[active].src!} className={`w-full ${fullscreen ? 'max-h-[90vh]' : 'max-h-[70vh]'} object-contain rounded-xl bg-muted`} />
                    )}
                </div>
                <div className="flex gap-2 justify-center mt-2">
                    {/* Right Arrow */}
                    {validMedia.length > 1 && (
                        <button
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-muted/80 hover:bg-primary/20 text-primary rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
                            onClick={e => {
                                e.stopPropagation();
                                setActive(a => (a + 1) % validMedia.length);
                            }}
                            aria-label="Next media"
                        >
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
                        </button>
                    )}
                    {validMedia.map((_, idx) => (
                        <button
                            key={idx}
                            className={`w-3 h-3 rounded-full border-2 border-primary transition-all duration-300 ${active === idx ? 'bg-primary scale-110 shadow-lg' : 'bg-background/80'}`}
                            onClick={() => setActive(idx)}
                            aria-label={`Show media ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MediaPreview;
