import React from "react"

export default function BackgroundFX() {
  return (
    <div className="bg-ambient" aria-hidden>
      {/* big soft blobs */}
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      {/* gentle gradient wash */}
      <div className="wash" />
      {/* grain for texture */}
      <div className="grain" />
    </div>
  );
}
