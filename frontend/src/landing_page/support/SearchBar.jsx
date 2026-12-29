import React from "react";

function SearchBar() {
    return (
        <div className="input-group">
            <span className="input-group-text bg-white border p-3">
                <i className="fa-solid fa-magnifying-glass"></i>
            </span>

            <input 
                type="text"
                className="form-control border-start-0"
                placeholder="Eg: How do I open my account, How do I activate F&O..."
            />
        </div>
    );
}

export default SearchBar;