import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ParticleEngine } from "../lib/particle-engine";
import { credentials, engineeringThemes, experienceEntries, journeySteps, profileContent, qualityCapabilities } from "../lib/profile-content";
import { flagshipProjects } from "../lib/flagship-projects";
import { moreProjectGroups } from "../lib/additional-projects";

test.use({ screenshot: "off", video: "off", trace: "off" });
const viewports = [[320,568],[360,640],[375,812],[390,844],[414,896],[430,932],[768,1024],[820,1180],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1440],[844,390],[1440,600]];
async function load(page: Page) {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
}

test("content modules keep the verified project order, themes, journey and compact index", () => {
  expect(flagshipProjects.map(project => project.slug)).toEqual(["sportlynk", "fitpilot", "sukoon", "eduverse"]);
  expect(engineeringThemes.map(theme => theme.id)).toEqual(["mobile", "backend", "offline", "quality", "ai"]);
  expect(journeySteps).toHaveLength(4);
  expect(qualityCapabilities).toHaveLength(7);
  expect(experienceEntries.map(entry => entry.id)).toEqual(["matric", "intermediate", "education", "codealpha"]);
  expect(profileContent.resume).toBeUndefined();
  expect(profileContent.linkedin).toBeUndefined();
  const repositories = moreProjectGroups.flatMap(group => group.projects.map(project => project.repository));
  expect(new Set(repositories).size).toBe(repositories.length);
  expect(JSON.stringify(moreProjectGroups)).not.toMatch(/FitnessTracker/i);
  expect(moreProjectGroups.flatMap(group => group.projects).every(project => project.name && project.summary && project.category && project.repository)).toBe(true);
});

for (const [width,height] of viewports) test(`homepage sections and Contact fit ${width} × ${height}, including doubled text`, async ({ page }) => {
  await page.setViewportSize({width,height}); await page.emulateMedia({reducedMotion:"reduce"}); await load(page);
  for (const enlarged of [false,true]) {
    if (enlarged) { await page.evaluate(() => { document.documentElement.style.fontSize="200%"; }); await page.waitForTimeout(100); }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    for(const selector of ['#about','#education','#certificates','[data-professional-project]','[data-journey-panel]','[data-engineering-topic]','[data-quality-capability]','[data-more-project]']) {
      for(const element of await page.locator(selector).all()) { const box=(await element.boundingBox())!; expect(box.x).toBeGreaterThanOrEqual(-1); expect(box.x+box.width).toBeLessThanOrEqual(width+1); }
    }
    await page.evaluate(() => { document.getElementById('contact')!.scrollIntoView({block:'start'}); }); await page.waitForTimeout(100);
    const heading=(await page.locator('#contact-heading').boundingBox())!, header=(await page.locator('.site-header').boundingBox())!;
    expect(heading.y).toBeGreaterThanOrEqual(header.height); expect(heading.x+heading.width).toBeLessThanOrEqual(width+1);
    if (!enlarged || height>=768) expect(heading.y+heading.height).toBeLessThanOrEqual(height+1);
    await expect(page.locator('#contact').getByRole('link',{name:'Write to Anees'})).toHaveAttribute('href','mailto:muhammadanees0511@gmail.com');
  }
});

for (const mode of ['main','worker'] as const) test(`portrait ${mode}: wide central response, held field, exact return and replay`,async({page})=>{
  const errors:string[]=[]; page.on('pageerror',error=>errors.push(error.message));
  await page.setViewportSize({width:1440,height:900});
  if(mode==='main') await page.addInitScript(()=>{Object.defineProperty(window,'Worker',{value:undefined});});
  await load(page); const portrait=page.locator('.image-atomizer');
  await expect(portrait).toHaveAttribute('data-particle-formation-complete','true');
  const box=(await portrait.locator('img').boundingBox())!;
  await page.mouse.move(box.x+box.width*.5,box.y+box.height*.48,{steps:20});
  await expect.poll(async()=>JSON.parse((await portrait.getAttribute('data-particle-metrics'))!).maxDisplacement).toBeGreaterThan(box.width*.09);
  await expect(portrait).toHaveAttribute('data-particle-phase','holding',{timeout:10000});
  const metrics=JSON.parse((await portrait.getAttribute('data-particle-metrics'))!);
  expect(metrics.mode).toBe(mode); expect(metrics.interactionRadius/metrics.portraitWidth).toBeCloseTo(.44); expect(metrics.particles).toBeLessThanOrEqual(32000); expect(metrics.bufferBytes).toBeLessThanOrEqual(8*1024*1024);
  expect(metrics.affectedParticles).toBeGreaterThan(metrics.particles*.35); expect((metrics.updateMs+metrics.drawMs)/metrics.frames).toBeLessThanOrEqual(12);
  await page.waitForTimeout(250); expect(await portrait.getAttribute('data-particle-metrics')).toBe(JSON.stringify(metrics));
  await page.mouse.move(20,120); await expect(portrait).toHaveAttribute('data-particle-reassembled','true');
  expect(JSON.parse((await portrait.getAttribute('data-particle-metrics'))!).maxDisplacement).toBe(0);
  await portrait.getByRole('button',{name:'Reassemble portrait'}).focus(); await page.keyboard.press('Enter'); await expect(portrait).toHaveAttribute('data-particle-formation-count','2'); await expect(portrait).toHaveAttribute('data-particle-reassembled','true');
  await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5); await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForTimeout(100);
  await expect(portrait.locator('img')).toHaveCSS('opacity','1'); await expect(page.locator('.particle-canvas')).toHaveCount(0);
  await page.emulateMedia({reducedMotion:'no-preference'}); await expect(portrait).toHaveAttribute('data-particle-first-frame','true');
  await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5); await expect(portrait).toHaveAttribute('data-particle-phase','holding');
  await page.emulateMedia({reducedMotion:'reduce'}); await expect(page.locator('.particle-canvas')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('professional profile uses approved roles, education, engineering themes and a compact credentials empty state',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'}); await load(page);
  await expect(page.locator('#about')).toContainText(profileContent.practice);
  await expect(page.locator('#education')).toContainText('BS Software Engineering'); await expect(page.locator('#education')).toContainText('COMSATS University Islamabad');
  await expect(page.locator('#education')).toContainText('2023–2027'); await expect(page.locator('#education')).toContainText('In progress');
  await expect(page.locator('#education')).not.toContainText(/CGPA|graduated|award/i);
  for (const entry of experienceEntries) await expect(page.locator(`[data-experience="${entry.id}"]`)).toContainText(entry.title);
  await expect(page.locator('[data-experience="codealpha"]')).toContainText('CodeAlpha');
  for (const project of flagshipProjects) await expect(page.locator(`[data-professional-project="${project.slug}"]`)).toContainText(project.ownership);
  await expect(page.locator('[data-professional-project="sportlynk"]')).toContainText('team of two');
  for (const theme of engineeringThemes) await expect(page.locator(`[data-engineering-topic="${theme.id}"]`)).toContainText(theme.name);
  for (const capability of qualityCapabilities) await expect(page.locator(`[data-quality-capability="${capability.id}"]`)).toContainText(capability.title);
  expect(credentials).toEqual([]); await expect(page.locator('#certificates')).toContainText('Credentials are being added. Professional certifications — coming soon.');
  expect(await page.locator('#certificates').evaluate(element=>element.getBoundingClientRect().height)).toBeLessThan(200);
  await expect(page.locator('#certificates img, #certificates li, a[download], a[href$=".pdf"], a[href*="linkedin.com"]')).toHaveCount(0);
  await expect(page.locator('#about a')).toHaveCount(0);
  await expect(page.locator('#evidence a[href*="github.com/Anees040/"]')).toHaveCount(0);
  await expect(page.locator('#contact a[href="https://github.com/Anees040"]')).toHaveCount(1);
});

test('professional sections retain accessible names, structure and contrast',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'}); await load(page);
  const result=await new AxeBuilder({page}).include('#about').include('#engineering').include('#quality').include('#evidence').analyze();
  expect(result.violations).toEqual([]);
});

test('section anchors preserve keyboard focus and Contact actions',async({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']); await page.emulateMedia({reducedMotion:'reduce'}); await load(page);
  const engineering=page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Engineering',exact:true});
  await engineering.focus(); await engineering.press('Enter'); await expect(page.locator('#engineering')).toBeFocused();
  await page.goto('/#certificates'); await expect(page.locator('#certificates')).toBeVisible();
  await page.locator('#contact').scrollIntoViewIfNeeded(); const copy=page.getByRole('button',{name:'Copy email',exact:true}); await copy.focus(); await copy.press('Enter');
  await expect(page.locator('#email-copy-status')).toContainText(/copied/i); expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('muhammadanees0511@gmail.com');
});

test('without JavaScript the profile, engineering, project evidence, certificates and original portrait remain available',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}); const page=await context.newPage();
  await page.goto('http://127.0.0.1:3100/#certificates',{waitUntil:'networkidle'});
  await expect(page.locator('#certificates')).toContainText('Credentials are being added. Professional certifications — coming soon.');
  await expect(page.locator('#engineering')).toContainText('Mobile application architecture');
  await expect(page.locator('#work')).toContainText('Firebase Auth');
  await expect(page.locator('#education')).toContainText('COMSATS University Islamabad');
  await expect(page.locator('[data-professional-project]')).toHaveCount(4); await expect(page.locator('.character-portrait')).toHaveAttribute('alt','Photograph of Muhammad Anees.');
  await expect(page.locator('.particle-canvas')).toHaveCount(0); await context.close();
});

test('a sample exactly at the pointer repels, stays bounded, and reassembles byte for byte at 30 and 60 Hz',()=>{
  const pixels=new Uint8ClampedArray(64*64*4); pixels.set([168,93,63,255],(32*64+32)*4);
  const results=[];
  for(const hz of [30,60]) {
    let rendered:Uint8ClampedArray|undefined;
    const context={createImageData:(width:number,height:number)=>({width,height,data:new Uint8ClampedArray(width*height*4)}),putImageData:(image:ImageData)=>{rendered=image.data.slice();}} as unknown as CanvasRenderingContext2D;
    const engine=new ParticleEngine(context,{width:64,height:64,pixels,gap:1,portraitWidth:64});
    engine.pointer(32,32); for(let step=0;step<hz;step++) engine.step(1000/hz);
    expect(engine.metrics.maxDisplacement).toBeGreaterThan(3); expect(engine.metrics.maxDisplacement).toBeLessThanOrEqual(64*.24+.01); results.push(engine.metrics.maxDisplacement);
    engine.pointer(-1000,-1000); for(let step=0;step<hz*2;step++) { if(engine.step(1000/hz)) break; }
    expect(engine.metrics.reassembled).toBe(true); expect(rendered).toEqual(pixels);
  }
  expect(Math.abs(results[0]-results[1])).toBeLessThan(.5);
});
