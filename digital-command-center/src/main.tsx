import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import testData from '../../shared-resume.json';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App resumeData={testData} />
  </StrictMode>,
)
