import { useState } from "react";
import fakeData from "../../fakeData/fakeData";
import './Shop.css';
import Product from "../Product/Product";
import Cart from "../Cart/Cart";
import {addToCart} from '../../utilities/fakedb.js';

const Shop = () => {
    const first10 = fakeData.slice(0, 10);
    const [products] = useState(first10);
    const [cart, setCart] = useState([]);

    const handleAddProduct = (product) => {
        const newCart = [...cart, product];
        setCart(newCart);
        const sameItem = newCart.filter(pd => pd.key === product.key);
        addToCart(product.key, sameItem.length)
    }
    
    return (
        <div className="twin-container">
            <div className="product-container">
                {
                    products.map(product => <Product 
                    key={product.key} 
                    product={product} 
                    showAddToCart={true}
                    handleAddProduct={handleAddProduct}
                    ></Product>)
                }
            </div>
            <div className="cart-container">
                <Cart cart={cart}></Cart>
            </div>
        </div>
    );
};

export default Shop;