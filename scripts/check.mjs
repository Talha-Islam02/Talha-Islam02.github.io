import {readFile, readdir, stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects} from '../dist/assets/projects.js';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist=path.join(root,'dist');
const pages=[];
async function scan(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const f=path.join(dir,entry.name);if(entry.isDirectory())await scan(f);else if(entry.name.endsWith('.html'))pages.push(f);}}
await scan(dist);
const issues=[];
for(const file of pages){
 const html=await readFile(file,'utf8'); const route=path.relative(dist,file);
 if((html.match(/<h1\b/g)||[]).length!==1)issues.push(`${route}: requires one h1`);
 if(!html.includes('name="description"'))issues.push(`${route}: missing description`);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 if(ids.length!==new Set(ids).size)issues.push(`${route}: duplicate IDs`);
 for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const raw=match[1];if(/^(?:https?:|mailto:|tel:|data:)/.test(raw))continue;
  const [pathname,hash]=raw.split('#');
  let target=pathname?path.join(dist,pathname):file;
  if(pathname.endsWith('/'))target=path.join(target,'index.html');
  try{if((await stat(target)).isDirectory())target=path.join(target,'index.html');await stat(target);}catch{issues.push(`${route}: missing ${raw}`);continue;}
  if(hash&&target.endsWith('.html')){const destination=await readFile(target,'utf8');if(!destination.includes(`id="${hash}"`))issues.push(`${route}: missing anchor ${raw}`);}
 }
}
const home=await readFile(path.join(dist,'index.html'),'utf8');
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
for(const project of projects){
 if(!home.includes(`id="${project.slug}"`))issues.push(`Homepage missing ${project.name} anchor`);
 for(const content of [project.context,project.role,project.result,project.considerations,project.note,...project.flow,...project.contributions.flat()]){
  if(!home.includes(escape(content)))issues.push(`Homepage lost content from ${project.name}: ${content.slice(0,45)}`);
 }
}
if(home.includes('href="/projects/'))issues.push('Homepage still links to obsolete project pages');
const contentPages=pages.filter(p=>path.basename(p)!=='404.html').map(p=>path.relative(dist,p)).sort();
if(JSON.stringify(contentPages)!==JSON.stringify(['index.html',path.join('resume','index.html')]))issues.push(`Expected homepage and resume only, got ${contentPages.join(', ')}`);
const resume=await readFile(path.join(dist,'resume','index.html'),'utf8');
for(const heading of ['Professional summary','Experience','Technical skills','Selected projects','Education'])if(!resume.includes(heading))issues.push(`Resume missing ${heading}`);
for(const project of projects)if(!resume.includes(escape(project.name)))issues.push(`Resume missing ${project.name}`);
const sitemap=await readFile(path.join(dist,'sitemap.xml'),'utf8');
if((sitemap.match(/<url>/g)||[]).length!==2||sitemap.includes('/projects/'))issues.push('Sitemap must list exactly 2 main pages');
const pdf=await readFile(path.join(dist,'assets','Talha-Islam-Resume.pdf'));
if(pdf.subarray(0,5).toString()!=='%PDF-')issues.push('Resume is not a PDF');
if(issues.length){console.error(issues.join('\n'));process.exitCode=1;}else console.log(`Passed: 2 main pages + 404, all internal links and anchors, unique IDs, metadata, full content preserved for ${projects.length} projects, resume sections, 2-page sitemap, and original PDF.`);
