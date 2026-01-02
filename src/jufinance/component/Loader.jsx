import React from 'react';

const Loader = ({ showImg }) => {
  return (
    <div className='loaderimage'>
      {showImg && (
        <>
        <img src="../../assets/images/loder.gif" width={100} height={100} alt="" />
        <br/>
        <p>Please Wait...</p>
        </>
      )}
    </div>
  );
};

export default Loader;