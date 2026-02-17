import React from 'react';
import { FaMobileAlt } from 'react-icons/fa';

const RotatePrompt = () => {
    return (
        <div className="rotate-warning">
            <div className="rotate-icon-container">
                <FaMobileAlt size={80} />
            </div>
            <p>Please rotate your device.<br/>Despair is best served vertically.</p>
        </div>
    );
};

export default RotatePrompt;
