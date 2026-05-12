const fs = require('fs');
const path = require('path');

const routes = [
  'why-us',
  'marketplace',
  'for-producers',
  'for-suppliers',
  'blog',
  'login',
  'register',
  'procurement-trading',
  'how-it-works',
  'sustainability',
  'network',
  'financing',
  'logistics',
  'quote',
  'directory',
  'contact',
  'agronomist-partners',
  'terms',
  'privacy',
  'cookies'
];

function getTemplate(name) {
  const className = name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
  const title = name.replace(/-/g, ' ');
  
  return `"use client";\n\nimport { motion } from "framer-motion";\n\nexport default function ${className}Page() {\n  return (\n    <div className="container mx-auto px-4 md:px-6 py-24">\n      <motion.div \n        initial={{ opacity: 0, y: 20 }}\n        animate={{ opacity: 1, y: 0 }}\n        className="max-w-4xl mx-auto"\n      >\n        <div className="inline-flex items-center gap-2 bg-secondary/50 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-8">\n          FertiB2B Platform\n        </div>\n        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-8 capitalize">\n          ${title}\n        </h1>\n        <div className="aspect-video bg-muted rounded-[2rem] flex items-center justify-center border border-border mb-12">\n          <p className="text-muted-foreground font-medium">Detailed ${title} content coming soon...</p>\n        </div>\n        <div className="prose prose-lg max-w-none text-muted-foreground">\n          <p>\n            Welcome to the ${title} section of FertiB2B. We are currently building a premium experience for our B2B partners. \n            This page will soon feature comprehensive information, interactive tools, and specialized resources tailored for the fertilizer industry.\n          </p>\n          <p>\n            FertiB2B is committed to providing the most transparent and efficient marketplace for global fertilizer trade. \n            Check back soon for updates or contact our support team for immediate assistance.\n          </p>\n        </div>\n      </motion.div>\n    </div>\n  );\n}\n`;
}

const srcApp = path.join(process.cwd(), 'src', 'app');

routes.forEach(route => {
  const dir = path.join(srcApp, route);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const filePath = path.join(dir, 'page.tsx');
  fs.writeFileSync(filePath, getTemplate(route));
  console.log('Created: ' + filePath);
});
