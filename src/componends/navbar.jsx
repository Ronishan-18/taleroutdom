import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png'

function Nav() {
  return (
      <>
      <div className="pre-header" id="top">
    <div className="container">
      <div className="row">
        <div className="col-lg-8 col-sm-9">
          <div className="left-info">
            <ul>
              <li><a href="tel:+00012345678"><i className="fa fa-phone"></i>+000 1234 5678</a></li>
              <li><a href="mailto:infocompany@email.com"><i className="fa fa-envelope"></i>infocompany@email.com</a></li>
              <li><a href="#top"><i className="fa fa-map-marker"></i>St. London 54th Bull</a></li>
            </ul>
          </div>
        </div>
        <div className="col-lg-4 col-sm-3">
          <div className="social-icons">
            <ul>
              <li><a href="https://facebook.com" target="_blank" rel="noreferrer noopener"><i className="fab fa-facebook"></i></a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer noopener"><i className="fab fa-twitter"></i></a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer noopener"><i className="fab fa-linkedin"></i></a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer noopener"><i className="fab fa-github"></i></a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
 
 
  <header className="header-area header-sticky">
    <div className="container">
        <div className="row">
            <div className="col-12">
                <nav className="main-nav">
                    <Link to="/" className="logo">
                      <img src={logo} alt="" style={{maxWidth:'112px'}}/>
                    </Link>
                                        <ul className="nav">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/faq">FAQs</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul> 
                 
                    <button className='menu-trigger' aria-label="Menu">
                      <span>Menu</span>
                    </button>
                   
                </nav>
            </div>
        </div>
    </div>
  </header>
</>
         
  )
};
export default Nav;
