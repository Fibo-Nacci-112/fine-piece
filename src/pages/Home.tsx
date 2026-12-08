
import { Link } from "react-router";
import Container from '../components/Container.tsx';
import HeadingEyebrow from '../components/HeadingEyebrow.tsx'
import HeadingTwo from '../components/HeadingTwo.tsx';
import Accordion, { type AccordionItemData } from '../components/Accordion.tsx';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import './home.css'
import "swiper/css";

// images
import mvBg01 from '../../public/home-page/mv_bg_01.png';
import mvBg02 from '../../public/home-page/mv_bg_02.png';
import mvBg03 from '../../public/home-page/mv_bg_03.png';
import piece1 from '../../public/products/arc_longue_chair.png'
import piece2 from '../../public/products/gather_dining_table.png'
import piece3 from '../../public/products/line_sideboard.png'

function Home() {
    const faqItems: AccordionItemData[] = [
        {
            id: 'care',
            title: 'How do I care for solid wood?',
            content: 'Dust with a soft, dry cloth. For spills, use a lightly damp cloth and dry the surface straight away.',
        },
        {
            id: 'placement',
            title: 'Where should I place my furniture?',
            content: 'Yes, delivery options are arranged upon order confirmation.',
        },
        {
            id: 'durability',
            title: 'Will my piece change over time?',
            content: 'Yes, delivery options are arranged upon order confirmation.',
        },
    ];

    return (
        <>
        {/* MV start */}
        <section className='mv-sect'>
            <div className="mv-swiper">
                <Swiper
                    className="mv-swiper"
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    >
                    <SwiperSlide>
                        <img src={mvBg01} alt="01 / 03 — THE GATHER COLLECTION" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={mvBg02} alt="02 / 03 — THE GATHER COLLECTION" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={mvBg03} alt="03 / 03 — THE GATHER COLLECTION" />
                    </SwiperSlide>
                </Swiper>
            </div>
            <Container>
                <div className="mv-flex">
                    <div className="mv-text-block">
                        <p className="mv-eyebrow">INDEPENDENT DESIGN. ENDURING CRAFT.</p>

                        <h1 className="mv-title">
                            Furniture for <br />
                            the way you live.
                        </h1>

                        <p className="mv-description">
                            Considered pieces, made by hand. Bringing warmth, character and a
                            little more meaning to your everyday.
                        </p>
                        <a href="#" className="common-btn mv-btn">Explore the collection</a>
                    </div>
                    <div className="mv-bottom">
                        <p className="mv-bottom-eyebrow">DESIGNED WITH INTENTION. MADE TO LAST.</p>
                        <p className="mv-bottom-collection">01 / 03     —     THE GATHER COLLECTION</p>
                    </div>
                </div>
            </Container>
        </section>
        {/* MV end */}


        {/* Products Section start */}
        <section className='products-sect sect-padding'>
            <Container>
                <HeadingEyebrow>SELECTED WORKS / 2025</HeadingEyebrow>
                <div className="products-ttl-flex">
                    <HeadingTwo>A few things we’ve made.</HeadingTwo>
                    <Link to="/produts" className="common-link">View all pieces</Link>
                </div>
                <div className="products-grid">
                    <a href='#' className="product-card">
                        <img src={piece1} className="product-card-image" alt="Arc Longue Chair" />
                        <p className="product-label">Arc lounge chair</p>
                        <span className='product-desc'>Seating / Solid oak</span>
                    </a>
                    <a href='#' className="product-card">
                        <img src={piece2} className="product-card-image" alt="Gather dining table" />
                        <p className="product-label">Gather dining table</p>
                        <span className='product-desc'>Tables / Solid oak</span>
                    </a>
                    <a href='#' className="product-card">
                        <img src={piece3} className="product-card-image" alt="Line sideboard" />
                        <p className="product-label">Line sideboard</p>
                        <span className="product-desc">Storage / Walnut</span>
                    </a>
                </div>

            </Container>
        </section>
        {/* Products Section end */}

        {/* Space Section start */}
        <section className="space-sect sect-padding silver-bg">
            <Container>
                <HeadingEyebrow>04 / MADE FOR YOUR SPACE</HeadingEyebrow>
                <HeadingTwo>A considered fit.<br></br> A home that feels like you.</HeadingTwo>
                <h3 className="space-small-ttl">Not sure where to begin?</h3>
                <p className="space-para">Start with your room, your routines and the pieces you love. We’ll talk through proportions, materials and the details that make a space feel personal.</p>
                <Link to="/contact" className="common-link">Bring your ideas to the conversation</Link>
            </Container>
        </section>
        {/* Space Section end */}

        {/* FAQ Section start */}
        <section className="faq-sect sect-padding">
            <Container>
                <HeadingEyebrow>05 / LIVING WITH FINE PIECE</HeadingEyebrow>
                <HeadingTwo>Made to last.<br></br>Cared for simply.</HeadingTwo>
                <p className="faq-para">A little everyday care helps natural materials age beautifully.</p>
                <Accordion items={faqItems} />
            </Container>
        </section>
        {/* FAQ Section end */}

        {/* Contact Section start */}
        <section className="ct-sect sect-padding silver-bg">
            <Container>
                <HeadingEyebrow>SOMETHING UNIQUELY YOURS</HeadingEyebrow>
                <HeadingTwo>Have a piece in mind?</HeadingTwo>
                <p className="faq-para">Let’s make it together. Tell us what you’re imagining.</p>
                <Link to="/contact" className="common-btn ct-btn">Start a conversation</Link>
            </Container>
        </section>
        {/* Contact Section end */}
        
        </>
    )
}

export default Home;