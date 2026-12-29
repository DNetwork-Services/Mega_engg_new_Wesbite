const codes = ['en','es','pt','fr','ar','ru']
let saved = 'en'
try { saved = localStorage.getItem('lang') || 'en' } catch {}
export const lang = codes.includes(saved) ? saved : 'en'
document.documentElement.lang = lang
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
export const setLang = c => { try { localStorage.setItem('lang', c) } catch {} location.reload() }
// en, es, pt, fr, ar, ru
const rows = `Home|Inicio|Início|Accueil|الرئيسية|Главная
About|Nosotros|Sobre|À propos|من نحن|О нас
Business lines|Líneas de negocio|Áreas de negócio|Activités|مجالات العمل|Направления
Projects|Proyectos|Projetos|Projets|المشاريع|Проекты
Insights|Artículos|Artigos|Actualités|المقالات|Статьи
Careers|Empleo|Carreiras|Carrières|الوظائف|Карьера
FAQs|Preguntas frecuentes|Perguntas frequentes|FAQ|الأسئلة الشائعة|Вопросы
Contact|Contacto|Contato|Contact|اتصل بنا|Контакты
Talk to our engineers|Hable con nuestros ingenieros|Fale com nossos engenheiros|Parlez à nos ingénieurs|تحدث إلى مهندسينا|Связаться с инженерами
Process plants and equipment, engineered and built in-house|Plantas y equipos de proceso, diseñados y fabricados por nosotros|Plantas e equipamentos de processo, projetados e fabricados internamente|Usines et équipements de procédés, conçus et fabriqués en interne|مصانع ومعدات العمليات، من تصميمنا وتصنيعنا|Технологические установки и оборудование собственной разработки и производства
Explore business lines|Ver líneas de negocio|Ver áreas de negócio|Découvrir nos activités|استكشف مجالات العمل|Наши направления
What are you planning to build?|¿Qué planea construir?|O que você planeja construir?|Que souhaitez-vous construire ?|ماذا تخطط أن تبني؟|Что вы планируете построить?
Real engineering, real projects|Ingeniería real, proyectos reales|Engenharia real, projetos reais|Une ingénierie réelle, des projets réels|هندسة حقيقية ومشاريع حقيقية|Реальная инженерия, реальные проекты
Our proven process|Nuestro proceso probado|Nosso processo comprovado|Notre méthode éprouvée|منهجيتنا المجربة|Наш проверенный процесс
Trusted by distillers in 15+ countries|La confianza de destilerías en más de 15 países|A confiança de destilarias em mais de 15 países|La confiance de distillateurs dans plus de 15 pays|ثقة مصانع التقطير في أكثر من 15 دولة|Нам доверяют производители спирта в более чем 15 странах
Countries where our plants operate|Países donde operan nuestras plantas|Países onde nossas plantas operam|Pays où nos usines fonctionnent|الدول التي تعمل فيها مصانعنا|Страны, где работают наши установки
Asia|Asia|Ásia|Asie|آسيا|Азия
Africa|África|África|Afrique|أفريقيا|Африка
Americas|América|Américas|Amériques|الأمريكتان|Америка
Oceania|Oceanía|Oceania|Océanie|أوقيانوسيا|Океания
Solutions|Soluciones|Soluções|Solutions|الحلول|Решения
Company|Empresa|Empresa|Entreprise|الشركة|Компания
Get in touch|Contáctenos|Fale conosco|Nous contacter|تواصل معنا|Связаться с нами
Phone|Teléfono|Telefone|Téléphone|الهاتف|Телефон
Email|Correo|E-mail|E-mail|البريد الإلكتروني|Эл. почта
Sales|Ventas|Vendas|Ventes|المبيعات|Продажи
General|General|Geral|Général|استفسارات عامة|Общие вопросы
Vendors|Proveedores|Fornecedores|Fournisseurs|الموردون|Поставщики
Office|Oficina|Escritório|Bureau|المكتب|Офис
Hours|Horario|Horário|Horaires|ساعات العمل|Часы работы
Monday to Saturday, 9:00 AM to 6:00 PM|Lunes a sábado, de 9:00 a 18:00|Segunda a sábado, das 9h às 18h|Du lundi au samedi, de 9 h à 18 h|من الإثنين إلى السبت، 9 صباحًا حتى 6 مساءً|Понедельник–суббота, 9:00–18:00`
const i = codes.indexOf(lang)
const dict = Object.fromEntries(rows.split('\n').map(r => { const c = r.split('|'); return [c[0], c[i]] }))
export const t = s => dict[s] || s
