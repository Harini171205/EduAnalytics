import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) results = results.concat(walk(file));
        else if (file.endsWith('.tsx')) results.push(file);
    });
    return results;
}

const routes = walk('src/routes/_authenticated');
routes.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // Remove TanStack imports completely
    content = content.replace(/import\s*\{\s*[^}]*createFileRoute[^}]*\}\s*from\s*["']@tanstack\/react-router["'];?\n?/g, '');
    content = content.replace(/import\s*\{\s*Link\s*\}\s*from\s*["']@tanstack\/react-router["'];?\n?/g, 'import { Link } from "react-router-dom";\n');
    content = content.replace(/import\s*\{\s*createFileRoute,\s*Outlet,\s*Navigate\s*\}\s*from\s*["']@tanstack\/react-router["'];?\n?/g, 'import { Outlet, Navigate } from "react-router-dom";\n');
    content = content.replace(/import\s*\{\s*createFileRoute\s*\}\s*from\s*["']@tanstack\/react-router["'];?\n?/g, '');

    // Convert Route definition to default export
    content = content.replace(/export\s+const\s+Route\s*=\s*createFileRoute[^{]+\{\s*component:\s*([A-Za-z0-9_]+)(?:,\s*)?[^}]*\}(?:\s*as\s+any\s*)?\);?/s, 'export default $1;');
    content = content.replace(/export\s+const\s+Route\s*=\s*createFileRoute\([^\)]*\)\(\{\s*component:\s*([A-Za-z0-9_]+)[^}]*\}\);?/g, 'export default $1;');

    const dest = file.replace('src\\routes\\_authenticated\\', 'src/pages/').replace('src/routes/_authenticated/', 'src/pages/');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
});
console.log('Migrated', routes.length, 'pages!');
