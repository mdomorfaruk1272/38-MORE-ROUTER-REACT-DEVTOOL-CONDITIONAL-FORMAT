import { useEffect, useState } from "react";
import fakeData from "../../fakeData/fakeData";
import './Shop.css';
import Product from "../Product/Product";
import Cart from "../Cart/Cart";
import {addToCart, getDataBaseCart} from '../../utilities/fakedb.js';
import { Link } from "react-router";

const Shop = () => {
    const first10 = fakeData.slice(0, 10);
    const [products] = useState(first10);
    const [cart, setCart] = useState([]);

    useEffect(()=>{
        const savedCart = getDataBaseCart();
        const productKeys = Object.keys(savedCart);
        const previousCart = productKeys.map(key => {
            const product = first10.find(pd => pd.key === key);
            product.quantity = savedCart[key];
            return product;
        });
        setCart(previousCart)
    }, [])

    const handleAddProduct = (product) => {
        const toBeAddedKey = product.key;
        const sameProduct = cart.find(pd => pd.key === toBeAddedKey);
        let count = 1;
        let newCart;
        if(sameProduct){
            count = sameProduct.quantity + 1;
            sameProduct.quantity = count;
            const others = cart.filter(pd => pd.key !== toBeAddedKey);
            newCart = [...others, sameProduct];
        }else {
            product.quantity = count;
            newCart = [...cart, product];
        }
        setCart(newCart);
        addToCart(product.key, count)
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
                <Cart cart={cart}>
                    <Link to='/review'>
                        <button className="main-button">Review Order</button>
                    </Link>
                </Cart>
            </div>
        </div>
    );
};

export default Shop;