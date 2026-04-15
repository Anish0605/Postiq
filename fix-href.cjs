const fs = require('fs');

function fixAnchor(content) {
  // Fix React elements that have an anchor inside a Link
  // <Link href="/something"><a className="...">Text</a></Link> -> <Link href="/something" className="...">Text</Link>
  
  let result = content;
  
  // Find all instances of Link wrapping an anchor
  const regex = /<Link\s+href=({[^}]+}|"[^"]+")>[\s\n]*<a([^>]*)>([\s\S]*?)<\/a>[\s\n]*<\/Link>/g;
  
  result = result.replace(regex, (match, href, aAttrs, innerContent) => {
    // Extract className from anchor attributes
    let classNameStr = '';
    const classMatch = aAttrs.match(/className=({[^}]+}|"[^"]+")/);
    if (classMatch) {
      classNameStr = classMatch[0];
    }
    
    // We remove the anchor and just put className and inner content directly on Link
    return `<Link href=${href} ${classNameStr}>${innerContent}</Link>`;
  });
  
  return result;
}

const files = [
  'client/src/components/layout/SidebarLayout.tsx',
  'client/src/pages/Dashboard.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const fixed = fixAnchor(content);
  if (content !== fixed) {
    fs.writeFileSync(file, fixed);
    console.log(`Fixed ${file}`);
  }
}
