import axios from 'axios';
import './App.css'
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function App() {

  const [data, setData] = useState([]);

  const api = "https://dummyjson.com/products";
  async function getMovieData(){
    try {
      const res = await axios.get(api);
      setData(res.data.products);
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  useEffect(()=>{
    getMovieData();
  },[])


  


  return (
    <>
     <p>hello axios</p>
     <div className="photo-container">
      {
      data.length > 0 ? data.slice(0,20).map((photo) => <div className="photo-card" key={photo.id}>
      <img
        src={photo.thumbnail}
        alt={photo.title}
        className="photo-thumb"
      />

      <div className="photo-content">
        <h3 className="photo-title">{photo.title}</h3>       
        <Link
          to={`/product/${photo.id}`}
          className="photo-btn"
        >
        Buy
        </Link>
      </div>
    </div>) : <p>No data available</p>
     }
     </div>
    </>
  )
}

export default App
