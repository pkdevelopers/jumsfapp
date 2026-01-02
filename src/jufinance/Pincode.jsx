import React, { useState } from 'react';
import "../App.css";

function Pincode() {
    const [pincode, setPincode] = useState('');
    const [pincodeData, setPincodeData] = useState([]);
    const [error, setError] = useState(null);

    const handleInputChange = (e) => {
        setPincode(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
            const data = await response.json();
            if (data && data.length > 0) {
                setPincodeData(data[0].PostOffice); // Assuming PostOffice is an array in data[0]
            } else {
                setError("Pincode not found");
            }
        } catch (error) {
            setError("Error fetching the API");
            console.error(error);
        }
    };

    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-12 mt-5'>
                    <div className='inputtt'>
                        <label htmlFor='Pincode' style={{ alignItems: 'center', display: 'flex' }}>Pin Code</label>
                        <input
                            type='text'
                            name="Pincodevalue"
                            id="Pincodevalue"
                            style={{ width: '100%', display: 'block', marginTop: '10px', height: '40px' }}
                            value={pincode}
                            onChange={handleInputChange}
                        />
                    </div>
                </div>
                <div className='col-md-12 mt-2'>
                    <div className='submittt'>
                        <button
                            id='submittt'
                            name="submittt"
                            style={{ width: '100%', border: '1px solid green', color: '#fff', background: 'green', height: '40px' }}
                            onClick={handleSubmit}
                        >
                            Submit
                        </button>
                    </div>
                </div>
            </div>
            <div className='row'>
                {pincodeData.length > 0 && (
                    <table style={{width:'100%', textAlign:'justify', position:'absolute',left:'20px'}}>
                        <thead>
                            <tr>
                                <th>Sn.</th>
                                <th>Name</th>
                                {/* <th>Branch Type</th> */}
                                {/* <th>Delivery Status</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {pincodeData.map((postOffice, index) => (
                                <tr key={index}>
                                    <td>{index+1}</td>
                                    <td>{postOffice.Name}</td>
                                    {/* <td>{postOffice.BranchType}</td> */}
                                    {/* <td>{postOffice.DeliveryStatus}</td> */}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {error && <div>{error}</div>}
            </div>
        </div>
    );
}

export default Pincode;
