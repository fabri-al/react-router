import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import axios from "axios";


function Products() {

    const [prodotti, setProdotti] = useState([]);
    const [paginaAttuale, setPaginaAttuale] = useState(1);

    function getData() {

        let url = "https://fakestoreapi.com/products";

               axios.get(url).then((res) => {

            console.log("dati", url, res);
            const risultati = res.data;
            const products = risultati.id;

            console.log("dati ricevuti da api: ", products);

            setPaginaAttuale(paginaAttuale + 1)

            setProdotti(res.data);

        })

            .catch(error => {
                console.error("Errore", error.message);
            })

    }

    function clearData() {

        setProdotti([]);
        setPaginaAttuale([])
    }


    return (

        <div id="master-container">

            <h2 id="prodotti">I nostri Prodotti</h2>
            <div className="buttons">

                <button id="carica-prodotti" onClick={getData}>Carica Prodotti</button>
                {<button id="cancella" onClick={clearData}>Cancella</button>}
            </div>
            <div id="container">
                {prodotti.map((product) => (
                    <div className="card" key={product.id}>
                        <img className="product-image" src={product.image} />
                        <p className="product-title" src>{product.title}</p>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Products
