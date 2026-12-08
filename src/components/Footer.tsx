import HeadingTwo from '../components/HeadingTwo.tsx';
import { Link } from 'react-router';
import './footer.css';

function Footer() {
    return (
        <>
        <section className="footer-sect">
            <div className="footer-flex">
                <div>
                    <HeadingTwo>FINE PIECE</HeadingTwo>
                    <p className="footer-para">Honest materials. Thoughtful living.</p>
                </div>
                <div>
                <h3 className="footer-small-ttl">EXPLORE</h3>
                    <nav>
                        <ul className='footer-nav'>
                            <li className="footer-nav-link"><Link to="/">Home</Link></li>
                            <li className="footer-nav-link"><Link to="/products">Products</Link></li>
                            <li className="footer-nav-link"><Link to="/">Our studio</Link></li>
                            <li className="footer-nav-link"><Link to="/contact">Contact</Link></li>
                        </ul>
                    </nav>
                </div>
                <div>
                    <h3 className="footer-small-ttl">GET IN TOUCH</h3>
                    <a href="mailto:thantnyisoe@gmail.com" className='footer-ct-ways'>
                        thantnyisoe@gmail.com
                    </a>
                    <a href="tel:+959455572796" className='footer-ct-ways'>
                        +959 455 572 796
                    </a>
                    <a href="/" target="_blank" rel="noopener noreferrer" className='footer-ct-ways'>
                        Chat on WhatsApp ↗
                    </a>
                </div>
            </div>
            <div className="footer-copyright">
                <p>© 2025 Fine Piece Studio</p>
                <p>Made slowly. Made to stay.</p>
            </div>
        </section>
        </>
    )
}

export default Footer;