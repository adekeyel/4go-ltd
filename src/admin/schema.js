import { glyphNames } from '../components/Glyphs.jsx'

const f = (name, label, type = 'text', extra = {}) => ({ name, label, type, ...extra })
const PARAS = 'Separate paragraphs with a blank line.'

// Single content blocks, keyed exactly as in src/content/defaults.js
export const sectionsSchema = {
  hero: { label: 'Hero', fields: [f('headline', 'Headline'), f('text', 'Supporting text', 'textarea'), f('primary_cta', 'Main button text'), f('secondary_cta', 'Second button text')] },
  intro: { label: 'Introduction', fields: [f('heading', 'Heading'), f('text', 'Text', 'textarea'), f('button', 'Button text')] },
  build: { label: 'What We Build: heading', fields: [f('heading', 'Heading'), f('text', 'Text', 'textarea')] },
  philosophy: { label: 'Philosophy: heading', fields: [f('heading', 'Heading')] },
  approach: { label: 'Approach: heading', fields: [f('heading', 'Heading')] },
  tech: { label: 'Technology capabilities: heading', fields: [f('heading', 'Heading'), f('text', 'Text', 'textarea')] },
  future: { label: 'Future section', fields: [f('heading', 'Heading'), f('text', 'Text', 'textarea')] },
  values: { label: 'Values: heading', fields: [f('heading', 'Heading')] },
  portfolio: { label: 'Built by 4GO: heading', fields: [f('heading', 'Heading'), f('text', 'Text', 'textarea'), f('more', 'Closing line under the list')] },
  why: { label: 'Why build with 4GO: heading', fields: [f('heading', 'Heading')] },
  cta: { label: 'Closing call to action', fields: [f('heading', 'Heading'), f('text', 'Text', 'textarea'), f('button', 'Button text')] },

  about_hero: { label: 'Page header', fields: [f('title', 'Title'), f('intro', 'Introduction', 'textarea')] },
  about_what: { label: 'What we do', fields: [f('title', 'Heading'), f('body', 'Text', 'textarea', { rows: 8, hint: PARAS })] },
  about_why: { label: 'Why we exist', fields: [f('title', 'Heading'), f('body', 'Text', 'textarea', { rows: 8, hint: PARAS })] },
  about_vision: { label: 'Our vision', fields: [f('title', 'Heading'), f('body', 'Text', 'textarea', { rows: 6, hint: PARAS })] },
  about_direction: { label: 'Where we are heading', fields: [f('title', 'Heading'), f('body', 'Text', 'textarea', { rows: 6, hint: PARAS })] },

  whatwedo_hero: { label: 'Page header', fields: [f('title', 'Title'), f('intro', 'Introduction', 'textarea')] },
  whatwedo_work: { label: 'Working with us: heading', fields: [f('title', 'Heading'), f('intro', 'Opening line', 'textarea')] },

  technology_hero: { label: 'Page header', fields: [f('title', 'Title'), f('intro', 'Introduction', 'textarea')] },
  tech_reliable: { label: 'Built to be relied on', fields: [f('title', 'Heading'), f('body', 'Text', 'textarea', { rows: 8, hint: PARAS })] },

  company_hero: { label: 'Page header', fields: [f('title', 'Title'), f('intro', 'Introduction', 'textarea')] },

  careers_hero: { label: 'Page header', fields: [f('title', 'Title'), f('intro', 'Introduction', 'textarea')] },
  careers_empty: { label: 'Message when there are no open positions', fields: [f('text', 'Message', 'textarea', { rows: 3 })] },

  contact: { label: 'Page header and company details', fields: [f('heading', 'Page title'), f('text', 'Introduction', 'textarea'), f('email', 'Email address', 'email'), f('location', 'Location'), f('email_label', 'Heading above the email'), f('location_label', 'Heading above the location')] },
  footer: { label: 'Footer', fields: [f('description', 'Short company description', 'textarea'), f('explore_heading', 'Menu column heading'), f('contact_heading', 'Contact column heading'), f('copyright', 'Copyright line (the year is added for you)'), f('privacy_label', 'Privacy link text'), f('terms_label', 'Terms link text')] },

  privacy: { label: 'Privacy Policy', fields: [f('title', 'Title'), f('body', 'Text', 'textarea', { rows: 16, hint: PARAS + ' Start a line with ## to make a heading.' }), f('description', 'Search description', 'textarea', { rows: 2 })] },
  terms: { label: 'Terms of Use', fields: [f('title', 'Title'), f('body', 'Text', 'textarea', { rows: 16, hint: PARAS + ' Start a line with ## to make a heading.' }), f('description', 'Search description', 'textarea', { rows: 2 })] },
}

const seo = (label) => ({ label, fields: [f('title', 'Page title', 'text', { hint: 'Shown in the browser tab and search results.' }), f('description', 'Search description', 'textarea', { rows: 3, hint: 'About 150 characters works best.' })] })
Object.assign(sectionsSchema, {
  seo_home: seo('Home'),
  seo_about: seo('About'),
  seo_whatwedo: seo('What We Do'),
  seo_technology: seo('Technology'),
  seo_company: seo('Company'),
  seo_careers: seo('Careers'),
  seo_contact: seo('Contact'),
})

const fields = (...rows) => rows.map(([name, label, type, extra]) => f(name, label, type, extra))
const IMG = { hint: 'PNG or WebP with a transparent background works best.' }
Object.assign(sectionsSchema, {
  site: { label: 'Company name and logos', fields: fields(['name', 'Company name (browser tab and logo description)'], ['logo', 'Logo', 'image', IMG], ['logo_light', 'Logo for dark backgrounds (footer)', 'image', IMG]) },
  header: { label: 'Menu labels and top button', fields: fields(['nav_home', 'Home'], ['nav_about', 'About'], ['nav_what', 'What We Do'], ['nav_technology', 'Technology'], ['nav_company', 'Company'], ['nav_careers', 'Careers'], ['nav_contact', 'Contact'], ['button', 'Button text']) },
  hero_visual: { label: 'Hero diagram labels', note: 'Short words fit best inside the boxes. The logo in the middle is set under Header and footer.', fields: fields(['web', 'Top left'], ['backend', 'Middle left'], ['cloud', 'Bottom left'], ['mobile', 'Top right'], ['data', 'Middle right'], ['integrations', 'Bottom right']) },
  careers_page: { label: 'Headings, role buttons and apply text', fields: fields(['roles_heading', 'Open positions heading'], ['details_label', '"Role details" link'], ['responsibilities_title', 'Responsibilities heading'], ['requirements_title', 'Requirements heading'], ['closes_label', 'Words before the closing date'], ['role_button', 'Button on each role'], ['apply_heading', 'Application heading'], ['apply_text', 'Text when roles are open', 'textarea'], ['apply_text_empty', 'Text when no roles are open', 'textarea']) },
  careers_form: {
    label: 'Application form wording',
    fields: fields(['position', 'Position label'], ['general', 'General application option'], ['full_name', 'Full name label'], ['age', 'Age label'], ['email', 'Email label'], ['phone', 'Phone label'], ['address', 'Address label'], ['country', 'Country label'], ['state', 'State label'], ['state_placeholder', 'State list prompt'], ['qualification', 'Qualification label'], ['choose', 'List prompt'], ['course', 'Course label'], ['experience', 'Experience label'], ['experience_hint', 'Experience help text'], ['cv', 'CV label'], ['cv_hint', 'CV help text', 'text', { hint: 'The form only accepts PDF, DOC or DOCX up to 5 MB. Keep this text in line with that.' }], ['consent', 'Consent sentence', 'textarea'], ['privacy_prefix', 'Words before the privacy link'], ['privacy_link', 'Privacy link text'], ['submit', 'Submit button'], ['sending', 'Button while sending'], ['success_title', 'Success heading'], ['success_text', 'Success message', 'textarea'], ['again', 'Button after success'], ['error', 'Message if sending fails', 'textarea']),
  },
  contact_form: {
    label: 'Contact form wording',
    fields: fields(['name', 'Name label'], ['company', 'Company label'], ['optional', 'Marker for optional fields'], ['email', 'Email label'], ['phone', 'Phone label'], ['topic', 'Topic question'], ['choose', 'List prompt'], ['topics', 'Topic choices', 'textarea', { rows: 6, hint: 'One choice per line.' }], ['message', 'Message label'], ['submit', 'Send button'], ['sending', 'Button while sending'], ['success_title', 'Success heading'], ['success_text', 'Success message', 'textarea'], ['again', 'Button after success'], ['error', 'Message if sending fails', 'textarea']),
  },
  promo_labels: { label: 'Banner labels', fields: fields(['company', 'Label for "About our company"'], ['product', 'Label for "Our product"'], ['sponsor', 'Label for "Partner or sponsor"'], ['button', 'Button text when a banner has none']) },
  not_found: { label: 'Page not found message', fields: fields(['title', 'Heading'], ['text', 'Text', 'textarea']) },
})

// Lists of entries
export const collectionsSchema = {
  capabilities: {
    label: 'Capabilities', noun: 'capability',
    fields: [f('title', 'Title'), f('text', 'Description', 'textarea'), f('icon', 'Icon', 'select', { options: glyphNames })],
    title: (d) => d.title,
  },
  philosophy_lines: { label: 'Philosophy lines', noun: 'line', fields: [f('text', 'Line')], title: (d) => d.text },
  approach_steps: { label: 'Approach steps', noun: 'step', note: 'Numbered 01, 02, 03 automatically, in this order.', fields: [f('title', 'Title'), f('text', 'Description', 'textarea')], title: (d) => d.title },
  tech_areas: { label: 'Technology areas', noun: 'area', fields: [f('name', 'Name'), f('text', 'Description', 'textarea')], title: (d) => d.name },
  values: { label: 'Values', noun: 'value', fields: [f('name', 'Name'), f('text', 'Description', 'textarea')], title: (d) => d.name },
  portfolio: {
    label: 'Built by 4GO entries', noun: 'entry',
    fields: [f('name', 'Name'), f('area', 'Category'), f('text', 'Short description', 'textarea'), f('url', 'Link (optional)', 'url')],
    title: (d) => d.name,
  },
  positions: {
    label: 'Open positions', noun: 'position',
    note: 'Positions shown on the Careers page. Use Hide to close a position without deleting it: it disappears from the site and can no longer be applied for. Applications already received are kept.',
    fields: [
      f('title', 'Job title'),
      f('department', 'Department', 'text', { hint: 'For example: Engineering' }),
      f('location', 'Location', 'text', { hint: 'For example: Lagos, or Remote' }),
      f('type', 'Employment type', 'select', { options: ['Full-time', 'Part-time', 'Contract', 'Internship'], blank: 'Not specified' }),
      f('summary', 'Short description', 'textarea', { rows: 4 }),
      f('responsibilities', 'What you will do', 'textarea', { rows: 6, hint: 'One point per line.' }),
      f('requirements', 'What we are looking for', 'textarea', { rows: 6, hint: 'One point per line.' }),
      f('closes', 'Apply by (optional)', 'text', { hint: 'For example: 30 November 2026' }),
    ],
    title: (d) => d.title,
  },
  why_points: { label: 'Why 4GO points', noun: 'point', fields: [f('text', 'Point')], title: (d) => d.text },
  work_ways: { label: 'Ways to work with us', noun: 'item', fields: [f('title', 'Lead-in (bold)'), f('text', 'Description', 'textarea')], title: (d) => d.title },
}

const PROMO_PAGES = ['All pages', 'Home', 'About', 'What We Do', 'Technology', 'Company']
collectionsSchema.promotions = {
  label: 'Promotions', noun: 'promotion',
  note: 'Banners with an image. Use them to tell the company story or to promote products. Hide a promotion to take it off the site without deleting it. Promotions on "All pages" appear on Home, About, What We Do, Technology and Company.',
  fields: [
    f('title', 'Headline'),
    f('type', 'Type', 'select', { options: ['About our company', 'Our product', 'Partner or sponsor'], blank: 'About our company', hint: 'Partner or sponsor banners are labelled "Sponsored" on the site.' }),
    f('image', 'Image', 'image', { hint: 'JPG, PNG, WebP or GIF, up to 5 MB. A wide image around 1600 x 800 pixels works best.' }),
    f('alt', 'Image description', 'text', { hint: 'Describe the image for visitors who cannot see it.' }),
    f('text', 'Short text', 'textarea', { rows: 3 }),
    f('link', 'Link (optional)', 'url', { hint: 'Must start with https://' }),
    f('cta', 'Button text (optional)', 'text', { hint: 'For example: Learn more' }),
    f('page', 'Show on', 'select', { options: PROMO_PAGES, blank: 'All pages' }),
    f('layout', 'Layout', 'select', { options: ['Wide banner', 'Image left', 'Image right'], blank: 'Wide banner' }),
  ],
  title: (d) => d.title,
}

const S = (key) => ({ type: 'section', key })
const L = (key) => ({ type: 'list', key })

// Dashboard pages, in the sidebar order. Each page lists everything shown on it, top to bottom.
// A block can sit on several pages; the editor then says which other pages a change will affect.
const APPROACH = [S('approach'), L('approach_steps')]
const BUILD = [S('build'), L('capabilities')]
const PHILOSOPHY = [S('philosophy'), L('philosophy_lines')]
const TECH = [S('tech'), L('tech_areas')]
const VALUES = [S('values'), L('values')]
const PORTFOLIO = [S('portfolio'), L('portfolio')]
const WHY = [S('why'), L('why_points')]

export const pages = [
  { id: 'home', label: 'Home page', path: '/', blocks: [S('hero'), S('hero_visual'), S('intro'), ...BUILD, ...PHILOSOPHY, ...APPROACH, ...TECH, S('future'), ...VALUES, ...PORTFOLIO, ...WHY, S('cta'), S('seo_home')] },
  { id: 'about', label: 'About', path: '/about', blocks: [S('about_hero'), S('about_what'), S('about_why'), ...APPROACH, S('about_vision'), ...VALUES, S('about_direction'), S('cta'), S('seo_about')] },
  { id: 'whatwedo', label: 'What We Do', path: '/what-we-do', blocks: [S('whatwedo_hero'), ...BUILD, ...APPROACH, S('whatwedo_work'), L('work_ways'), S('cta'), S('seo_whatwedo')] },
  { id: 'technology', label: 'Technology', path: '/technology', blocks: [S('technology_hero'), ...TECH, S('tech_reliable'), S('future'), S('cta'), S('seo_technology')] },
  { id: 'company', label: 'Company', path: '/company', blocks: [S('company_hero'), ...PHILOSOPHY, ...WHY, ...PORTFOLIO, S('cta'), S('seo_company')] },
  { id: 'careers', label: 'Careers', path: '/careers', blocks: [S('careers_hero'), S('careers_page'), L('positions'), S('careers_empty'), S('careers_form'), S('seo_careers')], defaultOpen: 2, hint: 'Applications from visitors arrive under Applications in the menu.' },
  { id: 'contact', label: 'Contact', path: '/contact', blocks: [S('contact'), S('contact_form'), S('seo_contact')] },
  { id: 'header', label: 'Header and logos', path: '/', blocks: [S('site'), S('header')], hint: 'These appear on every page.' },
  { id: 'footer', label: 'Footer', path: '/', blocks: [S('footer'), S('contact')], hint: 'The footer appears on every page. Its email and location are in the second block.' },
  { id: 'promotions', label: 'Promotions', blocks: [L('promotions'), S('promo_labels')], hint: 'Upload images that tell the company story or promote products. They show on the pages you choose.' },
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy', blocks: [S('privacy')] },
  { id: 'terms', label: 'Terms of Use', path: '/terms', blocks: [S('terms')] },
  { id: 'notfound', label: 'Page not found', blocks: [S('not_found')], hint: 'Shown when a visitor follows a broken link.' },
  { id: 'seo', label: 'Search appearance', blocks: [S('seo_home'), S('seo_about'), S('seo_whatwedo'), S('seo_technology'), S('seo_company'), S('seo_careers'), S('seo_contact')], hint: 'How each page looks in browser tabs, Google results and link previews.' },
]

// Other website pages that also show this block.
const SITE_PAGES = ['home', 'about', 'whatwedo', 'technology', 'company', 'careers', 'contact', 'header', 'footer']
export function alsoOn(pageId, block) {
  return pages
    .filter((p) => p.id !== pageId && SITE_PAGES.includes(p.id) && p.blocks.some((b) => b.type === block.type && b.key === block.key))
    .map((p) => p.label)
}
