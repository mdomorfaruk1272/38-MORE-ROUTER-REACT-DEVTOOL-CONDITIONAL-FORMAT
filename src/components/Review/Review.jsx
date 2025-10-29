import { useEffect, useState } from 'react';
import { getDataBaseCart, processOrder, removeFromCart } from '../../utilities/fakedb';
import fakeData from '../../fakeData/fakeData';
import ReviewItem from '../ReviewItem/ReviewItem';
import Cart from '../Cart/Cart';
import happyImage from '../../images/giphy.gif';

const Review = () => {
    const [cart, setCart] = useState([]);
    const [orderPlaced, setOrderPlaced] = useState(false);

    useEffect(() => {
        const savedCart = getDataBaseCart();

        const productKeys = Object.keys(savedCart);
        const cartProducts = productKeys.map(key => {
            const product = fakeData.find(product => product.key === key);
            product.quantity = savedCart[key];
            return product;
        });
        setCart(cartProducts);
    }, []);

    const removeProduct = productKey => {
        const newCart = cart.filter(product => product.key !== productKey);
        setCart(newCart);
        removeFromCart(productKey);
    }
    
    const handlePlaceOrder = () => {
        setCart([]);
        setOrderPlaced(true);
        processOrder();
    }

    let thankyou;
    if(orderPlaced){
        thankyou = <img src={happyImage} />;
    }
    return (
        <div className='twin-container'>
            <div className='product-container'>
                {
                    cart.map(pd => <ReviewItem key={pd.key} product={pd} removeProduct={removeProduct}></ReviewItem>)
                }
                {
                    thankyou
                }
            </div>
            <div className='cart-container'>
                <Cart cart={cart}>
                    <button className='main-button' onClick={handlePlaceOrder}>Place Order</button>
                </Cart>
            </div>
        </div>
    );
};

export default Review;