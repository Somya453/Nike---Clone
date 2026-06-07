const Hero = () => {
    return (
      
    <main className="hero">

   <div className="hero-content">

                <h1>Run Faster. Look Better.</h1>
                <h2>Where Comfort Meets Performance</h2>

  <p>
    Discover the perfect blend of style and functionality in every step.
  </p>

  <div className="hero-btn">
    <button>Shop Now</button>
    <button className="secondary-btn">Category</button>
  </div>

  <div className="shopping">
    <p>Available On</p>

    <div className="brand-icons">
      <img src="/src/images/amazon.png" />
      <img src="/src/images/flipkart.png" />
    </div>
  </div>

 </div>

    <div className="hero-image">
        <img src="/src/images/shoe_image.png" alt="Brand Logo" />
    </div>



    </main>
    
  )
}

export default Hero;