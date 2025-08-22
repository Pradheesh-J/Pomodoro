import { useState } from 'react';
import Hero from './components/Hero'

function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
          <div>
          <Hero/>
    </div>
  
  );
}

export default Home;