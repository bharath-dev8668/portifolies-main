const fs = require('fs');
const path = require('path');

const themes = [
  'glassmorphism-portfolio',
  'cupertino-modular-portfolio',
  'spotlight-canvas-portfolio',
  'orbital-nexus-portfolio',
  'sentient-3d-portfolio',
  'digital-command-center',
  'kinetic-typography-portfolio'
];

const workspacePath = 'd:/RESUME TO PORTIFOLIO/awesome-design-md-main';

themes.forEach(theme => {
  console.log(`\nRefactoring ${theme}...`);
  const themePath = path.join(workspacePath, theme);
  const srcPath = path.join(themePath, 'src');

  // 1. Delete data.js / data.ts
  ['data.js', 'data.ts'].forEach(file => {
    const dataPath = path.join(srcPath, file);
    if (fs.existsSync(dataPath)) {
      fs.unlinkSync(dataPath);
      console.log(`Deleted ${file}`);
    }
  });

  // 2. Refactor main.jsx / main.tsx
  ['main.jsx', 'main.tsx'].forEach(file => {
    const mainPath = path.join(srcPath, file);
    if (fs.existsSync(mainPath)) {
      let content = fs.readFileSync(mainPath, 'utf8');
      
      // Inject test resume import
      if (!content.includes('../../shared-resume.json')) {
        content = content.replace(/(import App from '.\/App[^']*';?)/, `$1\nimport testData from '../../shared-resume.json';`);
      }
      
      // Change <App /> to <App resumeData={testData} />
      content = content.replace(/<App \/>/g, '<App resumeData={testData} />');
      
      fs.writeFileSync(mainPath, content, 'utf8');
      console.log(`Refactored ${file}`);
    }
  });

  // 3. Refactor App.jsx / App.tsx
  ['App.jsx', 'App.tsx'].forEach(file => {
    const appPath = path.join(srcPath, file);
    if (fs.existsSync(appPath)) {
      let content = fs.readFileSync(appPath, 'utf8');

      // Remove local data imports
      content = content.replace(/import\s+{\s*resumeData\s*}\s+from\s+['"].\/data['"];?\n?/g, '');
      
      // For sentient-3d and digital-command, remove hardcoded resumeData
      // Match `const resumeData = { ... };` and remove it. We'll use a regex that looks for `const resumeData = {` and removes everything until `// Motion Variants` or `export default` or `function App`
      if (theme === 'digital-command-center') {
         content = content.replace(/\/\/ Standardized JSON Resume Data schema[\s\S]*?const resumeData = {[\s\S]*?};\n/g, '');
      } else if (theme === 'sentient-3d-portfolio') {
         content = content.replace(/\/\/ Standardized resumeData structure[\s\S]*?const resumeData = {[\s\S]*?};\n/g, '');
      }

      // Change function App() to function App({ resumeData })
      // Some use `function App()` some use `const App = () =>`
      if (content.includes('function App() {')) {
        content = content.replace('function App() {', 'function App({ resumeData }) {');
      } else if (content.includes('const App = () => {')) {
        content = content.replace('const App = () => {', 'const App = ({ resumeData }) => {');
      }

      // Inject normalization block right after function definition
      const normalizationCode = `
  if (!resumeData) return null;

  // Unified Schema Normalization
  const d = {
    ...resumeData,
    personal: resumeData.basics, // Legacy support for Sentient 3D
    experience: [...(resumeData.work || []), ...(resumeData.volunteer || [])], // Legacy
    achievements: [...(resumeData.awards || []), ...(resumeData.certificates || [])], // Legacy
    work: [...(resumeData.work || []), ...(resumeData.volunteer || [])],
    projects: [...(resumeData.projects || []), ...(resumeData.publications || [])],
    awards: [...(resumeData.awards || []), ...(resumeData.certificates || [])],
    skills: [...(resumeData.skills || []), ...(resumeData.languages || [])],
  };
`;
      content = content.replace(/function App\(\{\s*resumeData\s*\}\) \{|const App = \(\{\s*resumeData\s*\}\) => \{/, (match) => `${match}\n${normalizationCode}`);

      // Replace `resumeData` with `d` throughout the component body
      // We must be careful not to replace the prop itself.
      // Easiest is to just do a global replace of `resumeData` with `d` EXCEPT in the function signature and the normalization block.
      // Actually, since I define `const d = { ... }`, I can just replace `resumeData` with `d` in the JSX and variables.
      
      // Let's do a targeted replace for common patterns
      content = content.replace(/resumeData\?/g, 'd?');
      content = content.replace(/resumeData\./g, 'd.');
      // Also fix `{resumeData}` to `{d}` in props
      content = content.replace(/data=\{resumeData\}/g, 'data={d}');
      content = content.replace(/resumeData &&/g, 'd &&');

      // For sentient-3d-portfolio, they had `resumeData.personal` which is now `d.personal`.
      // Also need to ensure `d` is passed to `<Navigation data={d} />` etc.
      
      fs.writeFileSync(appPath, content, 'utf8');
      console.log(`Refactored ${file}`);
    }
  });
});

console.log('Refactor complete.');
