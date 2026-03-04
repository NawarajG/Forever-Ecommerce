import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import ShopContextProvider, { ShopContext } from './contexts/ShopContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ShopContextProvider>
      <App />
    </ShopContextProvider>
      
  </BrowserRouter>,
)




// export const assets = {
    
// }

// export const products = {
//     id : 'aaaaa',
//     name : 'woman round neck cotton top',
//     description : '',
//     price : '100',
//     image : [],
//     category : 'woman',
//     subcategory : 'Topwear',
//     size : ['S', 'M', 'L'],
//     date : 1432349889,
//     bestseller : true,
// }