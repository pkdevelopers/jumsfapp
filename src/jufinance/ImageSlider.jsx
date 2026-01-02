import React from 'react';
import "../App.css";
import SimpleImageSlider from "react-simple-image-slider";

const images = [
  { url: "/assets/images/loginpage.png" },
  { url: "/assets/images/loginpage.png" },
  { url: "/assets/images/loginpage.png" },
  { url: "/assets/images/loginpage.png" },
  { url: "/assets/images/loginpage.png" },
];

const ImageSlider = () => {
  return (
<div>
    <div className='container'>
    <div className='row'>
        <div className='col-md-12'>
            <div className='imagesliderrrr text-center '>
      <SimpleImageSlider
        width="100%"
        height={150}
        images={images}
        showBullets={true}
        showNavs={true}
        autoPlay={true}/>
      </div>
      </div>
    </div>
    </div>
    </div>
  );
};

export default ImageSlider;
