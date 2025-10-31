import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast';
import { toast } from 'react-hot-toast/headless';

const CalculateUsingNewState = () => {
    console.log('Calculating name...')
    const [firstName, setFirstName] = React.useState('John');
    const [lastName, setLastName] = React.useState('Doe');
    const [fullName, setFullName] = React.useState(`${firstName} ${lastName}`);

    useEffect(() => {
        console.log('Updating full name...');
        toast(`Updating full name to ${firstName} ${lastName}`);
        setFullName(`${firstName} ${lastName}`);
    }, [firstName, lastName]);

 return (
    <>
    <Toaster />
    <div>Name Form </div>
    <input 
      value={firstName} 
      onChange={(e) => setFirstName(e.target.value)} 
      placeholder="First Name" 
    />
    <input 
      value={lastName} 
      onChange={(e) => setLastName(e.target.value)} 
      placeholder="Last Name" 
    />
    <div>
      Full Name: {fullName}
    </div>
    </>
  )
}

export default CalculateUsingNewState