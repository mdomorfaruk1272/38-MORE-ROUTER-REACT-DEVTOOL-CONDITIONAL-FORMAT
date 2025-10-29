# 38-6 Place Order, Clear state, show conditional image

## children property of props obj is used to get the child component of a parent component

### ==> function App(){
    return (
        <Hero>
        <h1> I am hero</h1>
        </Hero>
    )
}

### ==> function Hero(props){
    return (
        <div>
        {props.children}
        </div>
    )
}
