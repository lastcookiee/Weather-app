import React, { useRef, useState } from 'react'
import magnifyingGlass from './assets/magnifying-glass.png';
import clearSky from './assets/clear-sky.png';
import heavyRain from './assets/heavy-rain.png';
import Snow from './assets/snow.png';
import Clouds from './assets/weather.png';
import Haze from './assets/haze.png';
import Smoke from './assets/smoke.png';
import Mist from './assets/mist.png';
import Drizzle from './assets/drizzling.png';

const Api_Key = "5c86490ff1685b81ccc2dcc182a48a32";

const App = () => {

//REF
  const inputRef = useRef(null);
  const [apiData, setApiData] = useState(null)

  const WeatherTypes = [
    {type:'Clear',
      img: clearSky
    },
  {
    type : 'Rain',
    img: heavyRain
  },

  {type: 'Snow',
    img: Snow
  },

  {
    type: 'Clouds',
    img : Clouds
  },

  {
    type : 'Haze',
    img : Haze
  },

  {
    type : 'Smoke',
    img : Smoke
  },

  {
    type : 'Mist',
    img : Mist
  },

  {
    type : 'Drizzle',
    img : Drizzle
  },
  ];

  const fetchWeather = async () => {
    const location = inputRef.current.value;  // Get the location input
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${inputRef.current.value}&appid=${Api_Key}`;

    fetch(URL)
      .then(res => res.json())
      .then(data => {
        setApiData(null);        
        setApiData(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className='bg-gray-900 h-screen grid place-content-center'>
      <div className='bg-white w-96 p-4 rounded-3xl'>
        <div className='flex items-center justify-between'>
          <input type='text'
            ref={inputRef}
            placeholder='Enter Your Location' 
            className='text-xl border-b p-1 border-gray-200 font-bold uppercase'
          />
          <button onClick={fetchWeather}>
            <img src={magnifyingGlass} alt='Search' className='w-8' />
          </button>
        </div>
        <div>
          <div>
            <div className='text-center flex flex-col gap-6 mt-10'>
              <p className='text-xl font-bold'>Berlin,DE</p>
              <img src={WeatherTypes[5].img} alt="...." className='w-52 mx-auto'/>
              <h3 className='text-2xl font-extrabold text-zinc-800'>
                {WeatherTypes[5].type}
                </h3>



                <>
                <div className='flex justify-center'>
                  <img src='' alt=""/>
                </div>
                </>


            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App;
