export const SITE = 'https://www.mega.tc'
export const lines = [
 ['Distillery & fuel ethanol', 'assets/photos/distillation-plant-3.jpg', 'fuel-ethanol', 'ENA, anhydrous alcohol, rectified spirit and pharma-grade alcohol.'],
 ['CO₂ recovery plants', 'assets/hero-poster-plant3.jpg', 'co2-recovery-plants', 'Capture, purification and liquefaction of CO₂ from fermentation.'],
 ['CBG plants', 'assets/cbg/oekobit-digesters-piping.jpg', 'cbg-technology-partnership-oekobit', 'Biogas upgrading to purified, methane-rich gas.'],
 ['Evaporation & dryers', 'assets/photos/evaporation-degasser-stripper.jpg', 'evaporation-dryer', 'Multiple effect evaporation and industrial drying with heat recovery.'],
 ['Zero liquid discharge', 'assets/photos/p-yedeshwari-plant-sm.jpg', 'zero-liquid-discharge-system', 'Treat wastewater, recover water and minimise liquid discharge.'],
 ['Skid-mounted plants', 'assets/photos/team-brewery-skid-sm.jpg', 'modular-process-skid', 'Factory-assembled modules for easier transport and installation.'],
 ['Craft brewery plants', 'assets/photos/brewery-tanks-sm.jpg', 'craft-brewery-plants', 'Turnkey brewhouses, fermentation tanks and utilities.'],
 ['Critical process equipment', 'assets/photos/team-tank-workshop-sm.jpg', 'critical-process-equipment', 'Custom equipment designed and manufactured in-house.']
]
const p = n => `assets/photos/${n}.jpg`
export const projects = [
 ['125 KLPD bioethanol', 'Victoria Milling Corporation, Philippines', 'Fuel ethanol from C molasses: fermentation, distillation and dehydration. Repeat order.', [p('p-vmc-night-sm'), p('p-vmc-fermentation-sm')]],
 ['80 KLPD ENA', 'Terna Sugar, India', 'Distillation, evaporation and a biogas plant for spent wash.', [p('p-terna-1-sm'), p('p-terna-2-sm')]],
 ['110 KLPD integrated plant', 'Yedeshwari Agro Products Ltd., India', 'Fermentation, distillation and evaporation delivered as one project.', [p('p-yedeshwari-plant-sm')]],
 ['30 KLPD molasses distillery', 'Victoria Sugar Ltd, Uganda', 'ENA and anhydrous ethanol, with 600 m³/day biogas and evaporation. Repeat order.', [p('p-uganda-distillation-sm')]],
 ['110 KLPD bioethanol', 'Codana S.A., Ecuador', 'Fermentation, distillation, dehydration, storage and utilities.', [p('distillation-plant-2-sm')]]
]
export const cbg = ['oekobit-sanamethan-france','oekobit-digesters-piping','oekobit-biogas-upgrading'].map(n=>`assets/cbg/${n}.jpg`)
export const clients = 'baramati-agro codana far-east-alcohol giacl jp-group kooll-company lt-hydrocarbon victorias-milling natural-sugar sabmiller-india lokneta-sugar bi eagle-energy purna-sahakari cargill shiur-sugar smsnnsskl cim ulka sagay-central il leyte-agri'.split(' ').map(n=>`assets/clients/${n}.webp`)
export const media = ['assets/mega-logo-light.png','assets/hero-poster-plant3.jpg','assets/hero-video-plant3-mobile.mp4','assets/cbg/oekobit-logo.png']
export const steps = [['Consultation & feasibility','Understand requirements and assess feasibility.'],['Engineering & design','Develop process designs and engineering plans.'],['Procurement & manufacturing','Source materials, supported by in-house manufacturing.'],['Construction & installation','Manage construction, installation and quality.'],['Commissioning & handover','Test systems, train operators and hand over.']]
export const countries = 'India, Philippines, Malaysia, Sri Lanka, Uganda, Kenya, Tanzania, Zambia, Egypt, Algeria, USA, Mexico, Guatemala, Ecuador, Australia'.split(', ')
