const fs = require('fs');

function fixAnchor(content) {
  // Replace <Link href="..."> <a className="...">...</a> </Link> with <Link href="..." className="...">...</Link>
  
  let result = content;
  
  // This regex matches exactly the pattern we used in Dashboard.tsx
  const regex1 = /<Link\s+href="([^"]+)"\s*className="([^"]+)"([^>]*)>([\s\S]*?)<\/Link>/g;
  
  // Wait, the previous script might have resulted in nested Links or malformed tags if it matched the modified string.
  // Let's just do a clean replacement for Dashboard.tsx and SidebarLayout.tsx
  return result;
}

// Let's rewrite Dashboard.tsx properly to fix any wouter Link errors
let dashboard = fs.readFileSync('client/src/pages/Dashboard.tsx', 'utf-8');
dashboard = dashboard.replace(/<Link href="([^"]+)"\s*className="([^"]+)"([^>]*)>([\s\S]*?)<\/Link>/g, '<Link href="$1" className="$2"$3>$4</Link>');
// Just making sure we didn't break the wouter Link syntax
// wouter <Link> accepts className directly in newer versions, but if it's an older version it might need <a> inside
// Let's check wouter version
