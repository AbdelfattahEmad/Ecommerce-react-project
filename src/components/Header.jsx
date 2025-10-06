import React from "react";
import Search from "../inputs/SearchInputs";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t } = useTranslation();

  return (
    <section className="Header_section">
      <div className="content">
        <Search />
        <div className="title">
          <h1>
            {t("Headone")}
          </h1>
          <p>
            {t("Headtwo")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Header;
