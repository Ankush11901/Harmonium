import { useEffect, useRef, useState } from 'react';

export default function ScrollSequence() {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  
  useEffect(() => {
    // Preload all 240 frames
    const loadedImages = [];
    for (let i = 1; i <= 240; i++) {
        const img = new Image();
        const num = i.toString().padStart(3, '0');
        img.src = `/harmonica-scroll/ezgif-frame-${num}.jpg`;
        loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (images.length === 0) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    // State variable to hold current scroll fraction
    let currentScrollFraction = 0;

    const render = () => {
       const frameStart = 1;
       const frameEnd = 240;
       
       // Calculate current frame based on scroll fraction
       const currentFrame = frameStart + currentScrollFraction * (frameEnd - frameStart);
       const currentFrameIndex = Math.floor(currentFrame);
       
       // Boundary check for rendering safety
       const indexToRender = currentFrameIndex >= 240 ? 239 : (currentFrameIndex <= 1 ? 0 : currentFrameIndex - 1);
       
       if (images[indexToRender] && images[indexToRender].complete) {
          const img = images[indexToRender];
          
          if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
          }
          
          ctx.fillStyle = "#000000";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // Image cover rendering calculation
          const canvasRatio = canvas.width / canvas.height;
          const imgRatio = img.width / img.height;
          
          let renderWidth = canvas.width;
          let renderHeight = canvas.height;
          let renderX = 0;
          let renderY = 0;
          
          if (imgRatio > canvasRatio) {
            renderHeight = canvas.height;
            renderWidth = img.width * (canvas.height / img.height);
            renderX = (canvas.width - renderWidth) / 2;
          } else {
            renderWidth = canvas.width;
            renderHeight = img.height * (canvas.width / img.width);
            renderY = (canvas.height - renderHeight) / 2;
          }
          
          ctx.drawImage(img, renderX, renderY, renderWidth, renderHeight);
       }
    };

    const handleScroll = () => {
      // Calculate how far the user has scrolled as a fraction between 0 and 1
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      currentScrollFraction = Math.max(0, Math.min(1, maxScroll > 0 ? scrollTop / maxScroll : 0));
      requestAnimationFrame(render);
    };
    
    // Trigger render when images load asynchronously
    images.forEach((img) => {
       if (!img.complete) {
         img.addEventListener('load', render);
       }
    });
    
    const onResize = () => {
        handleScroll();
    };
    
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial render and draw
    handleScroll();
    const startupDraw = setTimeout(render, 100);

    return () => {
       window.removeEventListener('resize', onResize);
       window.removeEventListener('scroll', handleScroll);
       clearTimeout(startupDraw);
       images.forEach((img) => img.removeEventListener('load', render));
    };
  }, [images]);

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} />
    </div>
  );
}
