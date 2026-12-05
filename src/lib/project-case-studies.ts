type Detail = readonly [title: string, body: string];

type CaseStudy = {
  context: string;
  workflow: readonly Detail[];
  modules: readonly Detail[];
  approach: string;
  example: string;
};

export const caseStudies = {
  "site-erp": {
    context: "A contractor coordinates people, drawings, materials and costs across several sites. Site staff need to record what happened that day, while project leads and finance need consistent records for decisions, approvals and billing. The ERP brings those workflows under the same project.",
    workflow: [
      ["Turn an enquiry into a project", "Use the CRM pipeline to keep track of leads and follow-ups during estimating. Once work is under way, use the project workspace and planning schedule to organize the scope and site tasks."],
      ["Prepare the site team", "Keep drawings and revisions with the project. Use RFIs for questions that need clarification and change orders for scope changes. The team can refer to the latest document revision while older revisions remain visible."],
      ["Record each day's work", "Open a daily progress report for the site and record the date, weather, labour, work completed, photos and issues. Use the attendance area for worker presence, advances and wage records. The installable app supports offline site work and synchronization when connectivity returns."],
      ["Move materials through the site", "Record a material request, review supplier quotes and raise a purchase order. Receive materials through a goods receipt note, then record issues, usage or transfers to track what is available at each site."],
      ["Check quality, safety and plant usage", "Log inspections, snags and non-conformance reports. Keep toolbox talks, work permits and incident records alongside equipment usage and fuel logs. The gate register gives the site a separate record of today’s gate activity."],
      ["Close the financial loop", "Review vendor bills and payments, record subcontractor measurements and running-account bills, log expenses, and raise client bills. Track receipts and overdue balances alongside project progress and costs."],
    ],
    modules: [
      ["Dashboard, My Work and Planning", "View projects, assignments and planning tasks. The dashboard collects active projects, costs against budget, receivables, payables, pending approvals and low-stock signals."],
      ["CRM & Estimation", "The pipeline, lead list and follow-ups give the office different views of incoming work."],
      ["Design & Coordination and Drawings", "The design workspace keeps coordination work with the project. The drawing register shows drawing numbers, status and revisions, with separate views for RFIs and change orders."],
      ["Daily Progress and site records", "DPRs can be filtered by date and show weather, labour, completed work, photos and issues. Site photos and check-ins provide additional context."],
      ["Labour & Attendance", "The attendance, workers, advances, wages and staff check-in views cover different parts of workforce administration."],
      ["Quality & Safety", "Inspections, snag lists, concrete and cube tests, NCRs, work permits, observations, incidents, toolbox talks and PPE have distinct views."],
      ["Inventory", "Stock, requests, goods receipts, issues, transfers and reconciliation track material movement. Minimum quantities help identify shortages."],
      ["Procurement & Vendors", "Compare quotes, review purchase orders, track vendor bills and payments, and consult the vendor ledger."],
      ["Subcontractors", "Work orders, the measurement book, running-account bills, retention and payment records support subcontracted work."],
      ["Equipment and Gate Register", "Record machines, ownership, site assignment, usage and fuel. The gate register tracks site entries separately."],
      ["Client Billing and Expenses", "Review invoices and running-account bills, receipts and receivables ageing. Log expenses and petty cash against a project or cost head."],
      ["Budget & Costing", "Compare budgets with actual costs and review project profit and loss and cash flow. A portfolio view compares budget and actuals across projects."],
      ["Contracts & Compliance", "Track bank guarantees, insurance policies, statutory approvals and licences. Alerts surface expiry dates and pending approvals."],
      ["Staff, Approvals and Reporting", "The staff area covers office personnel. Managers review pending material requests, purchase orders, bills, expenses and change orders in the approvals inbox. Reports can be filtered by project and period."],
    ],
    approach: "I organized the workspace around the project so site records, procurement and finance can be viewed in context. The mobile-focused reporting tools pair with office views for approvals, procurement and billing. I built the app with Next.js and Firebase. Firestore uses persistent browser storage across tabs for locally available data on weak connections. The project views subscribe to updates and use role-based permissions.",
    example: "Suppose a site needs more cement before a slab pour. The supervisor raises a material request, procurement records the order, the storekeeper records receipt and issues stock, and the site engineer documents the pour in the DPR. Finance can then review the relevant records while preparing a running-account bill.",
  },
  "jay-ambe": {
    context: "A scrap trader buys material from suppliers, holds it by material and weight, and sells it to buyers. Staff need to answer three questions during the day: what came in or went out, what remains in stock, and who still owes money.",
    workflow: [
      ["Set up materials and trading parties", "Keep the material names and supplier or buyer records consistent so vouchers, stock views and balances refer to the right entries."],
      ["Record incoming scrap", "Choose the supplier and voucher type, add weighed material lines and save a draft. Finalize the voucher once the details agree with what was received. The purchase view distinguishes drafts, finalized vouchers and cancellations, including purchases from unregistered suppliers."],
      ["Record outgoing sales", "Prepare the sale against the buyer and selected material lines. Review the GST split, finalize the sale and check the resulting stock movement. Track the customer balance as receipts come in."],
      ["Follow the money", "Use Payments to track receipts from customers and payments to suppliers. Compare remaining receivables and payables with the supporting transactions."],
      ["Review the trading period", "Use the dashboard’s reporting month and scope selectors to review stock, purchases, sales, receipts and payments. Open a recent voucher or invoice to investigate the underlying entry."],
    ],
    modules: [
      ["Dashboard", "Summarizes today’s and monthly purchases and sales, available stock in kilograms, receivables, payables, receipts and payments."],
      ["Purchases", "Records incoming transactions as purchase vouchers. The recent activity list distinguishes normal and unregistered purchase entries."],
      ["Sales & Invoices", "Prepare, finalize or cancel a sale, apply intra-state or interstate GST and generate a PDF invoice."],
      ["Stock and Materials", "Keep item names and units consistent and review stock balances and adjustments. Revisions to finalized purchases apply the difference and reject changes that would push stock negative."],
      ["Parties", "Provides a place to look up the supplier or buyer associated with a transaction."],
      ["Payments", "Post a settlement for money paid out or received, generate a PDF receipt, and record a reason when reversing a settlement."],
      ["Reports and Settings", "Generate printable trading reports and configure the company and document details used in vouchers and invoices."],
    ],
    approach: "I built the application around the scrap trade’s core records: material, party, purchase voucher, sale and payment. I built it with Next.js and Firestore. Finalizing a sale or revising a purchase ties stock changes to the recorded transaction. Documents keep snapshots of business and party details, and jsPDF generates vouchers, invoices and reports.",
    example: "A trader buys a batch of metal scrap in the morning and sells part of it later. The purchase voucher records what came in, the sale records what left, and the stock view shows what remains. The trader can then check whether the buyer has paid and what is still due to the supplier.",
  },
  furnicraft: {
    context: "Custom furniture jobs pass through measurements, workshop stages and delivery. The order may be assigned to several workers, the customer may pay in instalments, and the workshop still has to watch material stock and expenses.",
    workflow: [
      ["Create the job and schedule a visit", "Record the customer, item and delivery date in Orders. Use Site Visits to organize measurements or follow-up visits and keep that work visible while the job moves forward."],
      ["Plan workshop work", "Move the order through the workshop’s configured stages and associate it with the people doing the work. The order list shows the stage, delivery date, order value and remaining balance."],
      ["Review progress and materials", "Use Work Progress and the dashboard to identify slow or overdue jobs. Check quantities and minimum levels in Stock before scheduling the next stage."],
      ["Deliver the order", "Review the delivery queue for upcoming and pending deliveries. Orders that are ready and orders that have already been delivered represent different operational states."],
      ["Collect and reconcile payments", "Use Receive Payment to record customer payments, then review the customer’s total, amount paid and amount due. Worker labour amounts, payouts and workshop expenses have their own views."],
    ],
    modules: [
      ["Dashboard and Orders", "The dashboard flags overdue orders, delivery readiness, upcoming work and pending payments. Orders show the item, customer, production stage, delivery date and balance."],
      ["Site Visits and Work Progress", "Site Visits keeps measurements, notes and photos together and can link a visit to an order. Work Progress shows order stages and accepts progress photos. A shareable status page shows selected order information to the customer."],
      ["Deliveries", "Shows pending deliveries so staff can distinguish finished production from items that still need to reach the customer."],
      ["Customers and Payments", "Customer records show orders, totals, paid amounts and dues. Payments records collections against orders and includes printable bills and receipts."],
      ["Workers", "Lists worker skills, active jobs, labour totals, amounts paid out and amounts still to pay. The sign-in screen also provides separate admin and worker entry points."],
      ["Stock and Expenses", "Stock shows quantities, minimum levels and rates. Expenses provides a separate place to record workshop outgoings."],
      ["Reports and Settings", "Reports cover monthly order value, income, expenses, customer dues and worker activity. Settings allows the workshop to configure its stages and billing terms. The interface offers English and Hinglish."],
    ],
    approach: "I made the order the main record and treated production, delivery and payment as separate parts of its lifecycle. I built it with Next.js and Firebase, using Firestore transactions for order creation, payments and stock movements. The customer status page has a setting for whether to show prices.",
    example: "A customer orders a wardrobe. The team schedules a measurement visit, assigns the job to workers, moves it through its configured production stages and adds it to the delivery queue when ready. The office can then record the final collection and review the balance.",
  },
  billing: {
    context: "A small business needs to prepare GST bills, keep stock visible and follow up on payments without jumping between disconnected files. A guided setup helps the operator prepare the records needed before creating the first bill.",
    workflow: [
      ["Configure the business", "Add the business details used on invoices, including name, address and GSTIN. Set up product categories with applicable HSN and GST defaults."],
      ["Add products and opening stock", "Create the items to sell with their rates, tax settings, units and opening quantities. Use the stock view to review quantities and spot low stock."],
      ["Add the customer and prepare a quote or bill", "Keep customer details on file. The customer’s state is used when determining CGST/SGST versus IGST. Prepare a quotation or convert it to a bill. Saving the bill posts the stock movement and records the amount already paid."],
      ["Record collections and expenses", "Record a payment against a specific bill or allocate a customer payment across open bills. Follow up on the remaining balances and log expenses separately."],
      ["Review operations", "Open the dashboard or reports to review sales, amounts to receive, low stock and expenses. Staff records support attendance and salary administration."],
    ],
    modules: [
      ["Guided setup", "The checklist walks through business details, categories, products, a customer, the first bill, receiving payment and staff setup."],
      ["New Bill and Bills", "Create a GST bill with customer and line-item information, then use the bill list to review issued documents."],
      ["Quotations and Payments", "Prepare a quotation and use the payment view to manage collections separately from the bill itself."],
      ["Products, Categories and Stock", "Keep item settings and tax defaults organized and review stock balances and low-stock signals."],
      ["Customers and Staff", "Maintain customer identity and state information and use the staff area for attendance and salary records."],
      ["Expenses, Reports and dashboard", "Reports include sales, GST and HSN summaries, product and customer sales, collections and ageing, stock valuation and movement, reorder suggestions, expenses and staff payments."],
      ["Installable app", "The app offers installation and presents offline operation as part of its setup guidance."],
    ],
    approach: "I designed the operator workflow around a short setup checklist and direct shortcuts for bills, receipts, stock and expenses. I built it with Next.js and Firebase. Firestore transactions handle bill numbering, stock changes and payment allocations. Editing a bill posts the difference in stock, and deleting an eligible bill restores the quantities. Browser persistence supports offline-friendly access.",
    example: "A shop adds a customer and an item with an opening quantity. The operator creates a GST bill using those records, takes a partial payment and reviews the remaining amount to collect on the dashboard.",
  },
  hardware: {
    context: "A building-materials dealer sells products that customers browse by job, brand and category. Cement rates can change, and a contractor commonly needs to confirm how much material is available and whether it can be delivered to a job site.",
    workflow: [
      ["Find the right product family", "Start with the category tiles or main navigation. A painter can go directly to interior or exterior paint, while a contractor can go to cement, TMT steel, sand or aggregate."],
      ["Compare the catalog", "Use the product list’s category controls to narrow what is visible. Product names and brands help customers distinguish similar items before contacting the agency."],
      ["Check the cement-rate section", "Open Today’s Cement Rates to review the figures listed for cement. The site promotes this section in the hero so returning buyers can reach it directly."],
      ["Request a quantity and delivery", "Use WhatsApp or phone to confirm availability. To order through the site, sign in, choose the quantity, enter the delivery address and date, and follow the order in the account. The order records cash or UPI on delivery."],
    ],
    modules: [
      ["Product categories", "The catalog groups paints, enamels, primers and putty, painting tools, waterproofing, cement, TMT steel, aggregates and blocks."],
      ["Product catalog", "Browse by brand, category and pack size. Product details support selling units, minimum quantities and bulk prices where configured."],
      ["Today’s Cement Rates", "A dedicated rate section separates time-sensitive cement pricing from general product discovery."],
      ["Contact and delivery inquiries", "Phone and WhatsApp connect customers with the dealer. Signed-in customers can save delivery information, see their orders and cancel an eligible pending or confirmed order."],
      ["Dealer administration", "Staff manage the product list, stock and order queue in the admin workspace. Order states run from pending and confirmed through shipped and delivered, with a separate cancelled state."],
    ],
    approach: "I built the storefront around the questions customers bring to a building-supply dealer: which material, which brand, what rate and how to order. I built it with Next.js and Firebase. A Firestore transaction checks stock and minimum order quantity, applies the bulk rate when eligible, creates the order and reserves stock. Cancelling an eligible order returns the quantity to inventory.",
    example: "A site supervisor needs cement and waterproofing supplies. They check the current cement-rate section, find the waterproofing products in the catalog, then share their quantities and site location with the dealer.",
  },
  kaladori: {
    context: "For handwoven textiles, the shopping experience needs to show colour, fabric and craftsmanship while making the ordering process easy to understand. KalaDori uses collections for browsing and WhatsApp for order coordination.",
    workflow: [
      ["Explore the label and collection", "Start with the seasonal selection or open Shop All for the full collection. Use the saree, kurti and scarf categories to narrow the catalog."],
      ["Review a product", "Read the product description and compare photography, colour and price. Customers can refer to size guidance and fabric-care information where relevant."],
      ["Place the order through WhatsApp", "Add items to the cart, enter delivery details and review the order. The store provides a UPI payment flow with transaction reference submission and WhatsApp for personal coordination."],
    ],
    modules: [
      ["Collection and category pages", "Product cards show images, names, price and colour information. Category navigation connects the editorial homepage with the relevant part of the shop."],
      ["Product and craft information", "The store pairs product photography with the label’s story, its makers and the context behind the textiles."],
      ["Ordering and customer care", "Dedicated pages cover how to order, paying by UPI, size guidance, fabric care, shipping and returns."],
    ],
    approach: "I paired an editorial home page with a product catalog and kept order guidance available alongside the shopping experience. I built the store in Next.js with server-side catalog pricing at order creation. The order page supports a UPI payment link and reference submission. A staff workspace handles product, category and order updates.",
    example: "A shopper opens the saree collection, compares two pieces and checks their colours and care guidance. After choosing one, they use the store’s WhatsApp ordering instructions to confirm availability and payment.",
  },
  "two-wheeler": {
    context: "Customers often know their bike but are unsure which spare part to ask for. The storefront gives them two starting points: identify the vehicle or browse a familiar product category.",
    workflow: [
      ["Identify the vehicle or part", "Select the bike brand, then choose the model and optionally a part type. Buyers who already know the part can start with category navigation or search."],
      ["Compare products", "Review the relevant parts or popular items and inspect product information before adding an item to the cart or making an inquiry."],
      ["Order or confirm availability", "Use the site’s order or inquiry path. Phone and WhatsApp provide a direct route when a buyer needs help with fit or wants to ask about a bulk order."],
      ["Arrange pickup or delivery", "Follow the shop’s pickup or delivery guidance to complete the request."],
    ],
    modules: [
      ["Vehicle finder", "A brand-first selector gives the model field context and lets the visitor narrow results by part type."],
      ["Parts catalog", "Categories include brakes, chain and sprockets, clutch and cables, engine and ignition, filters, lights and other common groups."],
      ["Cart and assistance", "Product actions and the cart support buyers who know what they need. Contact links and a wholesale inquiry path handle questions and bulk purchases. Staff can manage parts, brands, categories, orders and messages."],
    ],
    approach: "I used the vehicle and product category as parallel ways into the same storefront. I built the storefront and administration screens with Next.js and Firebase. The catalog separates parts, categories, brands and fitment. The order queue supports new, contacted, completed and cancelled states.",
    example: "A rider selects their bike brand and model and filters to brakes. They compare the parts shown, then contact the shop to confirm fit and arrange pickup.",
  },
  "car-dealer": {
    context: "Used-car buyers need to make a shortlist before visiting a dealer. The website makes the dealership’s stock browsable by practical constraints and explains the steps from initial search through paperwork.",
    workflow: [
      ["Set the shortlist criteria", "Use the brand and budget filters on the homepage, or explore the body-type, budget and brand groupings."],
      ["Review listings", "Compare the featured and available vehicles. The site presents the dealership’s inspection, paperwork verification and pricing approach to help buyers evaluate a listing."],
      ["Ask for a test drive", "Contact the dealer by phone or WhatsApp to talk through the shortlist and arrange a test drive."],
      ["Complete paperwork with the dealer", "The site explains the dealer’s path through paperwork, finance assistance and handover. It also offers a separate inquiry route for people selling a car."],
    ],
    modules: [
      ["Vehicle search and inventory", "Brand and budget selectors are visible at the top of the homepage. Body type and popular brands give additional ways to discover stock."],
      ["Vehicle information", "Featured listings present individual models, while supporting sections explain inspection, verified papers and pricing."],
      ["Buyer and seller inquiries", "Test-drive contact, finance guidance, FAQ and the seller inquiry path support conversations beyond browsing."],
    ],
    approach: "I built a stock-focused front page around how buyers shortlist vehicles, then connected it to clear test-drive and contact actions. I built the inventory and inquiry experience in Next.js and Firebase. Vehicle details, photos and inquiries have separate views so the dealer can update stock and follow up on leads.",
    example: "A buyer selects a budget, browses available cars and shortlists a suitable vehicle. They contact the dealer about a test drive and ask about financing or paperwork before visiting.",
  },
  flexypdf: {
    context: "People frequently need to finish one small file, text or data task. Finding the right tool and handling the file safely can take longer than the task itself. FlexyPdf organizes those jobs into individual browser-based tools.",
    workflow: [
      ["Find a tool by task", "Search directly or browse categories such as PDF, image, converters, developer, SEO, text, calculators, generators, media and design."],
      ["Provide the input and choose settings", "Drop in the file, paste data or enter values for the selected tool. The controls change with the task, such as selecting pages to extract or adjusting image quality."],
      ["Review and take the result", "Preview or inspect the result where the tool provides one, then copy or download it. File tools process their inputs in the browser and practical file size depends on device memory."],
    ],
    modules: [
      ["PDF tools", "Edit, merge, split, compress, protect or convert PDF files. The PDF editor supports page operations and adding elements such as text or signatures."],
      ["Image and media tools", "Convert, resize, crop or compress images. Separate audio and video utilities handle tasks such as trimming or normalizing volume."],
      ["Converters and developer tools", "Transform structured formats such as CSV, JSON and YAML, validate code or markup, format text and perform lookup or encoding tasks."],
      ["SEO, calculators and generators", "Generate tags, sitemaps, QR codes or barcodes, and calculate everyday values such as GST and EMI."],
      ["Privacy and online data", "File processing is local. Tools that require external information, such as currency rates or DNS, need a network request. Individual tool pages explain those dependencies."],
    ],
    approach: "I organized the Next.js product as a catalog of narrowly scoped utilities. The site documents its use of PDF.js, pdf-lib, Canvas and Web Audio for browser-side processing. Search and category pages help visitors go directly to the right tool.",
    example: "To combine two PDF files, open PDF Merger, add the documents in the desired order and download the merged result from the browser.",
  },
  weekendcart: {
    context: "WeekendCart was built to sell home appliances and household essentials online. It needed a customer journey from product discovery to delivery and a separate workflow for the team handling orders and service.",
    workflow: [
      ["Browse and select products", "Customers explored the catalog and opened individual listings to compare products and prices, then added their selections to the cart."],
      ["Choose how to pay", "At checkout, customers could use the supported online payment options or cash on delivery."],
      ["Follow the order", "Order tracking gave customers visibility after checkout. Invoices and return or refund requests covered the post-purchase steps."],
      ["Manage the store", "Staff used the admin console to operate the catalog, review orders and handle post-purchase work."],
    ],
    modules: [
      ["Storefront and catalog", "A product-led home page, categories and individual listings supported browsing across appliances and household goods."],
      ["Cart, checkout and payments", "The checkout supported UPI, PayU and cash on delivery. The cart held the selected products before checkout."],
      ["Order tracking and invoices", "The order experience continued after payment, with order status and invoices available as part of the platform."],
      ["Returns, refunds and admin", "An admin console supported store operations, including handling returns and refunds."],
    ],
    approach: "I built the customer-facing store and its admin console as two sides of the same operation. The portfolio preserves the original storefront capture because the domain no longer serves the shop.",
    example: "A customer added an appliance to the cart, chose how to pay and tracked the order. The team could then handle fulfilment or a later return from the admin side.",
  },
  leadpin: {
    context: "A sales team searching for local businesses needs to find relevant leads, hand them to the right representatives and keep the assigned work separate from the team’s broader lead list.",
    workflow: [
      ["Find local businesses", "An administrator searches and filters results sourced through Google Places to build a list that fits the campaign."],
      ["Review and route the leads", "The administrator exports the selected leads when needed or assigns them to users inside Leadpin."],
      ["Work the assigned list", "Representatives sign in through their own role and work the leads assigned to them."],
    ],
    modules: [
      ["Google Places search", "Sourcing and filtering help the administrator narrow a broad local-business search before assigning or exporting results."],
      ["Export and assignments", "The administrator can move selected results into a team workflow or export them when an external list is needed."],
      ["Role-based workspaces", "The sign-in screen describes the split between administrator search, export and assignment, and representatives’ assigned-lead work."],
    ],
    approach: "I built lead discovery around the Google Places API and kept administration distinct from rep work. This gives the team a handoff from raw local results to an assigned lead list.",
    example: "An administrator builds a list of local businesses for a campaign, filters it to the desired segment and assigns the selected leads to a rep for follow-up.",
  },
  recruitment: {
    context: "A staffing agency serves employers and job seekers at the same time. Employers need to choose the right service, candidates need relevant vacancies, and the agency needs an internal place to manage the hiring pipeline.",
    workflow: [
      ["Define the hiring need", "An employer reviews permanent recruitment, contract staffing, executive search or another service and contacts the agency with the requirements."],
      ["Bring candidates into the pipeline", "Applicants browse open roles or submit a résumé. The agency sources and screens candidates against the hiring brief."],
      ["Review the shortlist and interview", "The agency coordinates the transition from screening to shortlisted interviews, then follows through on offers and onboarding."],
    ],
    modules: [
      ["Employer services", "The site covers permanent hiring, contract and temporary staffing, executive search, recruitment process outsourcing, payroll and compliance, and HR advisory."],
      ["Jobs and candidates", "Public jobs and candidate guidance explain how to apply or submit a résumé for consideration."],
      ["Hiring pipeline", "The internal admin console supports agency-side management as candidates progress through sourcing, screening, interviews and offers."],
      ["Public resources and inquiries", "Case studies, articles, FAQs and service inquiries provide a starting point for employers and candidates."],
    ],
    approach: "I built a public entry point for employers and applicants alongside a separate agency console. The public service structure follows how clients buy recruiting help. The internal side follows how candidates move through the pipeline.",
    example: "An employer requests help filling a permanent role. The agency clarifies the brief, reviews applications, prepares a shortlist and coordinates interviews through to an offer.",
  },
  upward: {
    context: "A career-coaching client may need several kinds of help at once, from positioning and application strategy to interview practice. Upward presents the services as a sequence with clear entry points.",
    workflow: [
      ["Start with discovery", "Book a consultation, discuss the client’s background and target role, and determine where preparation or outreach needs attention."],
      ["Improve the candidate’s materials", "Work on résumé and LinkedIn positioning before applying for roles that match the plan."],
      ["Prepare and apply", "Use mock interviews, interview coaching, targeted applications and recruiter outreach to put the strategy into practice."],
      ["Navigate interviews and offers", "Follow the programme’s interview and offer stages, with coaching that covers the progression toward placement."],
    ],
    modules: [
      ["Programme timeline", "The website breaks the process into discovery, profile optimization, interview preparation, applications and offers."],
      ["Coaching and positioning", "Service pages explain career coaching, résumé writing, LinkedIn optimization and interview preparation."],
      ["Search strategy and booking", "Job-search strategy, recruiter outreach, FAQs and consultation calls help prospects choose how to start."],
    ],
    approach: "I structured the site around the coaching journey and kept the consultation action visible. The programme timeline explains what happens after the first call and the service pages explain each area of support.",
    example: "A software engineer books a consultation, identifies a target role, updates their profile and begins focused applications after practising interviews with a coach.",
  },
  eventerp: {
    context: "An event studio needs a workspace for operational and financial work behind the public website. The team prepares proposals, issues invoices and keeps client and event work in view during planning.",
    workflow: [
      ["Scope the event", "Create or select the customer and record the event in the bookings workspace. Keep contact and tax details available for commercial documents."],
      ["Prepare a quotation", "Use catalog entries to prepare the quotation, review GST and generate a PDF for the client."],
      ["Handle invoicing and ongoing work", "Issue an invoice, record payments and review the balance. Use reports to review activity across engagements."],
    ],
    modules: [
      ["Event operations", "The client’s internal workspace supports event management behind the public Empire Event site."],
      ["Quotations", "The quotation workflow supports preparing and reviewing the commercial proposal for a client engagement."],
      ["Invoicing and API", "Invoicing is part of the same back-office project. The billing and payments views support recording collections and reviewing amounts due. Reporting brings together activity across events and finance."],
    ],
    approach: "I built the ERP as a React application backed by an ASP.NET Core API and PostgreSQL. The server separates CRM, bookings, billing, payments, documents and reporting into modules. It uses a double-entry ledger for financial records and renders A4 quotation and invoice PDFs with Playwright.",
    example: "A couple enquires about a destination wedding. The studio gathers the event requirements, prepares a quotation and uses the internal system as the event moves into planning and billing.",
  },
  "empire-event": {
    context: "An event studio needs to show its range and help a visitor decide whether it is the right team for their event. The visitor might be researching a wedding, a corporate production or an exhibition.",
    workflow: [
      ["Find a service", "Review the studio’s wedding, corporate, expo, production and related services to find the right starting point."],
      ["Look at completed work", "Browse the portfolio and reviews to see the event types the studio has worked on and how it presents past projects."],
      ["Contact the studio", "Use the event-planning inquiry or phone contact to discuss the date, scope and location with the team."],
    ],
    modules: [
      ["Service navigation", "Wedding planning, destination weddings, corporate events, exhibitions, artist management, marketing and production have distinct entries."],
      ["Portfolio and reviews", "The site uses event projects and feedback to give visitors context beyond the service descriptions."],
      ["Planning inquiries", "Event-planning and contact actions connect interested visitors with the studio. The event ERP is the companion project for internal operations."],
    ],
    approach: "I built the studio’s public experience around services, proof of work and contact. The broader project includes an API and a separate event ERP for the team’s internal operations.",
    example: "A company planning an awards event reviews the corporate service and related work, then contacts the studio with the event date and production requirements.",
  },
  "martins-tavern": {
    context: "A restaurant website needs to answer practical guest questions while giving visitors a sense of the place. For Martin’s Tavern, that includes both dining information and the history of the Georgetown restaurant.",
    workflow: [
      ["Plan the visit", "Review menus, opening hours and location before choosing when to visit."],
      ["Reserve a regular table", "Follow the reservation link to the restaurant’s Resy booking flow."],
      ["Explore private events or history", "Review private dining options for a celebration or business occasion, or explore the restaurant history and gallery before visiting."],
    ],
    modules: [
      ["Digital menus", "Menu sections cover lunch and brunch, dinner, wine and beer, cocktails, dessert and champagne."],
      ["Reservations and visit information", "The site provides a reservation link along with location and hours."],
      ["Private events", "Dedicated information covers private breakfasts, celebrations and corporate dinners."],
      ["History and gallery", "The site tells the family restaurant’s story, including its notable booths and milestones, with a gallery that shows the venue and food."],
    ],
    approach: "I designed the site so menus and reservations are easy to find, with dedicated space for the restaurant’s history and private-event information. The reservation action leads to the restaurant’s booking service.",
    example: "A guest compares dinner and brunch menus, checks the hours and opens Resy to book. Someone planning a corporate dinner can go to Private Events instead.",
  },
  nassif: {
    context: "The anniversary microsite marked 50 years of an electrical contracting business. It needed to explain what the company does today while putting its history and milestones in context.",
    workflow: [
      ["Understand the company", "The anniversary homepage presented the brand, its service area and the context for the 50-year milestone."],
      ["Explore services and history", "Visitors could review service information or follow the company story and milestone sections."],
      ["Find the right contact", "Service-request and contact actions gave prospective customers a path to the business after browsing."],
    ],
    modules: [
      ["Anniversary homepage", "The lead design combined the anniversary identity with a summary of the company’s electrical contracting work."],
      ["Story and milestones", "Company story and journey sections presented the history as part of the current brand experience."],
      ["Services and contact", "Visitors had distinct paths to review services, request help or find business contact information."],
    ],
    approach: "I built the anniversary site around company history and practical service discovery. The portfolio uses the original storefront image from Brighton Solution to preserve how the site looked while it was available.",
    example: "A visitor read the contractor’s background, checked the available services and used the service request path to ask about an electrical job.",
  },
} satisfies Record<string, CaseStudy>;

export type ProjectSlug = keyof typeof caseStudies;
