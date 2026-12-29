import React from "react";
import SearchBar from "./SearchBar";
import SupportCategories from "./SupportCategories";
import QuickLinks from "./QuickLinks";

function SupportPage() {
    return (
        <>

           <div className="container-fluid">
                <div className="row bg-light p-5">
                    <div className="d-flex justify-content-between align-items-center">
                        <h2>Support Portal</h2>
                        <button className="btn btn-primary">
                            My tickets
                        </button>
                    </div>

                    <div className="mt-4">
                        <SearchBar />
                    </div>

                </div>

                <div className="row mt-4">
                    <div className="col-md-8 p-5">
                        <SupportCategories />
                    </div>

                    <div className="col-md-3">
                        <QuickLinks />
                    </div>

                </div>
            </div>
        </>
    );
}

export default SupportPage;