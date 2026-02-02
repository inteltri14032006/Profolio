import React from 'react';
export function Footer() {
  return (
    <footer className="py-8 border-t border-slate-900 bg-slate-950 text-center">
      <div className="container mx-auto px-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Nguyen Van A. Built with React &
          Tailwind.
        </p>
      </div>
    </footer>);

}