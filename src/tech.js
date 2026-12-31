import {
  siCplusplus, siCss, siDocker, siExpress, siFlask, siFramer, siGit, siGithub, siGooglechrome, siHtml5, siJavascript, siLangchain, siMysql, siNextdotjs,
  siNodedotjs, siNumpy, siOllama, siPhp, siPython, siReact, siSqlite, siStreamlit, siTailwindcss, siTypescript, siVercel, siWebgl,
} from 'simple-icons';

/* FAISS has no official logo, so this draws what it does: find the nearest points. */
const faiss = 'M12 9.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6zM4.5 3a2 2 0 1 1-.9 3.8A2 2 0 0 1 4.5 3zM19.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM4.2 16.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM18.8 17a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5.7 6.9l4 3.3-.8 1-4-3.3zM18.1 6.3l.8 1-4 3.2-.8-1zM9.1 13.3l.8 1-4 3.3-.8-1zM14.9 13.3l3.5 3.7-.9.9-3.5-3.7z';

// [name, logo, colour on light, colour on dark, optional size]. Very dark or very pale brand colours get a readable version.
const ink = 'var(--ink)';
export const groups = [
  { name: 'Languages', items: [
    ['C++', siCplusplus, '#00599c', '#5fa8e0'], ['JavaScript', siJavascript, '#b59a00', '#f7df1e'], ['TypeScript', siTypescript, '#3178c6', '#5b9fe6'], ['Python', siPython, '#3776ab', '#69a9de'], ['PHP', siPhp, '#5f63a3', '#9a9ed6', 1.2],
  ] },
  { name: 'Frontend', items: [
    ['React', siReact, '#0a86a8', '#61dafb'], ['Next.js', siNextdotjs, ink, ink], ['HTML', siHtml5, '#d8431c', '#f0683f'], ['CSS', siCss, '#663399', '#a77be0'], ['Tailwind CSS', siTailwindcss, '#048aa3', '#22c5e0'],
  ] },
  { name: 'Backend', items: [
    ['Node.js', siNodedotjs, '#3f7d31', '#74bd5f'], ['Express.js', siExpress, ink, ink], ['Flask', siFlask, '#23889c', '#4cc3dc'], ['MySQL', siMysql, '#35688f', '#6ba6d2', 1.4],
  ] },
  { name: 'AI and search', items: [
    ['LangChain', siLangchain, '#1d74b8', '#7fc8ff'], ['FAISS', { path: faiss }, '#0467df', '#5aa2ff'], ['Ollama', siOllama, ink, ink],
  ] },
  { name: 'Tools', items: [
    ['Git', siGit, '#d8341f', '#f4604e'], ['GitHub', siGithub, ink, ink], ['Docker', siDocker, '#1d63ed', '#6d9bff'],
  ] },
];

/* Logos for the badges inside each project, matched by the start of the badge text. */
const logos = {
  React: siReact, 'Framer Motion': siFramer, PHP: siPhp, Docker: siDocker, Python: siPython, Flask: siFlask, NumPy: siNumpy, Chrome: siGooglechrome,
  JavaScript: siJavascript, 'Groq or Ollama': siOllama, Streamlit: siStreamlit, SQLite: siSqlite, 'Next.js': siNextdotjs, TypeScript: siTypescript, Tailwind: siTailwindcss, WebGL: siWebgl, Vercel: siVercel,
};
export const logoFor = (text) => logos[Object.keys(logos).find((k) => text.startsWith(k))];
