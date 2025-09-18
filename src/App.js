// // import logo from './logo.svg';
// import './App.css';

// import {  Routes, Route } from "react-router-dom";  



// import 'bootstrap/dist/css/bootstrap.min.css';





// import Navbar from './Navbar/Navbar';
// import Contactus from './Components/Contactus/Contactus';
// import Home from './Components/Home/Home';
// import Aboutus from './Components/Aboutus/Aboutus';
// // import Notfound from './Components/Router/Notfound';
// import Products from './Components/Productlist/Productlist'
// import Cart from './Components/Cart/Cart'
// // import Cardlist from './Components/Propdrilling/Cardlist'

// // import Productdetails from './Components/Router/Productdetails';




// function App() {
//   return ( 
     
//     <>
      
//   <Navbar/>
// <Routes>
//   <Route path="/" element={<Home/>}/>
//   <Route path="/products" element={<Products/>}/>
//   <Route path="/aboutus" element={<Aboutus/>}/>
//   <Route path="/contactus" element={<Contactus/>}/>
//     {/* <Route path="*" element={<Notfound/>}/> */}
//     <Route path='/cart' element={<Cart/>}/>
//     {/* <Route path="/Products/:ProductId" element={<Productdetails/>}/>  */}


// </Routes> 


//  </>

//   );
// }
// export default App;

// import logo from './logo.svg';
import './App.css';

// import { useState,createContext} from 'react';

import {  Routes, Route } from "react-router-dom";  



import 'bootstrap/dist/css/bootstrap.min.css';





import Navbar from './Navbar/Navbar';
import Contactus from './Components/Contactus/Contactus';
import Home from './Components/Home/Home';
import Aboutus from './Components/Aboutus/Aboutus';
// import Notfound from './Components/Router/Notfound';
import Productlist from './Components/Productlist/Productlist'
import Cart from './Components/Cart/Cart'
import Productdetails from './Components/Productdetails/Productdetails'
import Footer from './Components/Footer/Footer'


// import Cardlist from './Components/Propdrilling/Cardlist'

// import Productdetails from './Components/Router/Productdetails';




function App() {
  return ( 
     
    <>
      
  <Navbar/>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/productlist" element={<Productlist/>}/>
  <Route path="/aboutus" element={<Aboutus/>}/>
  <Route path="/contactus" element={<Contactus/>}/>
    {/* <Route path="*" element={<Notfound/>}/> */}
    <Route path='/cart' element={<Cart/>}/>
    <Route path="/productdetails" element={<Productdetails/>}/>
        {/* <Route path="/products/:productId" element={<Productdetails/>}/> */}
        <Route path="/product/:ProductId" element={<Productdetails />} />


    

</Routes>
<Footer/>





 </>

  );
}
export default App;







// import './App.css';
// import { Routes, Route } from "react-router-dom";
// import 'bootstrap/dist/css/bootstrap.min.css';

// import Navbar from './Navbar/Navbar';
// import Contactus from './Components/Contactus/Contactus';
// import Home from './Components/Home/Home';
// import Aboutus from './Components/Aboutus/Aboutus';
// import Productlist from './Components/Productlist/Productlist';
// import Cart from './Components/Cart/Cart';
// import Productdetails from './Components/Productdetails/Productdetails';
// import Footer from './Components/Footer/Footer';

// import { CartProvider } from './Context/CartContext'; // ✅ Import

// function App() {
//   return (
//     <CartProvider>   {/* ✅ Wrap here */}
//       <>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/productlist" element={<Productlist />} />
//           <Route path="/aboutus" element={<Aboutus />} />
//           <Route path="/contactus" element={<Contactus />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/product/:ProductId" element={<Productdetails />} />
//         </Routes>
//         <Footer />
//       </>
//     </CartProvider>
//   );
// }

// export default App;
