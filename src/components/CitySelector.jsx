import { useState, useEffect } from 'react';
import axios from 'axios';
// import './App.css';

function App() {
  const [selectedCountry, setSelectedCountry] = useState("")
  const [selectedState, setSelectedState] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [countries, setCountries] = useState([])
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])

  const fetchCountriesData = async () => {
    try{
      const responseCountries = 
      await axios.get("https://crio-location-selector.onrender.com/countries");
      setCountries(responseCountries.data);
    }
    catch(err){
       console.error('Something failed:', err);
    }
  }
  const fetchStatesData = async (country) => {
  try{
    const responseStates = await axios.get(`https://crio-location-selector.onrender.com/country=${encodeURIComponent(country)}/states`);
    setStates(responseStates.data);
  }
  catch(err){
console.error('Something failed:', err);
  }
  }
const fetchCitiesData = async (country, state) => {
  try{
    const responseCities = await axios.get(`https://crio-location-selector.onrender.com/country=${encodeURIComponent(country)}/state=${encodeURIComponent(state)}/cities`);
    setCities(responseCities.data);
  }
  catch(err){
console.error('Something failed:', err);
  }
}



  useEffect(() => {
  fetchCountriesData();
  

  },[]);

  useEffect(() => {
    setSelectedState("");
    setSelectedCity("");
    setStates([]);
    setCities([]);
    if(selectedCountry){
      fetchStatesData(selectedCountry);
     
  }
}
  , [selectedCountry]);

  useEffect(() => { if(selectedCountry && selectedState){
     setSelectedCity("");
    setCities([]);
      fetchCitiesData(selectedCountry, selectedState);
     
  }}, [selectedCountry, selectedState]);
 

  return (
    <div>
   <h1 style = {{textAlign: 'center', marginTop: '50px', marginBottom: '50px'}}>Select Location</h1>
   <div style = {{textAlign: 'center', marginBottom: '30px'}}>
    <select value = {selectedCountry} onChange= {(e) => setSelectedCountry(e.target.value)} 
    style ={{width:'250px', height: '30px', marginRight: '20px'}}>
      <option value = "">---select---</option>
      {countries.map((country) => (<option value = {country} key ={country}>{country}</option>))}
      
    </select>
    <select value = {selectedState} onChange={(e) => setSelectedState(e.target.value) }
      style ={{width:'125px', height: '30px', marginRight: '20px'}}  disabled={!selectedCountry || states.length === 0}>
    <option value = "">---select---</option>
     {states.map((state) => (<option value = {state} key ={state}>{state}</option>))}
    
    </select>
    <select value = {selectedCity} onChange={(e) => setSelectedCity(e.target.value)}
       style ={{width:'125px', height: '30px', marginRight: '20px'}} disabled={!selectedState || cities.length === 0}>
    <option value = "">---select---</option>
    {cities.map((city) => (<option value = {city} key ={city}>{city}</option>))}
    
      
    </select>
   </div>
   <div style = {{textAlign: 'center'}}>{selectedCountry && selectedState && selectedCity && <p>You selected {selectedCity}, {selectedState}, {selectedCountry}</p>}</div>
   </div>
  
  )
}

export default App
