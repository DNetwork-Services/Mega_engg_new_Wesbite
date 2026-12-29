const b = 'assets/photos/'
// Existing articles, shown when no WordPress address is set or it cannot be reached
export const saved = [
 ['2026-11-18','MEGA Engineering and OEKOBIT, Germany, Sign CBG Technology Partnership','mega-oekobit-cbg-technology-partnership','assets/cbg/oekobit-sanamethan-france.jpg'],
 ['2026-11-11','GOBARdhan Scheme 2026: Complete CBG Project Guide','gobardhan-scheme-2026','media/blog/gobardhan-scheme-2026-animated-poster.jpg'],
 ['2026-10-26','High-Gravity Fermentation: Technical Insights for Distillery and Biofuel Plants','high-gravity-fermentation-technical-insights-for-distillery-and-biofuel-plants','media/blog/high-gravity-fermentation-poster.jpg'],
 ['2026-10-13','Biogas Feedstocks and Their Challenges','biogas-feedstocks-and-challenges','assets/blog/biogas-feedstocks-and-challenges.jpg'],
 ['2026-07-23','Biogas Purification Technology: Choosing the Right Upgrading Solution','biogas-purification-technology-choosing-the-right-upgrading-solution','assets/cbg/oekobit-biogas-upgrading.jpg'],
 ['2026-06-09','India’s E85 (Ethanol 85) Ambition: Opportunity, Readiness, and the Roadblocks Ahead','indias-e85-ambition-opportunity-readiness-and-the-roadblocks-ahead',b+'distillation-plant-3.jpg'],
 ['2026-05-25','Life @ Industrial Export Manufacturing : How Mega Engineering Powers Global Industries','life-industrial-export-manufacturing-how-mega-engineering-powers-global-industries',b+'mega-workshop-talegaon.jpg'],
 ['2026-04-16','E-Fuels vs Ethanol: Environmental Impact,Efficiency and Future of Sustainable Fuels','e-fuels-vs-ethanol-environmental-impact',b+'victoria-sugar-uganda-4.jpg'],
 ['2026-03-23','Condensate Recovery System in Distillery Plants: Improving Energy Efficiency and Sustainability','condensate-recovery-system-distillery-plants',b+'evaporation-degasser-stripper.jpg']
].map(([date,title,slug,img]) => ({ date, title, slug, img }))
