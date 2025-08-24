import "./Hero.css";
const Hero = () => {
  return (
    <div className="Hero-body">
      <div className="Text">
        <h1>WELCOME TO DEMMY STORE.</h1>
        <p>
          Welcome to [Your Store Name] – your one-stop destination for quality
          products at unbeatable prices. We believe shopping should be simple,
          enjoyable, and rewarding, which is why we’ve carefully curated a wide
          range of products — from the latest fashion trends and must-have
          gadgets to timeless essentials for your everyday life.
        </p>
        <button className="btn">
          Shop now<span> »</span>
        </button>
      </div>
      <div>
        <img src="./public/images (1).jpeg" className="hero" />
      </div>
    </div>
  );
};

export default Hero;
