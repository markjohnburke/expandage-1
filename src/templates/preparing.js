import React from "react"
import Helmet from "react-helmet"

// Temporary holding page shown for every route (see gatsby-node.js).
const Preparing = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      fontSize: "2rem",
    }}
  >
    <Helmet title="Preparing" />
    Preparing
  </div>
)

export default Preparing
