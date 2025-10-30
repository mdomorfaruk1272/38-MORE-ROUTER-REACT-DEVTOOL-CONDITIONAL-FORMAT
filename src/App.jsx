import './App.css'
import Header from './components/Header/Header';
import Inventory from './components/Inventory/Inventory.jsx';
import NotFound from './components/NotFound/NotFound.jsx';
import ProductDetail from './components/ProductDetail/ProductDetail.jsx';
import Review from './components/Review/Review.jsx';
import Shop from './components/Shop/Shop.jsx';
import Setting from './components/Setting/Setting.jsx';
import Profile from './components/Profile/Profile.jsx';
import { BrowserRouter as Router, Route, Routes } from 'react-router';

function App() {
  
  return (
    <div>

      <Header></Header>
    <Router>
      <Routes>
        <Route path='/shop' Component={Shop}></Route>
        <Route path='/review' Component={Review}></Route>
        <Route path='/inventory' Component={Inventory}></Route>
        <Route exact path='/' Component={Shop}></Route>
        <Route path='/product/:productKey' Component={ProductDetail}></Route>
        <Route path='/profile' Component={Profile}>
          <Route path='setting' Component={Setting}></Route>
        </Route>
        <Route exact path='*' Component={NotFound}></Route>
      </Routes>
    </Router>
    </div>
  )
}

export default App
