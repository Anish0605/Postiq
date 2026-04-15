const fs = require('fs');

let sidebar = fs.readFileSync('client/src/components/layout/SidebarLayout.tsx', 'utf-8');

// Replace desktop expanded logo
sidebar = sidebar.replace(
  /<div className="w-9 h-9 rounded-xl bg-brand-gradient text-white flex items-center justify-center text-sm shadow-md shadow-brand-violet\/20 group-hover:shadow-brand-violet\/40 group-hover:scale-105 transition-all duration-300">\s*P\s*<\/div>/g,
  '<img src="/logo.png" alt="Postiq Logo" className="w-9 h-9 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300" />'
);

// Replace desktop collapsed logo
sidebar = sidebar.replace(
  /<a className="w-9 h-9 rounded-xl bg-brand-gradient text-white flex items-center justify-center text-sm mx-auto font-bold shadow-md shadow-brand-violet\/20 hover:shadow-brand-violet\/40 hover:scale-105 transition-all duration-300">\s*P\s*<\/a>/g,
  '<a className="w-9 h-9 mx-auto flex items-center justify-center hover:scale-105 transition-transform duration-300">\n               <img src="/logo.png" alt="Postiq" className="w-9 h-9 object-contain drop-shadow-sm" />\n             </a>'
);

// Replace mobile logo
sidebar = sidebar.replace(
  /<div className="w-8 h-8 rounded-lg bg-brand-gradient text-white flex items-center justify-center text-xs shadow-md">\s*P\s*<\/div>/g,
  '<img src="/logo.png" alt="Postiq Logo" className="w-8 h-8 object-contain drop-shadow-sm" />'
);

fs.writeFileSync('client/src/components/layout/SidebarLayout.tsx', sidebar);
