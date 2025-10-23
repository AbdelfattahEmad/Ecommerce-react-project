import React from "react";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t } = useTranslation();

  return (
    <section className="Header_section">
      <div className="content">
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
