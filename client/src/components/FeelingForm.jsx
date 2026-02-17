import React, { useState } from 'react';
import PropTypes from 'prop-types';

const FeelingForm = ({ onSubmit, loading }) => {
  const [feeling, setFeeling] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feeling.trim()) {
      setError('Silence is also an answer, but I need words.');
      return;
    }
    setError('');
    onSubmit(feeling);
  };

  const handleChange = (e) => {
    setFeeling(e.target.value);
    if (error) setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={feeling}
        onChange={handleChange}
        placeholder="Pour your emptiness here..."
        disabled={loading}
        style={{ borderColor: error ? '#522' : undefined }}
      />
      {error && <div style={{ color: '#844', marginTop: '-0.5rem', marginBottom: '0.5rem', fontSize: '0.8rem', fontStyle: 'italic' }}>{error}</div>}
      <button type="submit" disabled={loading}>
        
        {loading ? 
        <span className='fade-in'>Processing despair...</span> : 
        <span className='fade-in'>Demotivate Me</span>
        }
      </button>
    </form>
  );
};

FeelingForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool
};

export default FeelingForm;
