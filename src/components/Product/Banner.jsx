import React from "react";
import "../../styles/Banner.css";

const Banner = () => {
    return (
        <div className="headphone-offer">
            <div className="headphone-offer-text">
                <h2 className="headphone-offer-title">
                    Grab Upto 50% Off On
                    <br />
                    Selected Headphone
                </h2>
                <button className="headphone-offer-button">Buy Now</button>
            </div>
            <div className="headphone-offer-image">
                <img
                    src="../assets/banner.png"
                    alt="Person with Headphones"
                />
            </div>
        </div>
    );
};

export default Banner;