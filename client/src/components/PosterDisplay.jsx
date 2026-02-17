import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import html2canvas from 'html2canvas';

const PosterDisplay = ({ title, quote, onClose }) => {
  const posterRef = useRef(null);

  const handleDownload = async () => {
    if (!posterRef.current) return;
    try {
      const canvas = await html2canvas(posterRef.current, {
        backgroundColor: '#000000', // Capture with black background
        scale: 2, // Higher quality
        useCORS: true,
      });
      const link = document.createElement('a');
      link.download = `demotivator-${title.toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Failed to capture poster:', err);
    }
  };

  return (
    <div className="poster-container fade-in">
      <div className="poster-frame" ref={posterRef}>
        <div className="poster-image-area">
           {/* The background image of the body acts as the image, 
               but for the download capture we might need a div that 
               mimics the background or captures the current view. 
               
               For true demotivator style, usually there is an image. 
               Since our app HAS a background image, let's create a 
               transparent window that lets the background show through,
               or just rely on the text placement.
               
               Actually, for html2canvas to capture the background image, 
               it needs to be part of the element.
           */}
           <div className="poster-image-placeholder"></div>
        </div>
        <div className="poster-text-area">
          <h1 className="poster-title">{title}</h1>
          <p className="poster-quote">{quote}</p>
        </div>
      </div>
      
      <div className="poster-controls">
        <button onClick={handleDownload} className="control-btn download-btn">Download Misery</button>
        <button onClick={onClose} className="control-btn close-btn">Try Again</button>
      </div>
    </div>
  );
};

PosterDisplay.propTypes = {
  title: PropTypes.string.isRequired,
  quote: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired
};

export default PosterDisplay;
