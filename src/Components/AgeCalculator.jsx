import React, { useState } from 'react';
import './AgeCalculator.css';

const AgeCalculator = () => {
    const [dob,setDob] = useState("");
    const [age, setAge] = useState(null);

    const calculate = ()=>{
        if(dob==="") return;
        const birthDate = new Date(dob);
        const today = new Date();
       
        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();
        
        if (days < 0) {
            months--;
            days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }
        setAge({years, months, days});
    }
    return (
        <div className='age-calculator'>
            <h1>Age Calculator</h1>
            <input type="date" value={dob} onChange={(e)=>{setDob(e.target.value)}} />
            <button onClick={calculate}>Calculate</button>
            {age &&(<p>{`Your Age Is : ${age.years} Years - ${age.months} Months - ${age.days} Days 👍`}</p>)}
        </div>
    );
};

export default AgeCalculator;