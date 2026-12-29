
import React from "react";

function SupportCategories() {
    return (
        <div className="support-categories">

            <div className="category-item">
                <i className="fa-solid fa-circle-plus"></i>
                <span>Account Opening</span>
                <i className="fa-solid fa-chevron-down ms-auto"></i>
            </div>

            <div className="category-item">
                <i className="fa-solid fa-user"></i>
                <span>Your Zerodha Account</span>
                <i className="fa-solid fa-chevron-down ms-auto"></i>
            </div>

            <div className="category-item">
                <i className="fa-solid fa-chart-line"></i>
                <span>Kite</span>
                <i className="fa-solid fa-chevron-down ms-auto"></i>
            </div>

            <div className="category-item">
                <i className="fa-solid fa-indian-rupee-sign"></i>
                <span>Funds</span>
                <i className="fa-solid fa-chevron-down ms-auto"></i>
            </div>

            <div className="category-item">
                <i className="fa-solid fa-file-lines"></i>
                <span>Console</span>
                <i className="fa-solid fa-chevron-down ms-auto"></i>
            </div>

            <div className="category-item">
                <i className="fa-solid fa-coins"></i>
                <span>Coin</span>
                <i className="fa-solid fa-chevron-down ms-auto"></i>
            </div>

        </div>
    );
}

export default SupportCategories;
