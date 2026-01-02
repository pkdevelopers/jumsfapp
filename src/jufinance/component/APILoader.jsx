import React from 'react';

const APILoader = ({ showImg }) => {
  return (
    <div className='loaderimage'>
      {showImg && (
        <>
        <img src="../../assets/images/apiloader.gif" width={100} height={100} alt="" />
        <br/>
        <p className='mt-5'>Please Wait...</p>
        </>
      )}
    </div>
  );
};

export default APILoader;