const fs = require('fs');

// Fix SidebarLayout.tsx
let sidebar = fs.readFileSync('client/src/components/layout/SidebarLayout.tsx', 'utf-8');
sidebar = sidebar.replace(/<Link([^>]+)>\s*<a\s+className="([^"]+)"([^>]*)>([\s\S]*?)<\/a>\s*<\/Link>/g, '<Link$1 className="$2"$3>$4</Link>');
sidebar = sidebar.replace(/<Link([^>]+)>\s*<a\s+className=\{([^}]+)\}([^>]*)>([\s\S]*?)<\/a>\s*<\/Link>/g, '<Link$1 className={$2}$3>$4</Link>');
fs.writeFileSync('client/src/components/layout/SidebarLayout.tsx', sidebar);

// Fix Dashboard.tsx
let dashboard = fs.readFileSync('client/src/pages/Dashboard.tsx', 'utf-8');
dashboard = dashboard.replace(/<Link([^>]+)>\s*<a\s+className="([^"]+)"([^>]*)>([\s\S]*?)<\/a>\s*<\/Link>/g, '<Link$1 className="$2"$3>$4</Link>');
dashboard = dashboard.replace(/<Link([^>]+)>\s*<a\s+className=\{([^}]+)\}([^>]*)>([\s\S]*?)<\/a>\s*<\/Link>/g, '<Link$1 className={$2}$3>$4</Link>');
fs.writeFileSync('client/src/pages/Dashboard.tsx', dashboard);

// Fix Home.tsx import
let home = fs.readFileSync('client/src/pages/Home.tsx', 'utf-8');
home = home.replace(/\/\/ Adding an import that wasn't used earlier to prevent missing icons\nimport \{ RefreshCw \} from "lucide-react";\n?/g, '');
home = home.replace('import { Copy, Sparkles, Check, ArrowRight, Linkedin, Crown, Target, Briefcase, UserCircle, GraduationCap, X, ExternalLink, Zap }', 'import { Copy, Sparkles, Check, ArrowRight, Linkedin, Crown, Target, Briefcase, UserCircle, GraduationCap, X, ExternalLink, Zap, RefreshCw }');
fs.writeFileSync('client/src/pages/Home.tsx', home);
