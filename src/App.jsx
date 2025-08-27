import React from 'react'
import Person from './Person';
import Test from './components/Test';
import Product from './components/Product';
import Human from './components/Human';
import Person3 from './components/Person3';
import Laptop from './components/Laptop'
import Events from './components/Events';
import Counter from './components/Counter';
const App = () => {

  return (
    <>
      <h1>This is the Entry point</h1>
      {/* <Person />
      <Test /> */}
      <div><Product title="Samsung Galaxy S21" model="S21"
        price="79999"
        ram="8GB"
        rom="128GB"
        camera="64MP"
      />
        <Product title="Samsung Galaxy S22" model="S22"
          price="74599" />
        <Product title="iPhone 13"
          model="13" price="69999" /></div>

      <div>
        <Human name="John Doe" age="30" mobile="1234567890" address="123 Main St" />
      </div>
      <div>
        {/* <Human name="Jane Smith" age="25" mobile="0987654321" address="456 Elm St" /> */}
      </div>
      <div>
        <Person3 name="Alice Johnson" age="2" mobile="5551234567" address="789 Oak St"
          pancard={true}
        />
      </div>
      <div>
        {/* <Laptop 
          brand="Dell"
          model="XPS 13"
          price="99999"
          ram="16GB"
          rom="512GB"
          processor="Intel i7"
        /> */}
      </div>
      <div>
        {/* <Events /> */}
      </div>
      <div><Counter /></div>
    </>
  );
}

export default App