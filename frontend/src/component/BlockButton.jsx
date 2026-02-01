import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BlockButton = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // push current page to history
    window.history.pushState(null, "", window.location.href);

    const handleBackButton = () => {
      const confirmLogout = window.confirm(
        "Are you sure you want to logout?"
      );

      if (confirmLogout) {
        // clear auth data
        localStorage.removeItem("token");

        // redirect to login
        navigate("/ ");
      } else {
        // stay on same page
        window.history.pushState(null, "", window.location.href);
      }
    };

    window.addEventListener("popstate", handleBackButton);

    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };
  }, [navigate]);

};

export default BlockButton;
