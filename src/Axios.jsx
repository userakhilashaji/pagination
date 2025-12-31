import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Axios = () => {
const [albums,setAlbums] = useState([]);
const [page,setPage] = useState(1);
const limit = 10;

useEffect(() => {
    fetchAlbums();
},[page]);

const fetchAlbums = async () => {
    const response = await axios.get(`https://jsonplaceholder.typicode.com/albums?_page=${page}&_limit=${limit}`);
    setAlbums(response.data);
}


  return (
    <div>
        <h2>Albums list</h2>

        <ul>
            {albums.map(album => (
                <li key={album.id}>{album.id}-{album.title}</li>
            ))}
        </ul>

        <button
         onClick={() => setPage(page - 1)}
         disabled={page === 1}
         >
         Prev
        </button>

        <span style={{margin:"0 10px"}}>
         Page {page}
        </span>

        <button
         onClick={() => setPage(page + 1)}
         //disabled={albums.length < limit}
         disabled={page === limit}
         >
         Next
        </button>
    </div>
  );
}

export default Axios;