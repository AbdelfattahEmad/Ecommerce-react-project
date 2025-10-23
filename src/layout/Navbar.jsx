import React from "react";
import "../assets/styles/_header.scss";
import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../public/images/Logo.svg";
import bell from "../../public/images/bell.svg";
import cart from "../../public/images/cart.svg";
import user from "../../public/images/user.svg";
import lang from "../../public/images/lang.svg";
import Dropdown from "react-bootstrap/Dropdown";
import { useLanguage } from "../../LanguageContext";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { changeLanguage } = useLanguage();
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div
          className={`menu-icon ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
        >
          &#9776;
        </div>

        <div className="Nav_one">
          <Link to="/" className="logo">
            <img src={Logo} alt="" />
          </Link>
          {/* 
          <div className="City_button">
            <DropdownButton
              id="dropdown-basic-button"
              title="المدينه"
              variant="Danger"
            >
              <Dropdown.Item href="#/action-1">القاهره</Dropdown.Item>
              <Dropdown.Item href="#/action-2"> الجيزه</Dropdown.Item>
              <Dropdown.Item href="#/action-3"> اسكندريه</Dropdown.Item>
            </DropdownButton>
          </div> */}
        </div>

        <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" className="Link 800">
              {t("Home")}
            </Link>
          </li>
          <li>
            <Link to="category" className="Link">
              {t("category")}
            </Link>
          </li>
          <li>
            <Link to="products" className="Link">
              {t("products")}
            </Link>
          </li>
          <li>
            <Link to="About" className="Link">
              {t("About")}
            </Link>
          </li>
          <li>
            <Link to="contactus" className="Link">
              {t("contactus")}
            </Link>
          </li>
        </ul>

        <div className="Nav_one">
          <div className="Notifications">
            <div className="button_lang">
              <Dropdown>
                <Dropdown.Toggle id="dropdown-basic">
                  <img src={lang} alt="" />
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">
                    <button
                      className="btn_lng"
                      onClick={() => changeLanguage("en")}
                    >
                      EN
                    </button>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    {" "}<button
                      className="btn_lng"
                      onClick={() => changeLanguage("ar")}
                    >
                      AR
                    </button>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>

            <Link to="cart" className="Cart">
              <img src={cart} alt="" />
              <span>1</span>
            </Link>

            <div className="Cart notification_bell">
              <Dropdown>
                <Dropdown.Toggle id="dropdown-basic">
                  <img src={bell} alt="" />
                  <span>1</span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">
                    <p>Lorem ipsum dolor sit amet</p>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    <p>Lorem ipsum dolor sit amet</p>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>

          <Link to="/login" className="User">
            <img src={user} alt="user" />
            <div className="user-info">
              <h3>
                {t("user")}
              </h3>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
