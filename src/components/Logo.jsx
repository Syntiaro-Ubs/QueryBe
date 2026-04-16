import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = "" }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <span className="text-2xl font-logo font-bold tracking-tight text-brand-yellow drop-shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:scale-105 transition-transform duration-300">
        QueryBe
      </span>
    </Link>
  );
}
