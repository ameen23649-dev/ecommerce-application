import { useState } from "react";

const ProductArr = [
  {
    id: 1,
    name: "Laptop",
    price: 1000,
    description: "A powerful laptop for work and play.",
    image: "/images/laptop.png",
  },
  {
    id: 2,
    name: "Headphones",
    price: 200,
    description: "Noise-cancelling headphones with clear sound.",
    image: "/images/headphone.png",
  },
  {
    id: 3,
    name: "Smartphone",
    price: 800,
    description: "Latest smartphone with a stunning display.",
    image: "/images/smartphone.png",
  },
  {
    id: 4,
    name: "Backpack",
    price: 50,
    description: "Durable backpack for travel and daily use.",
    image: "/images/backpack.png",
  },
  {
    id: 5,
    name: "Watch",
    price: 150,
    description: "Stylish wristwatch with a classic design.",
    image: "/images/watch.png",
  },
];

// APP

export default function App() {
  const [addItem, setAddItem] = useState([]);
  const [item, setItem] = useState(0);
  const totalPrice = addItem.reduce((acc, curr) => acc + curr.price, 0);

  function handleItem() {
    setItem((item) => item + 1);
  }
  function handleItemDec() {
    setItem((item) => item - 1);
  }
  function handleAddItem(newItem) {
    setAddItem((preItem) => [...preItem, newItem]);
  }

  function onDeleteItem(id) {
    setAddItem((addItem) => addItem.filter((item) => item.id !== id));
  }
  return (
    <div className="app">
      <Logo />
      <ProductList onAddItem={handleAddItem} handleItem={handleItem} />
      <Cart
        addItem={addItem}
        onDeleteItem={onDeleteItem}
        handleItemDec={handleItemDec}
      />
      <CartSummary item={item} totalPrice={totalPrice} addItem={addItem} />
    </div>
  );
}

// LOGO

function Logo() {
  return (
    <header className="logo">
      <h1> easy buy 👜 </h1>
    </header>
  );
}

// PRODUCT LIST

function ProductList({ onAddItem, handleItem }) {
  return (
    <div className="productList">
      {ProductArr.map((product) => (
        <Product
          products={product}
          onAddItem={onAddItem}
          handleItem={handleItem}
          key={product.id}
        />
      ))}
    </div>
  );
}

// PRODUCTS

function Product({ products, onAddItem, handleItem }) {
  return (
    <div className="product">
      <h3> {products.name} </h3>
      <p> {products.description} </p>
      <p> {products.price} </p>
      <img src={products.image} alt={products.name} className="product-img" />
      <button
        onClick={() => {
          onAddItem(products);
          handleItem();
        }}
      >
        {" "}
        add to cart{" "}
      </button>
    </div>
  );
}

// CART

function Cart({ addItem, onDeleteItem, handleItemDec }) {
  return (
    <div className="cart">
      <h2 className="cart-title">🛒 Your Cart</h2>
      {addItem.length === 0 ? (
        <p className="empty-msg">Your cart is empty</p>
      ) : (
        addItem.map((items) => (
          <CartItem
            item={items}
            onDeleteItem={onDeleteItem}
            handleItemDec={handleItemDec}
            key={items.id}
          />
        ))
      )}
    </div>
  );
}

// CART ITEM

function CartItem({ item, onDeleteItem, handleItemDec }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-img" />

      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="desc">{item.description}</p>
        <p className="price">${item.price}</p>
        <button
          onClick={() => {
            onDeleteItem(item.id);
            handleItemDec();
          }}
        >
          {" "}
          ❌{" "}
        </button>
      </div>
    </div>
  );
}

function CartSummary({ item, totalPrice, addItem }) {
  return (
    <div>
      {addItem.length === 0 ? (
        ""
      ) : (
        <div className="summary">
          <p>
            {" "}
            total items: <span> {item} </span>{" "}
          </p>
          <p>
            {" "}
            total price: <span> {totalPrice} </span>{" "}
          </p>
        </div>
      )}
    </div>
  );
}
