import './index.css'
import '@fortawesome/fontawesome-free/css/all.min.css'


function Header() {
  return (
    <>
      <header className="Container">
        <h2 className='heading'>Basha</h2>

        <ul className='nav'>
          <li>🏠Home</li>
          <li>🛍️Shop</li>
          <li>ℹ️About</li>
          <li>📞Contact</li>
          <li>🛒Cart</li>
        </ul>

        <div className='menu'>
          <a href="/box">
            <i className="fa-solid fa-bars"></i>
          </a>
        </div>

        <div className='hidden-menu' id='box'>
          <a href="/box" className='end'>
            <i className="fa-solid fa-xmark"></i>
          </a>

          <ul className='hidden-link'>
            <li>🏠Home</li>
            <li>🛍️Shop</li>
            <li>ℹ️About</li>
            <li>📞Contact</li>
            <li>🛒Cart</li>
          </ul>
        </div>
      </header>

      <div className='big-section'>
        <div className='section-container'>
          <div className='left-section'>
            <h1 className='h11'>
              Unlock Campus Life with Basha
            </h1>

            <p>
              Discover budget-friendly gadgets, study tools, and dorm vibes that fit your student wallet. Fast delivery, epic deals—because acing exams shouldn't cost a fortune.
            </p>

            <div>
              <button className='Bowser-Deals'>Browse Deals</button>
              <button className='Learn-More'>Learn More</button>
            </div>
          </div>

          <div className='right-section'>
            <img
              className="image1"
              src="https://images.unsplash.com/photo-1577985043696-8bd54d9f093f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Campus"
            />
          </div>
        </div>
</div>

      <div className='middel'>
        <h1>Hot Picks for Semester Survival</h1>
        <p>Curated just for you—grab these before they're gone.</p>
      </div>

      
        <div className='products-grid'>
          <div className='Card1'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStKtmAq7H7Jk4Rneb7pEj5k7GSvG07h2uIhA&s" alt="Laptop stand" />
            <h2>Ergonomic Laptop Stand</h2>
            <p>⭐⭐⭐⭐4.6(127 reviews)</p>
            <h3>$24.99 <span>$59.99</span></h3>
           
            <button className='btn'>Add to Cart</button>
          </div>

          <div className='Card1'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq4UtHawsVfQT_gFLelS8D9mlmdtB2gTdXJw&s" alt="Wireless earbuds" />
            <h2>Wireless Noise-Cancelling Buds</h2>
            <p>⭐⭐⭐⭐⭐5.0(89 reviews)</p>
           <h3>$24.99<span>$59.99</span></h3>
            <button className='btn'>Add to Cart</button>
          </div>

          <div className='Card1'>
            <img src="https://st.hzcdn.com/simgs/79b14af405e447df_9-5834/home-design.jpg" alt="Academic planner" />
            <h2>Undated Academic Planner</h2>
            <p>⭐⭐⭐⭐4.2(205 reviews)</p>
            <h3>$24.99<span>$59.99</span></h3>
            
            <button className='btn'>Add to Cart</button>
          </div>

          <div className='Card1'>
            <img src="https://assets.unileversolutions.com/v1/126373967.jpg" alt="Energy drink pack" />
            <h2>Energy Boost Drink Pack (12ct)</h2>
            <p>⭐⭐⭐⭐4.8(156 reviews)</p>
           <h3>$24.99<span>$59.99</span></h3>
           
            <button className='btn'>Add to Cart</button>
          </div>
        </div>

        <div className='view'><a href="/box">View All Products </a></div>

      
        <div className='sections-container'>
          <div className='left-section'>
            <h1 className='h111'>
              What Makes Basha Different?
            </h1>

            <p>
              Founded by a group of broke college kids in 2023, Sharief started as a dorm-room hack to score cheap tech and supplies. Today, we're your secret weapon for surviving finals week without the ramen-only diet.
            </p>

            <div className='feature-list'>
              <p>📦 Free shipping on orders $30+</p>
              <p>🚚 30-day hassle-free returns</p>
              <p>🏷️ Student discounts up to 20% off</p>
              <p>🏪 24/7 chat support (we're night owls too)</p>
            </div>
          </div>

          <div className='right-section'>
            <img
              className="image11"
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Team behind Basha"
            />
          </div>
        </div>
      

     

      
        <div className='container2'>
          <h1 className='h22'>What Students Are Saying</h1>
          <div className='small-contianer'>
          <div className='item'>
           <p> "Saved my butt during midterms—got my planner same-day. Prices are unbeatable!"
            <br /><br /><span>- Alex R., Sophomore</span></p>
          </div>

          <div className='item'>
            <p>"The earbuds are a game-changer for noisy libraries. Basha gets it."
           <br /><br /> <span>- Jordan L., Junior</span></p>
          </div>

          <div className='item'>
            <p>"Dorm decor on a budget? Yes please. Super fast shipping too."
            <br /><br /><span>- Sam K., Freshman</span></p>
          </div>
        </div>
        </div>


      <div className='container4'>
        <h2>Join the Basha Squad</h2>
        <p className='para'>
          Get first dibs on flash sales, exclusive drops, and that one gadget you didn't know you needed.
        </p>

        <form className='inputtag'>
          <input type="text" placeholder='Your Campus Email Here...' />
          <button className='button1'>
            <i className="fa-solid fa-rocket"></i> sign me up
          </button>
        </form>
      </div>

      <footer className='footer'>
        <div className='footer-container'>
          <div className='footers'>
            <h3>Basha</h3>
            <p className='lastpara'>
              Making student life a little less chaotic, one deal at a time.
            </p>

            <div className='icons1'>
              <a href="/box"><i className="fa-brands fa-instagram"></i></a>
              <a href="/box"><i className="fa-brands fa-tiktok"></i></a>
              <a href="/box"><i className="fa-brands fa-square-x-twitter"></i></a>
            </div>
          </div>

          <div className='footers'>
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/box">Shopping Info</a></li>
              <li><a href="/box">Returns</a></li>
              <li><a href="/box">Student Perks</a></li>
            </ul>
          </div>

          <div className='footers'>
            <h3>Support</h3>
            <ul>
              <li><a href="/box">Support</a></li>
              <li><a href="/box">Contact Us</a></li>
              <li><a href="/box">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <hr />

        <div className='final_para'>
          <p>© 2025 Basha Co. All rights reserved. | Built with ❤️ for students.</p>
        </div>
      </footer>
    </>
  )
}

export default Header