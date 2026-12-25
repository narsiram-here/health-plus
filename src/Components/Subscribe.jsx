import React, { useState } from "react";

function Subscribe(){

  return (
    <div className="ft-info-p2">
      <p className="ft-input-title">Stay Update to our Newsletter</p>
      <input
        type="text"
        inputMode="email"
        className="ft-input"
        placeholder="Enter your email address"
        name="email"
        autoComplete="true"
      />
      <button
        className="text-appointment-btn"
        type="button"   
      >
        Subscribe
      </button>
    </div>
  );
}

export default Subscribe;
