import React from 'react';
import PropTypes from 'prop-types';

const ResponseDisplay = ({ message }) => {
  if (!message) return null;
  
  return (
    <div className="response">
      {message}
    </div>
  );
};

ResponseDisplay.propTypes = {
  message: PropTypes.string
};

export default ResponseDisplay;
