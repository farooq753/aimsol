#!/usr/bin/env python3
"""Generate the static AIM Solution HTML pages."""

from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

IMAGES = {
    "hero": ("images/hero-vestibule.png", "Illustrative unbranded ATM vestibule in navy and corporate blue"),
    "lobby": ("images/bank-lobby.jpg", "Illustrative modern bank lobby with an ATM wall"),
    "maintenance": ("images/atm-maintenance.jpg", "Illustrative close view of ATM hardware being serviced"),
    "sales": ("images/atm-sales.jpg", "Illustrative row of unbranded ATM machines prepared for supply"),
    "renovation": ("images/atm-renovation.jpg", "Illustrative ATM booth interior during renovation works"),
    "cash": ("images/cash-handling.jpg", "Illustrative cash counting machines on a bank counter"),
    "booth": ("images/atm-booth.jpg", "Illustrative exterior of an unbranded ATM booth"),
    "installation": ("images/atm-installation.jpg", "Illustrative ATM installation in a prepared booth"),
    "site": ("images/site-development.jpg", "Illustrative finished ATM room with services infrastructure"),
}
CAPTION = "Illustrative image. Not a photograph of an AIM Solution project or company premises."
SITE_DESCRIPTION = (
    "AIM Solution provides ATM maintenance, equipment supply, site renovation, and cash handling "
    "solutions for banks, financial institutions, ATM operators, and corporate clients."
)

SERVICES = [
    {
        "slug": "atm-maintenance",
        "title": "ATM Maintenance Services",
        "short": "ATM Maintenance",
        "summary": "Preventive and corrective maintenance, repair, installation, relocation, and technical support for ATM fleets.",
        "hero": "Keep ATM networks available with structured technical maintenance.",
        "image": "maintenance",
        "intro": [
            "ATM Maintenance & Technical Services cover the practical work required to keep machines available, secure, and ready for customer use.",
            "AIM Solution supports banks, financial institutions, ATM operators, and corporate clients with inspection, repair, hardware replacement, installation, relocation, and ongoing technical support.",
        ],
        "capabilities": [
            ("Preventive Maintenance", "Scheduled inspection and servicing intended to reduce avoidable faults and keep machines in working order."),
            ("Corrective Maintenance", "Response work after a fault is reported, focused on restoring the machine to a usable condition."),
            ("ATM Repair", "Repair of mechanical, electrical, and operational faults identified during inspection or a service call."),
            ("Technical Troubleshooting", "Structured diagnosis of hardware, connectivity, and machine-behaviour issues before parts are replaced."),
            ("Hardware Replacement", "Replacement of failed or worn components with suitable ATM hardware and spare parts."),
            ("ATM Installation", "Physical installation and commissioning of machines at prepared ATM sites."),
            ("ATM Relocation", "Careful decommissioning, movement, and reinstallation of machines when a site changes."),
            ("Technical Support", "Ongoing technical assistance for operators who need a clear point of contact for ATM issues."),
        ],
        "benefits": [
            "A single service path covering inspection, repair, and support.",
            "Work planned around site access and operational requirements.",
            "Clear distinction between preventive care and corrective repair.",
            "Support that can sit alongside supply, renovation, and cash equipment needs.",
        ],
    },
    {
        "slug": "atm-sales-supply",
        "title": "ATM Sales & Supply",
        "short": "ATM Sales & Supply",
        "summary": "New and refurbished ATM machines, hardware, spare parts, procurement, deployment, and upgrades.",
        "hero": "Source, prepare, and deploy ATM equipment for banking operations.",
        "image": "sales",
        "intro": [
            "ATM Machines Sales & Supply covers equipment selection, procurement, and handover for organisations that need machines, hardware, or spare parts.",
            "AIM Solution can support new machines, refurbished machines, ATM hardware, spare parts, equipment procurement, installation and deployment, and ATM upgrades.",
        ],
        "capabilities": [
            ("New ATM Machines", "Supply of new ATM machines matched to the intended site and operating requirements."),
            ("Refurbished ATM Machines", "Supply of refurbished machines where a prepared, previously used unit is the appropriate option."),
            ("ATM Hardware", "Hardware associated with ATM operation, including components required for installation or replacement."),
            ("ATM Spare Parts", "Spare parts to support maintenance programmes and keep machines serviceable."),
            ("Equipment Procurement", "Procurement support that gathers the machines, hardware, and parts required for a project."),
            ("Installation & Deployment", "Delivery, installation, and deployment of supplied equipment at the client site."),
            ("ATM Upgrades", "Upgrade work that refreshes existing machines or supporting hardware where replacement is not required."),
        ],
        "benefits": [
            "Equipment supply connected to installation and later maintenance.",
            "Options for new, refurbished, upgrade, and spare-part requirements.",
            "Procurement organised around the site and the operating brief.",
            "A quote path for machines, parts, or a combined supply-and-deploy request.",
        ],
    },
    {
        "slug": "atm-site-renovation",
        "title": "ATM Site Renovation",
        "short": "ATM Site Renovation",
        "summary": "Booth renovation, bank site works, civil, electrical, lighting, air conditioning, and security infrastructure.",
        "hero": "Prepare and renew ATM sites so machines can operate in a finished environment.",
        "image": "renovation",
        "intro": [
            "ATM Site Renovation & Development covers the physical setting of an ATM: the booth, the bank site, and the services that make the location usable.",
            "AIM Solution supports ATM booth renovation, bank site renovation, civil works, interior and exterior development, flooring and ceiling, electrical works, lighting, air conditioning, CCTV and security infrastructure, and complete ATM site development.",
        ],
        "capabilities": [
            ("ATM Booth Renovation", "Renewal of booth finishes, layout, and presentation so the ATM setting is fit for public use."),
            ("Bank Site Renovation", "Renovation work on bank sites that host ATM or related customer-facing equipment."),
            ("Civil Works", "Civil preparation required before finishes, services, and equipment installation can proceed."),
            ("Interior & Exterior Development", "Interior and exterior development of the ATM setting, including presentation and access."),
            ("Flooring & Ceiling", "Flooring and ceiling works that complete the enclosed ATM environment."),
            ("Electrical Works", "Electrical works required to power machines, lighting, and supporting site systems."),
            ("Lighting Installation", "Lighting installation for booths, ATM rooms, and related customer areas."),
            ("Air Conditioning", "Air conditioning provision to support equipment and a usable site environment."),
            ("CCTV & Security Infrastructure", "CCTV and security infrastructure associated with ATM site protection."),
            ("Complete ATM Site Development", "Coordinated development of a complete ATM site, from preparation through finished handover."),
        ],
        "benefits": [
            "Site works planned around the machine, access, and customer environment.",
            "Renovation and complete site development available as distinct scopes.",
            "Services, lighting, climate, and security treated as part of the site, not afterthoughts.",
            "A practical route from inspection to a finished ATM location.",
        ],
    },
    {
        "slug": "cash-handling-machines",
        "title": "Cash Handling Machines",
        "short": "Cash Handling Machines",
        "summary": "Counting, sorting, detection, authentication, cash processing, and related installation and maintenance.",
        "hero": "Equip cash operations with counting, sorting, detection, and processing machines.",
        "image": "cash",
        "intro": [
            "Cash Handling Machines & Equipment support organisations that count, sort, detect, authenticate, and process currency.",
            "AIM Solution supplies and supports cash counting machines, banknote sorting machines, currency detection machines, cash processing equipment, currency authentication machines, cash management equipment, and installation and maintenance.",
        ],
        "capabilities": [
            ("Cash Counting Machines", "Machines used to count banknotes in banking, cash office, and corporate cash environments."),
            ("Banknote Sorting Machines", "Sorting machines that separate notes according to the operating process of the cash team."),
            ("Currency Detection Machines", "Detection equipment used as part of a controlled cash-checking process."),
            ("Cash Processing Equipment", "Equipment that supports higher-volume cash processing workflows."),
            ("Currency Authentication Machines", "Authentication machines used to support checks on the genuineness of currency."),
            ("Cash Management Equipment", "Related cash management equipment that supports organised cash operations."),
            ("Installation & Maintenance", "Installation and maintenance of cash handling machines after supply."),
        ],
        "benefits": [
            "Cash equipment considered together with installation and later maintenance.",
            "Coverage from counting and sorting through detection and authentication.",
            "Support for banks, cash management businesses, and corporate cash operations.",
            "A quote path for equipment only, or for supply with installation.",
        ],
    },
    {
        "slug": "mobile-assembling-unit",
        "title": "Mobile Assembling Unit",
        "short": "Mobile Assembling Unit",
        "summary": "Service details are forthcoming. This page is a labeled placeholder until the service information is supplied.",
        "hero": "Service details are forthcoming.",
        "image": "installation",
        "forthcoming": True,
        "intro": [
            "Mobile Assembling Unit has been added to the AIM Solution website. The service details have not been supplied yet.",
            "This page is a labeled placeholder. It does not list capabilities, locations, clients, response times, certifications, or project claims. The page will be updated when those details are provided.",
        ],
        "capabilities": [],
        "benefits": [],
    },
]

WHY = [
    ("Comprehensive ATM Solutions", "Maintenance, equipment supply, site renovation, and cash handling can be discussed as one coordinated requirement."),
    ("Professional Technical Services", "Technical work is organised around inspection, diagnosis, repair, installation, and support."),
    ("Quality-Focused Execution", "Each engagement is planned so the finished site, machine, or equipment handover can be inspected against the agreed scope."),
    ("Reliable Maintenance Support", "Preventive and corrective maintenance give operators a defined path for keeping machines in service."),
    ("Customized Business Solutions", "The service mix can follow the client brief, whether the need is a single machine, a site, or cash equipment."),
    ("Customer-Oriented Service", "Requirements are confirmed first, then inspection, planning, execution, and support follow in a clear sequence."),
]
INDUSTRIES = [
    ("Commercial Banks", "ATM maintenance, machine supply, booth and branch-site work, and cash handling equipment for commercial banking operations."),
    ("Financial Institutions", "Support for financial institutions that operate customer-facing machines, cash offices, or related infrastructure."),
    ("ATM Operators", "Maintenance, relocation, hardware, and site support for organisations that operate ATM fleets."),
    ("Banking Technology Companies", "Equipment, installation, and site coordination for technology companies working with banking infrastructure."),
    ("Corporate Organizations", "Cash handling machines and related installation or maintenance for corporate cash environments."),
    ("Cash Management Businesses", "Counting, sorting, detection, authentication, and processing equipment for cash management operations."),
]
EXPERTISE = [
    ("ATM Infrastructure", "Understanding the machine, the site, and the supporting services that keep an ATM location operational.", "hero"),
    ("Technical Maintenance", "Preventive care, corrective repair, troubleshooting, hardware replacement, and technical support.", "maintenance"),
    ("Equipment Supply", "New and refurbished machines, hardware, spare parts, procurement, deployment, and upgrades.", "sales"),
    ("Site Development", "Booth and bank-site renovation, civil and finishing works, electrical services, lighting, climate, and security infrastructure.", "renovation"),
    ("Cash Handling Technology", "Counting, sorting, detection, authentication, processing, and cash management equipment.", "cash"),
    ("Project Execution", "A working sequence from requirements and site inspection through planning, execution, quality inspection, and support.", "site"),
]
PROCESS = [
    ("Understand Client Requirements", "Confirm the service need, operating context, and the result the client wants from the engagement."),
    ("Site Inspection & Assessment", "Review the machine, booth, bank site, or cash environment before work is planned."),
    ("Planning & Execution", "Agree the scope, then carry out maintenance, supply, renovation, or equipment installation."),
    ("Quality Inspection & Support", "Inspect the completed work and remain available for follow-up technical support."),
]
VALUES = [
    ("Clarity", "Scopes, constraints, and next steps are stated plainly so clients know what is being delivered."),
    ("Care in Execution", "Machines, sites, and cash equipment are handled as operational assets, not generic installations."),
    ("Accountability", "Work is inspected against the agreed brief, and support remains part of the service conversation."),
    ("Respect for the Client Environment", "Banks, operators, and corporate sites have access, security, and continuity requirements that shape how work is planned."),
]
PROJECTS = [
    {
        "slug": "placeholder-atm-installation",
        "title": "Placeholder: ATM Installation",
        "category": "ATM Installation",
        "image": "installation",
        "summary": "Placeholder gallery item for ATM installation. Real project information has not been supplied.",
        "scope": [
            "Illustrative category: ATM installation",
            "Related service: ATM Maintenance and ATM Sales & Supply",
            "Status: awaiting real project information",
        ],
    },
    {
        "slug": "placeholder-atm-maintenance",
        "title": "Placeholder: ATM Maintenance",
        "category": "ATM Maintenance",
        "image": "maintenance",
        "summary": "Placeholder gallery item for ATM maintenance. Real project information has not been supplied.",
        "scope": [
            "Illustrative category: ATM maintenance",
            "Related service: ATM Maintenance Services",
            "Status: awaiting real project information",
        ],
    },
    {
        "slug": "placeholder-atm-booth-renovation",
        "title": "Placeholder: ATM Booth Renovation",
        "category": "ATM Booth Renovation",
        "image": "booth",
        "summary": "Placeholder gallery item for ATM booth renovation. Real project information has not been supplied.",
        "scope": [
            "Illustrative category: ATM booth renovation",
            "Related service: ATM Site Renovation",
            "Status: awaiting real project information",
        ],
    },
    {
        "slug": "placeholder-banking-site-development",
        "title": "Placeholder: Banking Site Development",
        "category": "Banking Site Development",
        "image": "site",
        "summary": "Placeholder gallery item for banking site development. Real project information has not been supplied.",
        "scope": [
            "Illustrative category: banking site development",
            "Related service: ATM Site Renovation",
            "Status: awaiting real project information",
        ],
    },
    {
        "slug": "placeholder-cash-handling-installation",
        "title": "Placeholder: Cash Handling Machine Installation",
        "category": "Cash Handling Machine Installation",
        "image": "cash",
        "summary": "Placeholder gallery item for cash handling machine installation. Real project information has not been supplied.",
        "scope": [
            "Illustrative category: cash handling machine installation",
            "Related service: Cash Handling Machines",
            "Status: awaiting real project information",
        ],
    },
]
CATEGORIES = ["All", "ATM Installation", "ATM Maintenance", "ATM Booth Renovation", "Banking Site Development", "Cash Handling Machine Installation"]
QUOTE_SERVICES = ["ATM Maintenance", "ATM Sales & Supply", "ATM Site Renovation", "Cash Handling Machines", "Mobile Assembling Unit", "Other Services"]
SERVICE_NAMES = ", ".join(service["short"] for service in SERVICES)


def href(depth, path):
    prefix = "../" * depth
    return prefix + path


def figure(depth, key, extra_class="", caption=True):
    src, alt = IMAGES[key]
    caption_html = f"<figcaption>{CAPTION}</figcaption>" if caption else ""
    return (
        f'<figure class="figure {extra_class}">'
        f'<div class="figure-frame"><img src="{href(depth, src)}" alt="{escape(alt)}"></div>'
        f"{caption_html}</figure>"
    )


def button(depth, path, label, variant="primary"):
    return f'<a class="btn btn-{variant}" href="{href(depth, path)}">{escape(label)}</a>'


def hero(depth, eyebrow, title, description, image, primary=None, secondary=None):
    actions = ""
    if primary or secondary:
        bits = []
        if primary:
            bits.append(button(depth, primary[0], primary[1], "primary"))
        if secondary:
            bits.append(button(depth, secondary[0], secondary[1], "secondary"))
        actions = f'<div class="hero-actions">{"".join(bits)}</div>'
    return f"""
    <section class="hero">
      <div class="hero-grid"></div>
      <div class="wrap hero-inner">
        <div>
          <p class="eyebrow">{escape(eyebrow)}</p>
          <h1>{escape(title)}</h1>
          <p class="lead">{escape(description)}</p>
          {actions}
        </div>
        {figure(depth, image)}
      </div>
    </section>
    """


def cta(depth, title="Let's Build Better Banking Infrastructure Together.", description="Partner with AIM Solution for professional ATM services, equipment supply, and banking infrastructure solutions.", path="contact/index.html", label="Contact Our Team"):
    return f"""
    <section class="cta-band">
      <div class="wrap">
        <div>
          <h2>{escape(title)}</h2>
          <p>{escape(description)}</p>
        </div>
        {button(depth, path, label, "light")}
      </div>
    </section>
    """


def cards(items, extra_class=""):
    html = []
    for title, description in items:
        html.append(
            f'<article class="card {extra_class}"><h3>{escape(title)}</h3><p>{escape(description)}</p></article>'
        )
    return "".join(html)


def service_cards(depth):
    icons = ["Wrench", "Supply", "Site", "Cash", "Unit"]
    html = []
    for index, service in enumerate(SERVICES):
        src, alt = IMAGES[service["image"]]
        html.append(
            f"""
            <article class="service-card">
              {figure(depth, service["image"])}
              <div class="card-body">
                <div class="icon-badge" aria-hidden="true">{icons[index][0]}</div>
                <h3>{escape(service["short"])}</h3>
                <p>{escape(service["summary"])}</p>
                <a class="text-link" href="{href(depth, "services/" + service["slug"] + "/index.html")}">Learn More</a>
              </div>
            </article>
            """
        )
    return "".join(html)


def project_gallery(depth):
    filters = "".join(
        f'<button type="button" role="tab" data-filter="{escape(category)}" aria-selected="{"true" if category == "All" else "false"}" class="{"is-active" if category == "All" else ""}">{escape(category)}</button>'
        for category in CATEGORIES
    )
    cards_html = []
    for project in PROJECTS:
        cards_html.append(
            f"""
            <article class="project-card" data-category="{escape(project["category"])}">
              {figure(depth, project["image"])}
              <div class="card-body">
                <p class="eyebrow">{escape(project["category"])}</p>
                <h3>{escape(project["title"])}</h3>
                <p>{escape(project["summary"])}</p>
                <a class="text-link" href="{href(depth, "projects/" + project["slug"] + "/index.html")}">View placeholder details</a>
              </div>
            </article>
            """
        )
    return f"""
    <div class="filters" data-filters role="tablist" aria-label="Project categories">{filters}</div>
    <p class="lead-copy" data-empty hidden>No placeholder projects are listed in this category yet.</p>
    <div class="grid-3">{"".join(cards_html)}</div>
    """


def contact_details():
    items = [
        ("@", "Business email", "Email to be confirmed"),
        ("P", "Phone number", "Phone number to be confirmed"),
        ("A", "Office address", "Office address to be confirmed"),
        ("S", "Social media", "Social profiles to be confirmed"),
    ]
    return '<div class="info-list">' + "".join(
        f'<div class="info-card"><span class="icon-badge" aria-hidden="true">{mark}</span><div><strong>{label}</strong><span class="muted">{value}</span></div></div>'
        for mark, label, value in items
    ) + "</div>"


def field(name, label, kind="input", options=None):
    error = f'<p class="field-error" data-error-for="{name}" id="{name}-error"></p>'
    if kind == "textarea":
        control = f'<textarea id="{name}" name="{name}" aria-describedby="{name}-error"></textarea>'
    elif kind == "select":
        opts = '<option value="">Select a service</option>' + "".join(
            f'<option value="{escape(option)}">{escape(option)}</option>' for option in options
        )
        control = f'<select id="{name}" name="{name}" aria-describedby="{name}-error">{opts}</select>'
    else:
        control = f'<input id="{name}" name="{name}" type="{kind}" aria-describedby="{name}-error">'
    return f"<div><label for=\"{name}\">{escape(label)}</label>{control}{error}</div>"


def header(depth, current):
    def link(path, label):
        active = " is-active" if current == path else ""
        return f'<a class="{active.strip()}" href="{href(depth, path)}">{escape(label)}</a>'

    service_links = '<a href="' + href(depth, "services/index.html") + '">All Services</a>' + "".join(
        f'<a href="{href(depth, "services/" + service["slug"] + "/index.html")}">{escape(service["short"])}</a>'
        for service in SERVICES
    )
    services_active = " is-active" if current.startswith("services/") else ""
    return f"""
    <header class="site-header">
      <div class="wrap header-bar">
        <a class="wordmark" href="{href(depth, "index.html")}">AIM Solution</a>
        <nav class="desktop-nav" aria-label="Primary">
          {link("index.html", "Home")}
          {link("about/index.html", "About Us")}
          <div class="nav-drop">
            <button type="button" class="{services_active.strip()}" aria-expanded="false" aria-controls="services-menu">Services</button>
            <div class="nav-drop-menu" id="services-menu">{service_links}</div>
          </div>
          {link("industries/index.html", "Industries")}
          {link("projects/index.html", "Projects")}
          {link("contact/index.html", "Contact Us")}
          <a class="quote-link" href="{href(depth, "request-a-quote/index.html")}">Request a Quote</a>
        </nav>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">
          <span class="sr-only">Open menu</span>☰
        </button>
      </div>
      <div class="mobile-nav wrap" id="mobile-nav">
        <nav aria-label="Mobile">
          <a href="{href(depth, "index.html")}">Home</a>
          <a href="{href(depth, "about/index.html")}">About Us</a>
          <div class="mobile-group">
            <p>Services</p>
            {service_links}
          </div>
          <a href="{href(depth, "industries/index.html")}">Industries</a>
          <a href="{href(depth, "projects/index.html")}">Projects</a>
          <a href="{href(depth, "contact/index.html")}">Contact Us</a>
          <a class="quote-link" href="{href(depth, "request-a-quote/index.html")}">Request a Quote</a>
        </nav>
      </div>
    </header>
    """


def breadcrumbs(depth, crumbs):
    if not crumbs:
        return ""
    items = [f'<li><a href="{href(depth, "index.html")}">Home</a></li>']
    for index, (path, label) in enumerate(crumbs):
        if index == len(crumbs) - 1:
            items.append(f'<li><span aria-hidden="true">/</span> <span class="current">{escape(label)}</span></li>')
        else:
            items.append(f'<li><span aria-hidden="true">/</span> <a href="{href(depth, path)}">{escape(label)}</a></li>')
    return f'<nav class="breadcrumbs" aria-label="Breadcrumb"><ol class="wrap">{"".join(items)}</ol></nav>'


def footer(depth):
    quick = [
        ("index.html", "Home"),
        ("about/index.html", "About Us"),
        ("services/index.html", "Services"),
        ("industries/index.html", "Industries"),
        ("projects/index.html", "Projects"),
        ("expertise/index.html", "Our Expertise"),
        ("contact/index.html", "Contact Us"),
        ("request-a-quote/index.html", "Request a Quote"),
    ]
    quick_html = "".join(f'<li><a href="{href(depth, path)}">{label}</a></li>' for path, label in quick)
    service_html = "".join(
        f'<li><a href="{href(depth, "services/" + service["slug"] + "/index.html")}">{escape(service["short"])}</a></li>'
        for service in SERVICES
    )
    return f"""
    <footer class="site-footer">
      <div class="wrap footer-grid">
        <div>
          <p class="wordmark">AIM Solution</p>
          <p class="footer-note">{escape(SITE_DESCRIPTION)}</p>
          <p class="footer-small">Photography on this website is illustrative and is not presented as completed AIM Solution projects or company premises.</p>
        </div>
        <div><h2>Quick links</h2><ul>{quick_html}</ul></div>
        <div><h2>Services</h2><ul>{service_html}</ul></div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>Email to be confirmed</li>
            <li>Phone number to be confirmed</li>
            <li>Office address to be confirmed</li>
          </ul>
          <div class="footer-social">
            <span class="social-mark" aria-hidden="true">S</span>
            <p>Social profiles to be confirmed</p>
          </div>
        </div>
      </div>
      <div class="copyright"><p class="wrap">© <span data-year>2026</span> AIM Solution. All rights reserved.</p></div>
    </footer>
    """


def page(path, depth, title, description, current, body, crumbs=None, noindex=False):
    robots = '<meta name="robots" content="noindex, nofollow">' if noindex else '<meta name="robots" content="index, follow">'
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)}</title>
  <meta name="description" content="{escape(description)}">
  {robots}
  <meta property="og:title" content="{escape(title)}">
  <meta property="og:description" content="{escape(description)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="{href(depth, "images/hero-vestibule.png")}">
  <link rel="icon" href="{href(depth, "favicon.ico")}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{href(depth, "css/styles.css")}">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  {header(depth, current)}
  {breadcrumbs(depth, crumbs or [])}
  <main id="main-content" class="page-fade">
    {body}
  </main>
  {footer(depth)}
  <button class="back-to-top" type="button"><span class="sr-only">Back to top</span>↑</button>
  <script src="{href(depth, "js/site.js")}"></script>
</body>
</html>
"""
    target = ROOT / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html, encoding="utf-8")


def write_pages():
    home = f"""
    {hero(0, "AIM Solution", "Powering Banking Infrastructure with Reliable ATM Solutions", "Delivering professional ATM maintenance, equipment supply, site renovation, and advanced cash handling solutions for modern financial institutions.", "hero", ("services/index.html", "Explore Our Services"), ("contact/index.html", "Get in Touch"))}
    <section class="section section-white"><div class="wrap split">
      <div class="reveal">
        <p class="eyebrow">Company introduction</p>
        <h2>Building Reliable Banking Infrastructure</h2>
        <p class="lead-copy">AIM Solution works with banks, financial institutions, ATM operators, and corporate clients on ATM maintenance, machine sales and supply, ATM site renovation, and cash handling equipment.</p>
        <p class="lead-copy">The work is organised around a clear brief: understand the requirement, inspect the site, plan and execute, then inspect quality and provide support.</p>
        <div class="hero-actions">{button(0, "about/index.html", "About AIM Solution", "outline")}</div>
      </div>
      {figure(0, "lobby")}
    </div></section>
    <section class="section section-mist"><div class="wrap">
      <div class="reveal"><h2>Core services</h2><p class="lead-copy">The service pages cover ATM maintenance, equipment supply, site renovation, cash handling machines, and Mobile Assembling Unit. Details for Mobile Assembling Unit are forthcoming.</p></div>
      <div class="grid-2">{service_cards(0)}</div>
    </div></section>
    <section class="section section-navy"><div class="wrap"><h2>Why Choose AIM Solution</h2><div class="grid-3">{cards(WHY)}</div></div></section>
    <section class="section section-white"><div class="wrap">
      <div class="section-head"><div><h2>Industries we serve</h2><p class="lead-copy">Services are shaped for organisations that operate ATMs, banking sites, or cash environments.</p></div>{button(0, "industries/index.html", "View industries", "outline")}</div>
      <div class="grid-3">{cards(INDUSTRIES, "card-plain")}</div>
    </div></section>
    <section class="section section-mist"><div class="wrap">
      <div class="section-head"><div><h2>Our expertise</h2><p class="lead-copy">Capability across infrastructure, maintenance, supply, site development, cash technology, and project execution.</p></div>{button(0, "expertise/index.html", "Explore expertise", "outline")}</div>
      <div class="grid-3">{cards([(title, description) for title, description, _image in EXPERTISE])}</div>
    </div></section>
    <section class="section section-white"><div class="wrap">
      <h2>Projects and portfolio</h2>
      <p class="lead-copy">Real project information has not been supplied. The gallery below uses clearly labelled placeholders for the categories AIM Solution will present once project details are available.</p>
      {project_gallery(0)}
      <div class="hero-actions">{button(0, "projects/index.html", "View all placeholders", "outline")}</div>
    </div></section>
    <section class="section section-navy"><div class="wrap"><h2>Work process</h2><div class="grid-4">{"".join(f'<article class="card"><p class="eyebrow">0{index}</p><h3>{escape(title)}</h3><p>{escape(description)}</p></article>' for index, (title, description) in enumerate(PROCESS, start=1))}</div></div></section>
    {cta(0)}
    """
    page("index.html", 0, "AIM Solution", "Powering banking infrastructure with reliable ATM maintenance, equipment supply, site renovation, and cash handling solutions.", "index.html", home)

    about = f"""
    {hero(1, "About Us", "About AIM Solution", "A corporate service provider for ATM infrastructure, technical maintenance, equipment supply, site renovation, and cash handling equipment.", "lobby", ("request-a-quote/index.html", "Request a Quote"))}
    <section class="section section-white"><div class="wrap split">
      <div class="reveal"><h2>Company Overview</h2><p class="lead-copy">AIM Solution provides professional services for ATM maintenance, ATM machine sales and supply, ATM site renovation and development, and cash handling machines and equipment.</p><p class="lead-copy">The company serves banks, financial institutions, ATM operators, and corporate clients that need dependable banking infrastructure support.</p></div>
      <div class="reveal"><h2>Who We Are</h2><p class="lead-copy">AIM Solution is organised around practical delivery: technical service for machines, supply of equipment, preparation of ATM sites, and cash handling technology.</p><p class="lead-copy">This website describes the current service offer. It does not state a founding history, certifications, partnerships, or performance statistics, because those facts have not been supplied.</p></div>
    </div></section>
    <section class="section section-mist"><div class="wrap grid-2">
      <article class="card"><h2>Our Mission</h2><p class="lead-copy">To support modern financial operations with reliable ATM maintenance, equipment supply, site renovation, and cash handling solutions delivered with professional care.</p></article>
      <article class="card" style="background:#071b35;color:white"><h2>Our Vision</h2><p class="lead-copy" style="color:rgba(255,255,255,.8)">To be recognised as a trusted corporate partner for banking infrastructure, known for clear service, careful execution, and long-term client relationships.</p></article>
    </div></section>
    <section class="section section-white"><div class="wrap"><h2>Our Core Values</h2><div class="grid-2">{cards(VALUES)}</div></div></section>
    <section class="section section-mist"><div class="wrap"><h2>Our Expertise</h2><div class="grid-3">{cards([(title, description) for title, description, _ in EXPERTISE])}</div><div class="hero-actions">{button(1, "expertise/index.html", "View expertise", "outline")}</div></div></section>
    <section class="section section-white"><div class="wrap split">{figure(1, "site")}<div><h2>Our Commitment to Quality</h2><p class="lead-copy">Quality is treated as part of delivery: understand the requirement, inspect the site, plan the work, execute the agreed scope, and inspect the result before support continues.</p><h2 style="margin-top:2.5rem">Our Approach to Client Relationships</h2><p class="lead-copy">Client relationships begin with a clear brief. AIM Solution confirms requirements, explains the service path, and keeps communication focused on the machine, the site, or the cash equipment involved.</p></div></div></section>
    {cta(1)}
    """
    page("about/index.html", 1, "About AIM Solution | AIM Solution", "Learn how AIM Solution supports banking infrastructure through ATM maintenance, equipment supply, site renovation, and cash handling services.", "about/index.html", about, [("about/index.html", "About Us")])

    services_page = f"""
    {hero(1, "Services", "Our Services", "ATM maintenance, machine sales and supply, site renovation, cash handling equipment, and Mobile Assembling Unit. Details for Mobile Assembling Unit are forthcoming.", "hero", ("request-a-quote/index.html", "Request a Quote"))}
    <section class="section section-mist"><div class="wrap"><div class="grid-2">{service_cards(1)}</div></div></section>
    <section class="section section-white"><div class="wrap">
      <h2>How the services work together</h2>
      <p class="lead-copy">A machine may need supply and installation, a site may need renovation before commissioning, and cash operations may need counting or sorting equipment alongside ATM support. Mobile Assembling Unit is listed as a service page, and its details are forthcoming. AIM Solution can discuss the supplied service requirements together or as separate scopes.</p>
      <div class="grid-4">{"".join(f'<article class="card card-plain"><p class="eyebrow">0{index}</p><h3>{escape(title)}</h3><p>{escape(description)}</p></article>' for index, (title, description) in enumerate(PROCESS, start=1))}</div>
    </div></section>
    {cta(1, path="request-a-quote/index.html", label="Request a Quote")}
    """
    page("services/index.html", 1, "Our Services | AIM Solution", "Explore AIM Solution services for ATM maintenance, ATM sales and supply, ATM site renovation, cash handling machines, and Mobile Assembling Unit. Details for Mobile Assembling Unit are forthcoming.", "services/index.html", services_page, [("services/index.html", "Services")])

    for service in SERVICES:
        related = [item for item in SERVICES if item["slug"] != service["slug"]]
        related_html = "".join(
            f'<article class="card"><h3>{escape(item["short"])}</h3><p>{escape(item["summary"])}</p><div class="hero-actions">{button(2, "services/" + item["slug"] + "/index.html", "Learn More", "outline")}</div></article>'
            for item in related
        )
        if service.get("forthcoming"):
            detail = f"""
            <p class="badge">Forthcoming details</p>
            <h2>Placeholder explanation</h2>
            """
            extra = ""
        else:
            detail = "<h2>Service overview</h2>"
            extra = f"""
            <section class="section section-mist"><div class="wrap"><h2>Capabilities</h2><div class="grid-2">{cards(service["capabilities"])}</div></div></section>
            <section class="section section-navy"><div class="wrap"><h2>Benefits</h2><div class="grid-2">{"".join(f'<article class="card"><p>{escape(item)}</p></article>' for item in service["benefits"])}</div></div></section>
            """
        intros = "".join(f'<p class="lead-copy">{escape(paragraph)}</p>' for paragraph in service["intro"])
        body = f"""
        {hero(2, "Services", service["title"], service["hero"], service["image"], ("request-a-quote/index.html", "Request a Quote"), ("services/index.html", "All Services"))}
        <section class="section section-white"><div class="wrap split"><div class="reveal">{detail}{intros}</div>{figure(2, service["image"])}</div></section>
        {extra}
        <section class="section section-white"><div class="wrap"><h2>Related services</h2><div class="grid-2">{related_html}</div></div></section>
        {cta(2, "Request a quote for this service", "Share the service required, project location, and scope. The form will confirm the details on this website.", "request-a-quote/index.html", "Request a Quote")}
        """
        page(
            f"services/{service['slug']}/index.html",
            2,
            f"{service['title']} | AIM Solution",
            service["summary"] if not service.get("forthcoming") else "Mobile Assembling Unit page for AIM Solution. Service details are forthcoming and have not been supplied yet.",
            f"services/{service['slug']}/index.html",
            body,
            [("services/index.html", "Services"), (f"services/{service['slug']}/index.html", service["short"])],
        )

    industry_html = []
    for index, (title, description) in enumerate(INDUSTRIES):
        tone = "is-mist" if index % 2 == 0 else "is-navy"
        industry_html.append(
            f'<article class="industry-row {tone}"><h2>{escape(title)}</h2><div><p class="lead-copy">{escape(description)}</p><p class="related-line">Relevant services: {escape(SERVICE_NAMES)}.</p></div></article>'
        )
    industries = f"""
    {hero(1, "Industries", "Industries We Serve", "Service support for organisations that operate ATMs, banking sites, or cash handling environments.", "lobby", ("contact/index.html", "Contact Us"))}
    <section class="section section-white"><div class="wrap" style="display:grid;gap:1.5rem">{"".join(industry_html)}</div></section>
    {cta(1)}
    """
    page("industries/index.html", 1, "Industries We Serve | AIM Solution", "AIM Solution supports commercial banks, financial institutions, ATM operators, banking technology companies, corporate organizations, and cash management businesses.", "industries/index.html", industries, [("industries/index.html", "Industries")])

    projects = f"""
    {hero(1, "Projects", "Projects & Portfolio", "Placeholder projects are shown until real project information is provided. These entries are not completed AIM Solution case studies.", "booth", ("request-a-quote/index.html", "Request a Quote"))}
    <section class="section section-mist"><div class="wrap">
      <p class="lead-copy">Filter the gallery by ATM Installation, ATM Maintenance, ATM Booth Renovation, Banking Site Development, or Cash Handling Machine Installation.</p>
      {project_gallery(1)}
    </div></section>
    {cta(1, path="request-a-quote/index.html", label="Request a Quote")}
    """
    page("projects/index.html", 1, "Projects & Portfolio | AIM Solution", "Placeholder portfolio for AIM Solution project categories. Real project information has not been supplied.", "projects/index.html", projects, [("projects/index.html", "Projects")])

    for project in PROJECTS:
        others = [item for item in PROJECTS if item["slug"] != project["slug"]][:3]
        related_html = "".join(
            f'<article class="card"><p class="eyebrow">{escape(item["category"])}</p><h3>{escape(item["title"])}</h3><div class="hero-actions">{button(2, "projects/" + item["slug"] + "/index.html", "View placeholder", "outline")}</div></article>'
            for item in others
        )
        scope_html = "".join(f'<li class="card card-plain">{escape(item)}</li>' for item in project["scope"])
        body = f"""
        {hero(2, project["category"], project["title"], project["summary"], project["image"], ("request-a-quote/index.html", "Request a Quote"), ("projects/index.html", "Back to projects"))}
        <section class="section section-white"><div class="wrap split">
          <div>
            <h2>Placeholder overview</h2>
            <p class="lead-copy">This page is a placeholder. It does not describe a completed AIM Solution project, client, location, or outcome. It exists so the portfolio structure can be reviewed until real project information is provided.</p>
            <ul class="scope-list">{scope_html}</ul>
          </div>
          {figure(2, project["image"])}
        </div></section>
        <section class="section section-mist"><div class="wrap"><h2>Related placeholders</h2><div class="grid-3">{related_html}</div></div></section>
        {cta(2, path="request-a-quote/index.html", label="Request a Quote")}
        """
        page(
            f"projects/{project['slug']}/index.html",
            2,
            f"{project['title']} | AIM Solution",
            project["summary"],
            f"projects/{project['slug']}/index.html",
            body,
            [("projects/index.html", "Projects"), (f"projects/{project['slug']}/index.html", project["title"])],
            noindex=True,
        )

    expertise_rows = []
    for index, (title, description, image) in enumerate(EXPERTISE):
        reverse = " reverse" if index % 2 else ""
        expertise_rows.append(
            f'<article class="card expertise-row{reverse}"><div class="expertise-copy"><h2>{escape(title)}</h2><p class="lead-copy">{escape(description)}</p><p class="muted related-line">Related services: {escape(SERVICE_NAMES)}.</p></div>{figure(1, image)}</article>'
        )
    expertise = f"""
    {hero(1, "Expertise", "Our Expertise", "Capability across the ATM and cash infrastructure services AIM Solution provides.", "maintenance", ("services/index.html", "View services"))}
    <section class="section section-white"><div class="wrap" style="display:grid;gap:2rem">{"".join(expertise_rows)}</div></section>
    {cta(1)}
    """
    page("expertise/index.html", 1, "Our Expertise | AIM Solution", "AIM Solution expertise across ATM infrastructure, technical maintenance, equipment supply, site development, cash handling technology, and project execution.", "expertise/index.html", expertise, [("expertise/index.html", "Our Expertise")])

    contact = f"""
    {hero(1, "Contact", "Contact Us", "Use the form to share a requirement. Confirmed email, phone, address, map, and social details will be added when they are supplied.", "hero", ("request-a-quote/index.html", "Request a Quote"))}
    <section class="section section-mist"><div class="wrap contact-grid">
      <div>
        <h2>Contact Information</h2>
        <p class="lead-copy">The details below are labeled placeholders. No email address, telephone number, or office location has been invented.</p>
        {contact_details()}
        <div class="map-placeholder" role="img" aria-label="Map location to be confirmed">
          <div><h3>Google Maps</h3><p class="muted">Map location to be confirmed</p><p class="muted">A live map will be added when a confirmed office location is supplied.</p></div>
        </div>
      </div>
      <div>
        <h2>Contact Form</h2>
        <form class="form-card" id="contact-form" novalidate>
          <p class="form-note">No mailbox is connected yet. A successful submission is checked on this website and is not delivered to a real inbox.</p>
            <div class="hp" aria-hidden="true"><label for="contact-website">Website</label><input id="contact-website" name="website" tabindex="-1" autocomplete="off"></div>
          <div class="form-grid two">
            {field("name", "Full name")}
            {field("company", "Company name")}
            {field("email", "Email address", "email")}
            {field("phone", "Phone number")}
          </div>
          <div class="form-grid">{field("message", "Message", "textarea")}</div>
          <div class="hero-actions"><button class="btn btn-primary" type="submit" data-label="Send message">Send message</button></div>
          <p class="form-status" data-status hidden role="status"></p>
        </form>
      </div>
    </div></section>
    {cta(1, path="request-a-quote/index.html", label="Request a Quote")}
    """
    page("contact/index.html", 1, "Contact Us | AIM Solution", "Contact AIM Solution. Business email, phone number, office address, map location, and social profiles remain placeholders until confirmed details are supplied.", "contact/index.html", contact, [("contact/index.html", "Contact Us")])

    quote = f"""
    {hero(1, "Quote", "Request a Quote", "Tell us the service required, project location, and scope. The form checks the details on this website. No mailbox is connected yet.", "sales")}
    <section class="section section-mist"><div class="wrap quote-grid">
      <div>
        <h2>Quote request form</h2>
        <form class="form-card" id="quote-form" novalidate>
          <p class="form-note">No mailbox is connected yet. A successful submission is checked on this website and is not delivered to a real inbox.</p>
          <div class="hp" aria-hidden="true"><label for="quote-website">Website</label><input id="quote-website" name="website" tabindex="-1" autocomplete="off"></div>
          <div class="form-grid two">
            {field("fullName", "Full Name")}
            {field("companyName", "Company Name")}
            {field("email", "Email Address", "email")}
            {field("phone", "Phone Number")}
            {field("serviceRequired", "Service Required", "select", QUOTE_SERVICES)}
            {field("projectLocation", "Project Location")}
          </div>
          <div class="form-grid">{field("projectDetails", "Project Details", "textarea")}</div>
          <div class="form-grid">{field("additionalMessage", "Additional Message", "textarea")}</div>
          <div class="hero-actions"><button class="btn btn-primary" type="submit" data-label="Submit quote request">Submit quote request</button></div>
          <p class="form-status" data-status hidden role="status"></p>
        </form>
      </div>
      <aside><h2>Contact Information</h2>{contact_details()}</aside>
    </div></section>
    """
    page("request-a-quote/index.html", 1, "Request a Quote | AIM Solution", "Request a quote from AIM Solution for ATM maintenance, ATM sales and supply, ATM site renovation, cash handling machines, Mobile Assembling Unit, or other services.", "request-a-quote/index.html", quote, [("request-a-quote/index.html", "Request a Quote")])

    not_found = f"""
    <section class="section section-mist"><div class="wrap not-found">
      <p class="eyebrow">404</p>
      <h1>Page not found</h1>
      <p class="lead-copy">The page you requested is not available. Use the links below to continue through the AIM Solution website.</p>
      <div class="cta-actions">
        {button(0, "index.html", "Home", "primary")}
        {button(0, "services/index.html", "Services", "outline")}
        {button(0, "contact/index.html", "Contact Us", "outline")}
        {button(0, "request-a-quote/index.html", "Request a Quote", "outline")}
      </div>
    </div></section>
    """
    page("404.html", 0, "Page not found | AIM Solution", "The requested AIM Solution page could not be found.", "404.html", not_found, noindex=True)


if __name__ == "__main__":
    write_pages()
    print("Generated static pages")
