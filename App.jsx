import { useState } from 'react';
import './App.css';

function Navbar() {
  return (
    <nav className='navbar'>
      <div className='logo'>👟</div>

      <ul className='nav-links'>
        <li>Home</li>
        <li>Categories</li>
        <li>About Us</li>
      </ul>
    </nav>
  );
}

function App() {

  const shoes = [
    {
      id: 1,
      name: 'White Casual Sneaker',
      price: 70,
      image: '/public/shoe1.jpg'
    },
    {
      id: 2,
      name: "MAC TREE Men's Mid Top Ankle Boots",
      price: 90,
      image: '/public/shoe2.jfif'
    },
    {
      id: 3,
      name: 'Campus Mens Sneakers',
      price: 50,
      image: '/public/shoe3.jfif'
    },
    {
      id: 4,
      name: 'Campus Mens OG-03 Sneakers',
      price: 75,
      image: '/public/shoe4.jfif'
    },
    {
      id: 5,
      name: 'U.S POLO ASSN. PanalSneakers',
      price: 99,
      image: '/public/shoe5.jfif'
    },
    {
      id: 6,
      name: 'ASIAN Mens Sports Shoes',
      price: 68,
      image: '/public/shoe6.jfif'
    },
    {
      id: 7,
      name: 'ASIAN Mens THAR-02 Sneakers',
      price: 120,
      image: '/public/shoe7.jfif'
    },
    {
      id: 8,
      name: 'ASIAN Mens AIRWEAVE-02 Sports Shoes',
      price: 40,
      image: '/public/shoe8.jfif'
    }
  ];

  const [cart, setCart] = useState([]);

 const addToCart = (shoe) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find(
      (item) => item.id === shoe.id
    );
    if (existingItem) {
      return prevCart.map((item) =>
        item.id === shoe.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
     return [...prevCart, { ...shoe, quantity: 1 }];
  });
};
    const increaseQuantity = (id) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (id) => {
  setCart((prevCart) =>
    prevCart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);


  return (
    <>
      <Navbar />

      <div className='main-container'>

        <div className='shoe-section'>

          {shoes.map((shoe) => (

            <div className='shoe-product' key={shoe.id}>

              <img
                src={shoe.image}
                alt={shoe.name}
              />

              <div className='shoe-card'>

                <h3>{shoe.name}</h3>

                <p>${shoe.price}</p>

                <button onClick={() => addToCart(shoe)}>
                  Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>

        <div className="cart-section">

           <h2>Shopping Cart</h2>
           <div className='cart-items'>
            {cart.map((item) => (
                 <div className="cart-item" key={item.id}>

                 <p>{item.name}</p>

                    <p>Price: ${item.price}</p>

                         <div className="quantity">

                  <button onClick={() => decreaseQuantity(item.id)}>
                  -
                       </button>

                         <span>{item.quantity}</span>

                            <button onClick={() => increaseQuantity(item.id)}>
                              +
                                                 </button>

           </div>
                  </div>
                     ))}

                    <h3>Total: ${total.toFixed(2)}</h3>

           </div>

        </div>

      </div>
    </>
  );
}

export default App;
