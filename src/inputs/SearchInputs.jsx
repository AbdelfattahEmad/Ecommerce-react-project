import React from "react";
import "../assets/styles/_inputs.scss";
import search from "../../public/images/search.svg";
import { useTranslation } from "react-i18next";

const Search = () => {
  const { t } = useTranslation();

  return (
    <form className="search">
      <input
        type="text"
        // value={query}
        // onChange={handleInputChange}
        placeholder={t("search")}
        className="search-txt"
      />

      <a className="search-btn" href="#">
        <img src={search} alt="" />
      </a>
    </form>
  );
};

export default Search;
