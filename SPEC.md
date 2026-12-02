# Original Master Prompt

The following is the original product specification this project was built from,
preserved verbatim for reference. See `README.md` for what was actually implemented,
what's mocked, and what should be integrated next.

---

MASTER PROMPT — AI BUSINESS & WEALTH OPERATING SYSTEM

Quiero que construyas una nueva aplicación web completa, modular y funcional.

IMPORTANTE:
- Este es un proyecto NUEVO.
- NO modifiques, borres ni interfieras con ninguna aplicación existente que tenga en mi máquina.
- La aplicación existente corre en otro puerto/local project.
- Este proyecto debe vivir en su propio directorio y utilizar OTRO PUERTO de localhost.
- Antes de comenzar, inspecciona el entorno actual únicamente para identificar un puerto libre y evitar conflictos.
- Si encuentras otra aplicación corriendo, NO la detengas.
- No reutilices archivos de la aplicación existente salvo que explícitamente sea necesario y seguro.
- El objetivo inicial es construir un MVP/demo altamente funcional y visualmente impresionante.
- Prioriza arquitectura limpia, modularidad y capacidad de evolución.

==================================================
1. PRODUCT VISION
==================================================

Quiero crear una plataforma de inteligencia empresarial llamada provisionalmente:

"Business Intelligence & Optimization OS"

La visión de largo plazo es crear un sistema operativo digital para empresarios, inversionistas y dueños de múltiples negocios.

El sistema debe:

1. Observar
2. Consolidar información
3. Entender el negocio
4. Detectar patrones
5. Simular escenarios
6. Detectar oportunidades
7. Optimizar operaciones
8. Analizar oportunidades fiscales
9. Analizar exposición cambiaria
10. Ayudar en decisiones de inversión
11. Monitorear el negocio en vivo
12. Generar alertas
13. Aprender de decisiones anteriores
14. Eventualmente ejecutar acciones bajo autorización del usuario

NO quiero que inicialmente intentes construir todo.

Construye una experiencia MVP que demuestre claramente la visión.

==================================================
2. PRINCIPAL PROPUESTA DE VALOR
==================================================

El sistema debe sentirse como:

"Un cerebro digital para tu empresa."

No quiero otro ERP.
No quiero otro accounting dashboard.
No quiero otro BI dashboard.

La aplicación debe posicionarse como una capa inteligente encima de los sistemas existentes.

Ejemplo:

ERP
Accounting
Payroll
Banking
CRM
POS
Invoices
Excel
Government data
Market data
FX data
etc.

                ↓

       BUSINESS INTELLIGENCE
             OS

                ↓

Observe → Understand → Simulate → Optimize → Recommend → Execute

==================================================
3. MVP DEMO COMPANY
==================================================

El demo inicial debe utilizar una empresa ficticia pero extremadamente realista.

Empresa:

"Nexus Software Mexico"

Industria:
Software / Technology Services

Ubicación:
Tijuana, Baja California, Mexico

Modelo:

- Clientes internacionales
- Ingresos principalmente en USD
- Gastos principalmente en MXN
- Empleados en México
- Nómina mensual
- Proveedores mexicanos
- Algunos proveedores internacionales
- Gastos de infraestructura cloud
- Gastos de software
- Gastos administrativos
- Revenue recurrente
- Algunos clientes grandes
- Exposición al tipo de cambio

Crear datos históricos de al menos 5 años.

IMPORTANTE:

Los datos deben sentirse reales.

Crear:

- Revenue
- Expenses
- Payroll
- Employees
- Customers
- Vendors
- Accounts
- Cash
- Debt
- USD exposure
- MXN exposure
- FX history
- Taxes
- EBITDA
- Gross margin
- Net margin
- Operating expenses
- CAPEX
- Accounts receivable
- Accounts payable

==================================================
4. LIVE OPERATIONS CENTER
==================================================

Esta sección es MUY importante.

Quiero que el usuario sienta:

"Estoy viendo mi empresa EN VIVO."

Crear un dashboard llamado:

LIVE OPERATIONS

Debe mostrar indicadores que cambien visualmente.

Ejemplos:

Revenue Today
Cash Position
Cash Burn
Payroll Exposure
USD Exposure
Current FX Rate
Monthly Expenses
Projected EBITDA
Outstanding Receivables
Outstanding Payables
Cloud Spend
Operating Margin
Tax Exposure
Alerts

Agregar:

● LIVE indicator
● timestamp de última actualización
● fuente de información
● data freshness
● confidence indicator

Ejemplo visual:

USD/MXN
$18.42
● LIVE
Updated 12 seconds ago
Source: FX Provider

Revenue
$1,284,230
↑ 3.4%

Payroll
$420,000
Updated 2 min ago

También quiero pequeñas animaciones que hagan evidente que los datos están cambiando.

NO hacer animaciones excesivas.

Debe sentirse como un sistema financiero/operativo profesional.

==================================================
5. DATA FRESHNESS & RELIABILITY
==================================================

Crear una arquitectura que permita saber:

- De dónde viene cada dato
- Cuándo fue actualizado
- Si está actualizado
- Qué tan confiable es
- Si la fuente está temporalmente caída

Cada fuente debe tener:

Source
Last Updated
Status
Confidence

Ejemplo:

BANK API
● Connected
Last sync: 21 sec ago
Confidence: High

FX PROVIDER
● Connected
Last sync: 5 sec ago
Confidence: High

PAYROLL
● Delayed
Last sync: 2 hours ago
Confidence: Medium

==================================================
6. OFFLINE / RESILIENCE STRATEGY
==================================================

Quiero que la arquitectura considere que las APIs pueden fallar.

NO quiero que toda la aplicación dependa de que todas las fuentes externas estén disponibles.

Implementar conceptualmente:

Source → Ingestion Layer → Internal Data Store → Application

La aplicación debe poder seguir funcionando con el último snapshot válido.

Mostrar:

"Using last known good data"

cuando una fuente esté temporalmente desconectada.

Crear arquitectura preparada para:

- retries
- caching
- snapshots
- synchronization
- source health
- graceful degradation

==================================================
7. BUSINESS BLUEPRINT
==================================================

Crear un módulo:

BUSINESS BLUEPRINT

Debe representar el "ADN" de la empresa.

Mostrar:

Business Model
Revenue Streams
Cost Structure
Employees
Customers
Suppliers
Currencies
Locations
Tax Jurisdictions
Assets
Liabilities
Risks
Key Metrics

Debe sentirse como un mapa visual del negocio.

==================================================
8. AI GUIDED TOUR
==================================================

MUY IMPORTANTE.

La primera vez que un usuario entra debe aparecer:

"Welcome to your Business Operating System"

Crear un tour guiado.

No quiero simplemente tooltips.

Quiero una experiencia tipo onboarding.

Ejemplo:

STEP 1

"Meet your Business Blueprint"

Explica qué hace.

STEP 2

"Live Operations"

"See what's happening in your business right now."

STEP 3

"Optimization Engine"

"Find opportunities to reduce costs and improve margins."

STEP 4

"Tax Intelligence"

"Explore legal tax-planning scenarios based on your business."

STEP 5

"Scenario Simulator"

"Ask what happens if..."

STEP 6

"AI Decision Center"

"Your most important decisions, prioritized."

STEP 7

"Opportunity Radar"

"Find potential investments and business opportunities."

El usuario debe poder:

Next
Back
Skip Tour
Restart Tour

==================================================
9. VIDEO / VISUAL TOUR
==================================================

La arquitectura debe estar preparada para soportar posteriormente:

- embedded product videos
- animated walkthroughs
- screenshots
- interactive demonstrations

En el MVP puedes crear placeholders visuales para estos contenidos.

Crear una sección:

"Watch how it works"

con un video placeholder profesional.

==================================================
10. TAX OPTIMIZATION ENGINE
==================================================

Este será uno de los módulos principales del MVP.

Nombre:

TAX INTELLIGENCE

IMPORTANTE:

NO presentar esto como evasión fiscal.

Debe ser:

Tax Planning
Tax Optimization
Scenario Analysis

El sistema debe analizar:

- Business location
- Employee location
- Revenue
- Expenses
- Payroll
- Assets
- Investments
- Tax jurisdiction
- Business structure

Mostrar:

Current Estimated Tax Position

Potential Opportunities

Potential Risks

Scenario Analysis

Ejemplos:

"Scenario A:
Purchase equipment this fiscal year"

"Scenario B:
Increase deductible operating expenses"

"Scenario C:
Change business structure"

"Scenario D:
Open operations in another jurisdiction"

Para cada escenario mostrar:

Estimated impact
Tax impact
Cash impact
Operational impact
Risk
Confidence

IMPORTANTE:

Cada recomendación debe mostrar:

"Requires review by qualified tax professional."

El sistema NO debe presentarse como sustituto de un contador, abogado fiscal o asesor financiero.

==================================================
11. GEOGRAPHIC OPTIMIZATION
==================================================

Crear un módulo:

GLOBAL LOCATION ANALYZER

Permitir comparar ubicaciones.

Ejemplo:

Mexico
USA
Colombia
Costa Rica
Spain
Ireland

Comparar:

Tax environment
Labor cost
Talent availability
Operating cost
Currency
Regulatory complexity
Business risk

Mostrar un score.

Ejemplo:

LOCATION SCORE

Tijuana
82

Austin
76

Bogotá
79

Dublin
68

Estos valores deben ser claramente DEMO DATA.

==================================================
12. FX INTELLIGENCE
==================================================

Crear módulo:

FX INTELLIGENCE

Mostrar:

USD/MXN historical data

5 years

10 years

20 years (cuando existan datos)

Mostrar:

Historical trend
Volatility
Average
High
Low
Correlation
Exposure

Cruzar el tipo de cambio con:

Payroll
Revenue
Expenses
Debt
Supplier payments
Margins

Pregunta principal:

"How does FX affect my business?"

==================================================
13. WHAT-IF SIMULATOR
==================================================

Este debe ser uno de los módulos más impresionantes.

Nombre:

SCENARIO LAB

El usuario puede modificar variables:

USD/MXN
Revenue
Payroll
Employees
Rent
Cloud costs
Interest rate
Inflation
Taxes
Customers
Debt
CAPEX

Ejemplos:

"What happens if USD/MXN reaches 21.50?"

"What happens if revenue drops 10%?"

"What happens if payroll increases 8%?"

"What happens if I hire 15 developers?"

"What happens if I lose my largest customer?"

"What happens if I open an office in Colombia?"

Mostrar:

Revenue impact
EBITDA impact
Cash impact
Margin impact
Tax impact
Risk score

Crear gráficos antes/después.

==================================================
14. OPTIMIZATION ENGINE
==================================================

Crear:

OPTIMIZATION CENTER

El sistema debe detectar oportunidades.

Ejemplos:

Unused subscriptions
Expensive vendors
Duplicate tools
High cloud spending
Poor FX timing
Excess cash
Low-margin customers
Operational inefficiencies
Payroll anomalies

Mostrar:

Opportunity

Potential Annual Impact

Confidence

Difficulty

Priority

Ejemplo:

"Cloud infrastructure optimization"

Potential savings:
$42,000/year

Confidence:
89%

Difficulty:
Medium

Priority:
HIGH

==================================================
15. AI DECISION CENTER
==================================================

Crear:

DECISION CENTER

La pantalla debe responder:

"What should I pay attention to today?"

Ejemplo:

1. Reduce cloud infrastructure cost
Potential impact: +$42K/year

2. Review USD exposure
Potential impact: $18K-$35K

3. Customer concentration risk
Largest customer = 38% revenue

4. Tax planning opportunity
Potential impact: $65K

5. Cash optimization
$480K excess cash

Cada recomendación debe explicar:

Why
Evidence
Impact
Risk
Recommended next step

==================================================
16. OPPORTUNITY RADAR
==================================================

Crear una sección:

OPPORTUNITY RADAR

En el futuro podrá monitorear:

Businesses for sale
Investment opportunities
Market changes
FX changes
Regulatory changes
Tax changes
Economic indicators

Para el MVP crear oportunidades DEMO.

Ejemplo:

"Software company for sale"

Revenue:
$4.2M

EBITDA:
18%

Asking price:
$5.8M

AI Opportunity Score:
87/100

Why:

Strong recurring revenue
Low customer concentration
Potential synergy with your business

==================================================
17. DUE DILIGENCE AI
==================================================

Crear módulo:

AI DEAL ROOM

El usuario podrá subir documentos.

Tipos:

Financial statements
Bank statements
Tax documents
Contracts
Payroll
Customer lists
Vendor lists
Legal documents

El sistema debe conceptualmente:

Extract
Classify
Analyze
Cross-check
Identify risks
Identify missing documents

Mostrar:

Risk Score

Red Flags

Missing Information

Questions for Seller

Preliminary Valuation

Potential Synergies

==================================================
18. MULTI-BUSINESS / HOLDING COMPANY VIEW
==================================================

La arquitectura debe soportar múltiples empresas.

Ejemplo:

Holding Company

├── Nexus Software
├── Restaurant Group
├── Real Estate
├── Consulting
└── Investments

Dashboard consolidado:

Total Revenue
Total EBITDA
Total Assets
Total Debt
Total Cash
Total Tax Exposure
Total FX Exposure

Y permitir entrar a cada empresa.

==================================================
19. MULTI-INDUSTRY DEMO DATA
==================================================

Además de Software, crear datasets demo para:

1. Software company
2. Restaurant
3. Real Estate company
4. Manufacturing company
5. Professional Services company

No necesito construir toda la lógica específica de cada industria.

Pero sí quiero que la plataforma demuestre que puede adaptarse.

==================================================
20. KNOWLEDGE / DECISION MEMORY
==================================================

Crear una sección:

DECISION MEMORY

Guardar:

Decision
Date
Reason
Expected Outcome
Actual Outcome

Ejemplo:

Decision:
Reduce cloud infrastructure spend

Expected:
-$40K/year

Actual:
-$47K/year

Result:
SUCCESS

Esto permitirá posteriormente construir un sistema que aprenda del comportamiento histórico de la empresa.

==================================================
21. ALERTS
==================================================

Crear:

ALERT CENTER

Tipos:

Financial
Operational
Tax
FX
Risk
Investment

Ejemplos:

"USD/MXN moved 2.8% today."

"Payroll projected 7% above target."

"Customer concentration increased."

"Tax planning deadline approaching."

"Cloud spending exceeded threshold."

==================================================
22. AUTOMATION / AUTONOMOUS OPERATIONS
==================================================

NO implementar ejecución real de pagos ni movimientos financieros en el MVP.

Pero crear la arquitectura para:

Recommend
Request approval
Execute

El usuario debe poder configurar:

AUTO
APPROVAL REQUIRED
MANUAL ONLY

Ejemplo:

Convert currency
→ Approval Required

Pay payroll
→ Manual Only

Send low-balance alert
→ Auto

==================================================
23. USER EXPERIENCE
==================================================

El producto debe sentirse:

Premium
Modern
Executive
Financial
Trustworthy
Intelligent

Inspiración conceptual:

Bloomberg Terminal
Palantir
Stripe
Linear
Ramp
Modern banking platforms

NO copiar diseños.

Quiero:

Clean UI
Excellent typography
Strong hierarchy
Dark/light support if easy
Subtle animations
Professional charts
Clear numbers

==================================================
24. MAIN NAVIGATION
==================================================

Crear navegación:

Overview
Live Operations
Business Blueprint
Optimization
Tax Intelligence
FX Intelligence
Scenario Lab
Decision Center
Opportunity Radar
AI Deal Room
Alerts
Decision Memory
Settings

==================================================
25. DASHBOARD
==================================================

Homepage:

"Good morning, Gustavo."

pero la arquitectura debe soportar cualquier usuario.

Mostrar:

Company Health
Cash
Revenue
EBITDA
Tax Exposure
FX Exposure
Top Opportunities
Critical Alerts
Live Activity

Agregar:

"AI Executive Brief"

Ejemplo:

"Your business is financially healthy, but USD exposure increased 12% this month. I identified three optimization opportunities with an estimated annual impact of $94K."

==================================================
26. DATA ARCHITECTURE
==================================================

Diseñar arquitectura modular.

Separar:

UI
API
Business Logic
AI Layer
Data Layer
Integration Layer
Simulation Engine
Recommendation Engine

Crear interfaces claras.

NO hardcodear lógica de negocio directamente dentro de componentes UI.

==================================================
27. DEMO DATA ENGINE
==================================================

Crear un seed system.

Debe poder generar:

Companies
Employees
Customers
Vendors
Transactions
Payroll
FX data
Taxes
Invoices
Expenses
Assets
Debt

Crear un comando para:

seed demo

Y poder regenerar datos.

==================================================
28. AI ARCHITECTURE
==================================================

NO acoplar la aplicación a un único proveedor de IA.

Crear abstraction:

AIProvider

con posibilidad futura de:

Anthropic
OpenAI
Azure OpenAI
Local models

Para el MVP puedes utilizar mock AI responses si no existe API key.

IMPORTANTE:

El sistema debe seguir funcionando sin API key.

==================================================
29. SECURITY
==================================================

Diseñar pensando en información financiera extremadamente sensible.

Considerar:

Authentication
Authorization
RBAC
Tenant isolation
Audit logs
Encryption
Secrets management
Data access logging

Roles iniciales:

Owner
Executive
Finance
Advisor
Viewer

==================================================
30. AUDITABILITY
==================================================

Toda recomendación importante debe poder responder:

"What data was used?"

"Where did this data come from?"

"When was it updated?"

"What assumptions were used?"

"What model generated this?"

"Why was this recommendation made?"

Crear:

Recommendation Evidence

==================================================
31. IMPORTANT PRODUCT PRINCIPLE
==================================================

NO quiero una IA que simplemente diga:

"Te recomiendo hacer X."

Quiero:

Recommendation
+
Evidence
+
Assumptions
+
Impact
+
Risk
+
Confidence
+
Next Step

==================================================
32. IMPLEMENTATION STRATEGY
==================================================

Primero:

1. Inspect environment
2. Create isolated project
3. Select available port
4. Initialize application
5. Build design system
6. Build navigation
7. Build demo database
8. Build dashboard
9. Build Live Operations
10. Build Scenario Lab
11. Build Optimization
12. Build Tax Intelligence
13. Build FX Intelligence
14. Build AI Guided Tour
15. Build alerts
16. Build decision memory
17. Build multi-company structure

Después agregar módulos secundarios.

==================================================
33. IMPORTANT — DO NOT OVERENGINEER
==================================================

No intentes construir producción enterprise completa en esta primera iteración.

Quiero:

FUNCTIONAL MVP
+
IMPRESSIVE DEMO
+
EXTENSIBLE ARCHITECTURE

Si una integración externa no está disponible:

USE REALISTIC MOCK DATA.

Pero diseña interfaces para sustituir los mocks posteriormente por APIs reales.

==================================================
34. LIVE EXPERIENCE
==================================================

Quiero que el dashboard tenga una pequeña simulación de actividad en vivo.

Por ejemplo:

Every few seconds:

Revenue changes
FX changes
Cash changes
Cloud spend changes
Alerts appear/disappear

Debe existir un indicador:

● LIVE

Y una sección:

LIVE ACTIVITY

Ejemplo:

08:32:14
USD/MXN changed

08:32:21
Payment received

08:32:34
Cloud spend updated

08:32:41
AI detected margin opportunity

Esto es DEMO behavior.

Debe ser claramente reemplazable por eventos reales posteriormente.

==================================================
35. DEMO SCRIPT
==================================================

Agregar una experiencia de demo preparada para presentar el producto.

Debe ser posible mostrar:

1. Dashboard
2. Live Operations
3. FX movement
4. Scenario Lab
5. Tax Intelligence
6. Optimization opportunity
7. AI recommendation
8. Decision evidence

Crear datos que hagan que estos ejemplos sean interesantes.

==================================================
36. SUCCESS CRITERIA
==================================================

Cuando termines quiero poder ejecutar:

npm run dev

o el comando correspondiente al stack elegido.

Y poder abrir algo como:

http://localhost:<FREE_PORT>

sin afectar ninguna aplicación existente.

La aplicación debe:

- compilar
- correr
- navegar
- tener datos
- tener gráficos
- tener animaciones
- tener onboarding
- tener simulaciones funcionales
- tener demo data
- mostrar live indicators
- mostrar source freshness
- mostrar AI recommendations
- mostrar evidence
- soportar múltiples empresas

==================================================
37. CLAUDE CODE BEHAVIOR
==================================================

Antes de escribir código:

1. Inspecciona el entorno.
2. Identifica el stack disponible.
3. Identifica puertos utilizados.
4. Selecciona un puerto libre.
5. Propón brevemente la arquitectura.
6. Después IMPLEMENTA.

No me hagas preguntas innecesarias.

Si tienes que tomar una decisión técnica razonable, tómala.

No detengas procesos existentes.

No modifiques otros proyectos.

==================================================
38. FINAL DEL DESARROLLO
==================================================

Cuando termines:

1. Ejecuta la aplicación.
2. Verifica que compile.
3. Verifica las rutas.
4. Verifica que no haya errores de consola.
5. Verifica que el puerto funcione.
6. Prueba las principales interacciones.
7. Corrige errores.
8. Dame un resumen de:
   - Architecture
   - Features implemented
   - Demo credentials
   - Port used
   - How to run
   - What is mocked
   - What should be integrated next

También crea:

README.md

con instrucciones completas.

==================================================
FINAL PRODUCT PHILOSOPHY
==================================================

Recuerda:

NO estamos construyendo un dashboard.

Estamos construyendo el prototipo de un:

"AI Business Operating System"

que:

OBSERVES
UNDERSTANDS
SIMULATES
OPTIMIZES
RECOMMENDS
LEARNS
AND EVENTUALLY EXECUTES.

La aplicación debe transmitir esa visión desde el primer minuto que el usuario entra.
