const fs = require('fs');

let dashboard = fs.readFileSync('client/src/pages/Dashboard.tsx', 'utf-8');
dashboard = dashboard.replace(/<Link\s+href="([^"]+)">\s*<a\s+className="([^"]+)"([^>]*)>/g, '<Link href="$1"><div className="$2"$3>');
dashboard = dashboard.replace(/<\/a>\s*<\/Link>/g, '</div></Link>');
fs.writeFileSync('client/src/pages/Dashboard.tsx', dashboard);

let sidebar = fs.readFileSync('client/src/components/layout/SidebarLayout.tsx', 'utf-8');
sidebar = sidebar.replace(/<Link\s+key=\{([^}]+)\}\s+href=\{([^}]+)\}>\s*<a\s+className=\{([^}]+)\}([^>]*)>/g, '<Link key={$1} href={$2}><div className={$3}$4>');
sidebar = sidebar.replace(/<Link\s+href="([^"]+)">\s*<a\s+className="([^"]+)"([^>]*)>/g, '<Link href="$1"><div className="$2"$3>');
sidebar = sidebar.replace(/<\/a>\s*<\/Link>/g, '</div></Link>');
fs.writeFileSync('client/src/components/layout/SidebarLayout.tsx', sidebar);

