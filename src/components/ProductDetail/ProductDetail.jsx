import React from 'react';
import { useParams } from 'react-router';
import fakeData from '../../fakeData/fakeData';
import NotFound from '../NotFound/NotFound';
import Product from '../Product/Product';

const ProductDetail = () => {
    const {productKey} = useParams();
    const product = fakeData.find(product => product.key === productKey);
    console.log(product);
   
    return (
        <div>
            <h1>Your Product Details.</h1>
            <Product showAddToCart={false} product={product}></Product>
        </div>
    );
};

export default ProductDetail;