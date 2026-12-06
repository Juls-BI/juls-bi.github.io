/*
  All editable content lives here. To add a project, copy one object in PROJECTS,
  drop your screenshots in assets/img/projects/ and list them under "images".
  Each image needs "alt" (what the report shows) so screen reader users get the same insight.
*/
window.SITE = {
  links: {
    github: "https://github.com/Juls-BI",
    githubUser: "Juls-BI",
    blog: "https://data-tides.com",
    articles: "https://data-tides.com/blog/",
    email: "juliana@data-tides.com",
    linkedin: "https://www.linkedin.com/in/juliana-smith-citp/"
  },

  /* Repos shown in "Open source tools". Leave empty to show your most recently updated public repos. */
  pinnedRepos: [],

  /* Optional curated posts. Leave empty to hide the section. */
  featuredPosts: [
    {
      title: "AI Builds It, You Own It: A Model for Report Design in the Age of AI",
      summary: "AI can speed up report design, but you stay responsible for its decisions. This article introduces the DEPTH model for reviewing them.",
      url: "https://data-tides.com/2026/11/23/a-model-for-report-design-in-the-age-of-ai/"
    },
    {
      title: "Building Inclusive Fabric Apps: Who\u2019s Responsible?",
      summary: "Accessibility responsibility is moving from platforms to the people and AI agents who build Fabric Apps. It includes an Agent Skill that applies WCAG rules.",
      url: "https://data-tides.com/2026/11/02/building-inclusive-fabric-apps/"
    },
    {
      title: "Power BI Report CLI: What Changed for Accessibility?",
      summary: "Microsoft merged four Power BI report skills into one. This article checks whether the new routing still applies accessibility guidance when you edit a report.",
      url: "https://data-tides.com/2026/10/29/power-bi-report-cli-what-changed-for-accessibility/"
    },
    {
      title: "Tab Order in Power BI: Sorted by Position, Not Logic",
      summary: "The tab order button sorts visuals by their exact position, so small pixel differences can put elements in the wrong order and hurt accessibility.",
      url: "https://data-tides.com/2026/10/21/tab-order-in-power-bi-sorted-by-position-not-logic/"
    },
    {
      title: "Power BI Font Scaling Guide for New Canvas Sizes",
      summary: "Why text looks smaller on larger Power BI canvases, and how to scale fonts in proportion to the canvas height so reports stay readable.",
      url: "https://data-tides.com/2026/04/27/power-bi-font-scaling-guide/"
    },
    {
      title: "Power BI & European Accessibility Act Part 1: Implementing Alternative Text",
      summary: "How to write dynamic, insight-driven alt text in Power BI with DAX, and test it with a screen reader.",
      url: "https://data-tides.com/2026/04/16/power-bi-european-accessibility-act-part-1-implementing-alternative-text/"
    }
  ],

  /* AI, product design and real-world deployment. Shown in the "AI projects" section. */
  products: [
    {
      title: "PBIX A11y",
      summary: "A free, browser-based accessibility platform for Power BI reports and themes. It runs automated WCAG audits, generates alt text, simulates colour blindness and assesses cognitive load. Privacy-safe by design: nothing is uploaded or stored.",
      status: "Live and free",
      note: "Nominated for the Inclusive Awards 2026 (D&I Tech Initiative, UK).",
      tools: ["Lovable", "Copilot", "Power BI (PBIX, PBIR, PBIP)", "Relative Luminance and APCA contrast"],
      image: { src: "pbix-a11y", alt: "The PBIX A11y home page: a free, browser-based Power BI accessibility checker with buttons to run an audit or see what is checked, a privacy notice, and cards for featured articles and an Inclusion Awards 2026 nomination." },
      primary: { label: "Open PBIX A11y", url: "https://pbiaudits.com/" },
      links: [
        { label: "Inclusive Awards 2026 nomination", url: "https://inclusiveawards.co.uk/nominate/44843/" },
        { label: "Microsoft Fabric Community post", url: "https://community.fabric.microsoft.com/t5/Power-BI-Community-Blog/Turning-a-Real-World-Lesson-into-PBIX-A11y-for-Power-BI/bc-p/5176791#M7653" }
      ]
    },
    {
      title: "Galaxy Maths Quest",
      summary: "A free, child-safe, multilingual maths platform for neurodivergent learners. A calm, galaxy-themed, distraction-free design with quests for times tables, number bonding, fractions and data challenges.",
      status: "Live and free",
      note: "Available in English, Portuguese, Spanish and German, with dark and light modes.",
      tools: ["Lovable", "Copilot", "WCAG 2.1 AA"],
      image: { src: "galaxy-maths-quest", alt: "The Galaxy Maths Quest home page: a dark, space-themed screen with the title, a short welcome, buttons to create an account, log in or play as a guest, and a glowing golden rocket illustration." },
      primary: { label: "Visit Galaxy Maths Quest", url: "https://galaxyquestmath.com/" },
      links: []
    },
    {
      title: "STEM Demystified",
      summary: "A publicly accessible platform that shares real stories of women in STEM, aimed at children. It includes a 3D interactive globe of role model locations, ambassador showcases, and directories for schools and non-profits, with children's privacy as a core design constraint.",
      status: "Live and free",
      note: "Available in English, Spanish, Brazilian Portuguese and German. Built as a Progressive Web App.",
      tools: ["Lovable", "Claude", "Row-Level Security", "WCAG 2.2 AA"],
      image: { src: "stem-demystified", alt: "The STEM Demystified welcome screen: the headline 'Real Women. Real Stories. A World of Possibilities.', a short description of the storytelling platform, an illustration of a lightbulb above an open book, and a Next button." },
      primary: { label: "Visit STEM Demystified", url: "https://stemdemystified.com/" },
      links: [
        { label: "Technology Books for Children (featured charity)", url: "https://technologybooksforchildren.org/" }
      ]
    }
  ],

  projects: [
    {
      id: "carbon-ledger",
      title: "Carbon Ledger",
      kind: "Interactive CO₂ emissions dashboard",
      summary: "45 years of global fossil CO₂ emissions, explored at a glance.",
      tools: ["Power BI", "DAX", "Accessibility"],
      description: [
        "An accessible Power BI dashboard showing 45 years of fossil CO₂ emissions (1980 to 2025) by country, continent and fuel, built on real data from the Global Carbon Project via Our World in Data. The goal was to make a large global dataset easy to explore at a glance.",
        "I built an animated globe in DAX with no custom visuals, KPI cards with year-on-year and long-term change, and a summary that rewrites itself as you filter.",
        "Accessibility was built in: a Play/Pause control for the animation (WCAG 2.2.2), dynamic alt text on every chart, readable fonts and colour-safe indicators."
      ],
      images: [
        { src: "carbon-ledger-1", alt: "Carbon Ledger dashboard, Timeline view. A slate header holds the title, an information button, and year and continent selectors set to 2025 and All. A headline says the world released 37.7 billion tonnes of fossil CO2 in 2025, the most in 45 years, Asia produced 62 percent of it, and coal leads at 42 percent but gas grew most since 1980, by 196 percent. Four KPI cards show total CO2 of 37,748 megatonnes, up 0.8 percent on the previous year, China as largest emitter at 12,417 megatonnes and 32.9 percent of the total, 4.6 tonnes per person, down 0.1 percent, and a 101 percent rise since 1980, from 18,786 to 37,748 megatonnes. A dotted globe with Play and Pause buttons shows bubbles sized by fossil CO2. A line chart titled Global emissions are up 101% since 1980 climbs from 18.8 to 37.7 thousand megatonnes between 1980 and 2025, with an average line at 27,548 megatonnes and a Timeline and Details toggle." },
        { src: "carbon-ledger-2", alt: "Carbon Ledger dashboard, Details view, with the same headline, selectors and four KPI cards and the dotted globe with Play and Pause buttons. A stacked bar chart titled What each continent burns shows each continent's share of CO2 by source in 2025: coal, oil, gas, cement, and flaring and other. Oil leads in 5 of 6 continents, and Asia is the most coal heavy. A ranked bar chart, Top 10 CO2 emitters, which together make up 71 percent of world CO2, lists China at 12,417 megatonnes, the United States 5,036, India 3,203, Russia 1,767, Japan 960, Iran 855, Indonesia 822, Saudi Arabia 638, South Korea 581 and Germany 573." }
      ]
    },
    {
      id: "practice-on-a-page",
      title: "Practice on a Page",
      kind: "Practice performance and outlook report",
      summary: "How four practices of an engineering consultancy perform against revenue targets, with a clear outlook for the months ahead.",
      tools: ["Power BI", "DAX", "Deneb", "Accessible design"],
      description: [
        "A Power BI report that gives a Chief Operating Officer and four Practice Leads one page to answer “are we on track, and what is driving it?”, with the detail a click away. It was built for a reporting and insight exercise, and I treated it as a design problem as much as a build. The data is a fictional engineering consultancy with four practices: Structures, Water, Transport and Environment.",
        "I started from the questions leaders ask (where are we against target, what will the month and next quarter look like, and why) and designed the model and the page around them. Each chart is titled with the question it answers, and plain status labels (Met target, Missed target, On track, At risk, Off track) mean nobody has to decode a colour scale. One summary page replaces a separate current-month page."
      ],
      highlights: {
        title: "What this showcases",
        items: [
          { label: "Data modelling", text: "a star schema of seven tables, with dimensions for practice, resource and date, and facts for daily capacity and the pipeline. Targets are derived from working days (weekdays minus UK bank holidays), utilisation and day rate, not typed in, so they reconcile to the data." },
          { label: "DAX", text: "measures organised into display folders, with no unused measures left in the model. Expected Outlook adds committed revenue to stage-weighted pipeline, so the report answers “will we hit target?” and not only “where are we now?”. The headline and chart subtitles are written by DAX, so they rewrite themselves as the data changes. Three data check measures reconcile totals against source." },
          { label: "Deneb", text: "the card flip interaction is built in Vega-Lite. Each card shows the headline on the front and the working on the back. I used Deneb where native visuals could not give the flip." },
          { label: "Interaction design", text: "a slicer with a Go button handles page navigation. Bookmarks drive the Table View and Trend toggles, so each chart has a numbers equivalent." },
          { label: "Governance and documentation", text: "a metrics dictionary defines every measure in plain language." },
          { label: "Source control", text: "the report is a PBIP/PBIR project, so the model and report definition are text files that can sit in Git and be reviewed." },
          { label: "Accessibility", text: "dynamic alt text, status shown by label as well as colour, readable fonts and a logical reading order." }
        ]
      },
      images: [
        { src: "practice-on-a-page-1", alt: "Practice Performance November 2026. A purple header says 76% of the £1.75 million goal is completed or contracted and the expected forecast is 104%, with Structures highest at 118% and Environment lowest at 81%. Four cards, each with a Trend toggle, show the revenue goal of £1,746,520 over 21 business days with 87.8 productive FTE, secured revenue of £1,331,000 (£626,000 completed to date and £705,000 to deliver), an expected forecast of 103.7% worth £1,810,400, which is £63,880 above goal, and this month's status of On track if the pipeline lands, with 76% secured and 104% forecast. A stacked bar chart, Forecast Certainty by Practice, splits each practice goal into completed, contracted, risk-adjusted and short: Environment 81% Off track, £45 thousand short; Transport 95% At risk, £15 thousand short; Water 102% On track, £10 thousand ahead; Structures 118% On track, £114 thousand ahead. A second chart, Deals that Decide Current Month, shows risk-adjusted and unadjusted revenue for five opportunities, with OPP-3001 largest at £128 thousand risk-adjusted plus £32 thousand not yet counted." },
        { src: "practice-on-a-page-2", alt: "Practice Performance November 2026 with the cards and charts flipped to their numbers and trend views, each marked Back. Three cards become small line charts from March to February: revenue goal between £1,811,920 and £1,696,800, secured revenue between £1,779,000 and £1,029,000, and expected forecast between 98% and 93%, peaking at 104% this month. The status card says On track and explains that completed plus contracted covers the goal, or the expected forecast does, which relies on pipeline converting. A table, Forecast Certainty by Practice, shows secured percentage of goal and expected forecast percentage for November 2026 to February 2027: Environment 60% to 81%, falling to 33% to 67% in February; Transport 68% to 95% falling to 45% to 73%; Water 74% to 102% falling to 61% to 92%; Structures 88% to 118% and 79% to 113% in February. A second table lists the five deciding deals with stage, win probability bars, delivery risk, customer type and unadjusted value, and says 3 of the 5 deals are high delivery risk and 2 are new logos." },
        { src: "practice-on-a-page-3", alt: "Overview for FY26-27 Q4. The header says 66% of the £5.14 million goal is contracted and pipeline lifts the forecast to 97%, but 32% is still to win, rising to 49% in Environment. Without the five largest deals the forecast falls to 87% of goal. Three cards show an upcoming quarter forecast of 97.0% with £3,409,000 contracted and £1,578,400 risk-adjusted, top 5 deals share of pipeline of 32% with 87% forecast without them and 55% early stage share, and an upcoming quarter status of At risk. Two dropdown filters select practice and stage. A stacked column chart, Secured Revenue Coverage by Month, shows contracted and risk-adjusted pipeline as a percentage of goal: December 72.0% and 28.0%, January 66.0% and 28.6%, February 60.6% and 32.3%. None of the 3 months has secured revenue at or above goal. A table, Sustainability of the Upcoming Quarter Forecast, shows each practice's expected forecast, secured percentage and forecast without its top 5 deals, with a verdict: Structures depends on top 5 at 88.5%, while Water, Transport and Environment are below goal." },
        { src: "practice-on-a-page-4", alt: "Practice Drivers and Trends. The header says engineering has completed 100% of goal for the months completed so far this fiscal year, with Structures highest at 108% and Environment lowest at 86%. Four cards show a staff count of 88 with 87.5 productive FTE and 252 business days, goal per FTE of £238,674 with a mean daily rate of £1,184, actual utilisation of 79.9% against an 80% goal, a gap of minus 0.1 points, and year-to-date completed at 99.8% of goal, £13,980,000 against £14,001,200. A clustered column chart, Quarters Relying on Pipeline, compares secured revenue with expected forecast as a percentage of goal: Q1 99.3% and 99.3%, Q2 99.7% and 99.7%, Q3 92.8% and 101.7%, Q4 66.3% and 97.0%. No quarter is covered yet, and Q4 relies most on pipeline. A combination chart, Monthly Goal Coverage, shows secured revenue falling from about £1.3 million in November 2026 to £1.0 million in February 2027 against a revenue goal line near £1.7 million. Secured revenue reaches goal in 0 of 4 months, and the biggest shortfall is February 2027, £668 thousand below goal." }
      ]
    },
    {
      id: "european-coffee-roastery",
      title: "European Coffee Roastery Performance",
      kind: "Sales, delivery and finance timing report",
      summary: "How a specialty coffee roaster is doing this month, and where to look first.",
      tools: ["Power BI", "DAX", "Deneb", "PBIP / TMDL", "Accessible design"],
      description: [
        "A Power BI report on sales, delivery and finance timing for a specialty coffee roaster shipping from eight European warehouses.",
        "The question I designed around was: \"How is the business doing this month, and where should I look first?\""
      ],
      highlights: [
        { title: "The thought process", items: [
          { label: "Answer first, explore second", text: "Summary is the main view. It leads with a plain-English headline, then KPI cards with month-over-month change, a rolling 12-month trend and the top warehouses. Detail is one click away on its own tab, so the first screen stays calm." },
          { label: "Make change visible", text: "A single number says little, so each KPI card shows how it moved against the previous month. Flipping a card shows the 12-month average and the shape of the trend behind it." },
          { label: "Show where, not just how much", text: "Sales and delivery are tied to place, so the Warehouse Map shows both at once. Bubble size is sales and colour is on-time delivery, and you can play through the months to see the pattern develop." },
          { label: "Explain the gap between sales and finance", text: "The Details page asks where orders get stuck before they reach the ledger, with the slowest orders listed first." },
          { label: "Say what matters in words", text: "Headlines, chart subtitles and summaries are written as measures, so they update with every filter and never go stale." },
          { label: "Colour that works for everyone", text: "Status uses navy, blue and orange rather than red and green, and body text never drops below 20pt on the 1920x1200 canvas." }
        ] },
        { title: "Technical showcase", items: [
          { label: "Deneb (Vega) visuals", text: "Flip-card KPIs that switch between a headline view and a trend view on click, a rolling 12-month chart with a last-year comparison and a margin strip, and an animated dotted map of Europe with play, pause and step controls." },
          { label: "Data modelling", text: "A star schema with order and general ledger facts, plus a small disconnected offset table that drives every month-over-month and trend calculation, so the cards and the rolling chart share one definition of month." },
          { label: "DAX", text: "Time-intelligence measures built around a focus month, finance-aware month logic for the delay analysis, and text measures that write the insights for each page." },
          { label: "PBIP / TMDL", text: "The project is built and versioned as plain files, so measures, visuals and layout can be reviewed and changed like code." }
        ] }
      ],
      images: [
        { src: "coffee-roastery-1", alt: "The Summary page of the European Coffee Roastery Performance report, with a dark teal header and a page navigation dropdown. A headline says sales in October 2026 reached 171.6 thousand pounds, 7.4 percent above September and 48.1 percent above October 2025, led by London at 41.8 thousand pounds, with gross margin of 42.8 percent, delivery weakest at Dublin on 65.9 percent on time, and 29.3 percent of sales not yet matched in the general ledger. Year and month selectors sit on the right. Four flip cards show Total Sales 171.6 thousand pounds, Gross Profit 73.5 thousand, Sales vs GL Difference 50.3 thousand and GL Net Profit 44.8 thousand, each with a sparkline and change against September. A bar chart ranks the top five warehouses by sales: London 41.8 thousand, Manchester 30.4 thousand, Rotterdam 22.6 thousand, Hamburg 21.1 thousand and Paris 20.2 thousand, with a link to a performance breakdown. A rolling 12-month column chart shows sales against the same month last year, with month-over-month change labels above it and a gross margin line below it ending at 42.8 percent in October." },
        { src: "coffee-roastery-2", alt: "The Warehouse Details page, with a headline on sales by warehouse and delivery, and year and month selectors. On the left, a decomposition tree titled What drives sales: warehouse, customer type and product breaks 171.6 thousand pounds of total sales down by warehouse, with London highest at 41.8 thousand, then by customer type for London, where Cafe is largest at 22.4 thousand, then by product, where Espresso Roast 1kg leads at 7.0 thousand. On the right, a scatter chart titled Price and margin by customer type plots average selling price against gross margin percentage for Cafe, Corporate, Online and Retailer. Online earns the highest margin at 55.3 percent with an average price of 28.54 pounds, and Retailer the lowest at 39.5 percent with 11.83 pounds. Each customer type has its own colour and marker shape. A link switches to the map view." },
        { src: "coffee-roastery-3", alt: "The Warehouse Details page in map view for October 2026. A headline says 2026 so far, January to October, sales reached 1.34 million pounds, 41.6 percent above the same period in 2025, with London leading on 324.9 thousand pounds and 90.0 percent of orders on time across 8 warehouses. A dotted map of Europe shows a bubble for each warehouse, sized by sales and coloured by on-time delivery, with a legend for 90 percent or more, 85 to 90 percent and below 85 percent, plus previous, play and next buttons and a month timeline. Beside it, a bar chart lists sales and on-time rate for each warehouse, from London at 41.8 thousand pounds and 87 percent to Madrid at 10.8 thousand and 83 percent, above a small area chart of total monthly sales. A link switches back to chart view." },
        { src: "coffee-roastery-4", alt: "The Order-to-Finance Timing and Delays page. A headline says October 2026 had 525 orders with an average order delay of 8.7 days, 0.2 days faster than September, 141 slow orders over 7 days, and 29.3 percent of sales not yet matched in the general ledger. Four flip cards show Average Order Delay 8.7 days, Slow Orders over 7 days 141, Orders with Date Errors not available for the month, and Orders Pending Finance 161, each with a description and change against September. A line chart shows average days from order to finance by month from January to October 2026, peaking at 9.8 in August and falling to 8.7 in October. A bar chart shows year-to-date order-to-finance delay by bucket: no transaction 161, 1 to 7 days 223, 8 to 14 days 101, 15 to 30 days 37 and over 30 days 3, with a link to transaction details." }
      ]
    },
    {
      id: "marine-biota-offshore-brazil",
      title: "Marine Biota Offshore Brazil",
      kind: "Marine mammal and turtle sightings report, 4 pages",
      summary: "Where, when and how far from the coast marine mammals were seen offshore Brazil, and how far the record can be trusted.",
      tools: ["Power BI", "DAX", "Deneb", "HTML Content", "Power Query", "PBIP / TMDL"],
      description: [
        "A Power BI report on marine mammal and turtle observations recorded offshore Brazil between 2008 and 2023, built live on the HUB Ocean PGS biota dataset.",
        "The question I designed around was: \"Where, when and how far from the coast were the animals seen, and how much can we trust the record?\"",
        "Data source: Viana L, Whaley M (2026). PGS biota data - mammal and turtle observations - aggregated. Version 1.4. HUB Ocean. Occurrence dataset. https://ipt.gbif.no/resource?r=pgs-mammals-turtles-observations&v=1.4. Licence CC BY-NC 4.0."
      ],
      highlights: [
        { title: "The thought process", items: [
          { label: "Answer first, explore second", text: "the Overview leads with four KPI cards, an interactive globe and a leaderboard of the nearest coastal cities. The calendar, the group size chart and the full log sit one click away on their own pages." },
          { label: "Show where, not just how many", text: "an interactive globe shows human and machine observations on the coast, and a leaderboard ranks the nearest coastal cities with their state flags. Each city is tagged by how far offshore its sightings were, so the picture is of distance, not only counts." },
          { label: "Let the chart split the story", text: "two reference lines turn the scatter into four quarters, with distance at 200 km and group size at half of the largest group. Most points fall in the bottom two, and the single outlier stands out. The Play axis shows how that changes by season and year." },
          { label: "Be honest about the data", text: "unidentified cetaceans have their own card, species counts only include records identified to species, and human against machine observations are shown side by side. Times are converted from UTC to local offshore time and labelled so." },
          { label: "Say what matters in words", text: "subtitles are written as measures, so the findings update with every filter and never go stale." }
        ] },
        { title: "Technical showcase", items: [
          { label: "Deneb (Vega) visuals", text: "an orthographic globe with zoom controls and different markers for human and machine observations, and a calendar heatmap built as stripes per day, with no Azure Maps." },
          { label: "HTML Content visuals", text: "KPI cards, the species cards and the nearest-city leaderboard with embedded flag images, all generated by DAX measures with a shared card design." },
          { label: "Data modelling", text: "a star schema with a sightings fact table and calendar, location, state and species name dimensions, where the location dimension holds the nearest city and distance to the coast, and the calendar uses southern hemisphere seasons." },
          { label: "DAX", text: "text measures that write each subtitle, a time-of-day split with a local offset, a species-level filter that excludes family and genus records, and measures that ignore the Play axis so the headline findings stay fixed." },
          { label: "Power Query", text: "the data is pulled live from the HUB Ocean OGC API." },
          { label: "PBIP / TMDL", text: "the project is built and versioned as plain files, so measures, visuals and layout can be reviewed and changed like code." }
        ] }
      ],
      images: [
        { src: "marine-biota-1", alt: "The Sightings Overview page of the Marine Biota Offshore Brazil report, with a navy title and four white KPI cards. The cards show the most sighted species, Megaptera novaeangliae, with 362 sightings or 47.1 percent of identified records; 288 unidentified cetaceans, which is 12.9 percent of all sightings; a time of day split, UTC minus 3, that is mostly AM, with 1,181 sightings (53 percent) in the morning and 1,059 (47 percent) in the afternoon; and 1,673 human against 567 machine identifications, 75 percent and 25 percent. Below, an orthographic globe shows human observations as filled teal circles and machine observations as open diamonds along the coast of Brazil, with zoom in and zoom out buttons. Beside it, a leaderboard ranks the top 12 of 22 nearest coastal cities by sightings from 2008 to 2023, each with a state flag and a distance tag. Cabo Frio (RJ) leads with 649 sightings, 29 percent of the 2,240, followed by Rio de Janeiro (RJ) with 329 and Guarapari (ES) with 247." },
        { src: "marine-biota-2", alt: "The Sightings Reach page. Four KPI cards show 11 states with sightings, with Rio de Janeiro at 1,120 sightings or 50 percent; Cabo Frio (RJ) as the busiest nearest city with 649 sightings, 29 percent; an average distance of 171 km, with 675 sightings (30 percent) over 200 km; and a farthest sighting of 1,436 km, of the family Ziphiidae, on 14 April 2010 at 10:15 UTC minus 3. A daily sightings calendar draws a stripe for each day with sightings, one row per year from 2008 to 2023, across 1,051 days with 2,240 sightings in total. October 2014 is the busiest month, with 101 sightings, and 2019 and 2022 have none. A scatter chart, group size by distance from the coast, plots individuals against distance in kilometres, with dashed reference lines at 200 km and 350 animals. One of the 2,240 sightings exceeds 350 animals and 70 percent are within 200 km. The largest group is 700 animals in 2023 Winter, shown as the labelled outlier, and a Play axis below steps through each season and year." },
        { src: "marine-biota-3", alt: "The Sighting Log page. Six dropdown filters sit across the top: season, state, species, life stage, year and distance band, each set to All. Below, a table titled Every Recorded Sighting lists observation ID, nearest city, distance band, scientific name, date, time, life stage and count. The first rows include a Mysticeti sighting off Fortaleza on 5 September 2015, a Delphinidae group of 8 off Santos on 8 April 2013 and a Stenella group of 50 off Cabo Frio on 20 January 2013, with alternating light purple row shading." },
        { src: "marine-biota-4", alt: "The cover slide of the Marine Biota Offshore Brazil report. A deep blue overlay sits over a photograph of a humpback whale leaping out of the sea, with its pectoral fin raised and spray behind it. The title reads Marine Biota Offshore Brazil and the subtitle reads What seismic survey vessels saw at sea, 2008 to 2023. A small credit line below gives the data source as the PGS biota data on mammal and turtle observations from HUB Ocean, licensed CC BY-NC 4.0, with the visualisation by Juliana Smith." }
      ]
    },
    {
      id: "six-sigma-process-capability",
      title: "Six Sigma Process Capability",
      kind: "UK National Grid frequency dashboard",
      summary: "Process capability on UK grid frequency, using DAX functions.",
      tools: ["Power BI", "DAX UDFs", "Six Sigma", "NESO API"],
      description: [
        "A Power BI dashboard applying a reusable Six Sigma process control library, built as DAX user-defined functions, to UK electricity grid frequency data from NESO.",
        "The functions (DPMO, Sigma Level, Cp/Cpk, Pp/Ppk, control limits, Nelson Rules) are model-agnostic, and the report pulls the current month's readings dynamically via NESO's CKAN API.",
        "Cp/Cpk and Pp/Ppk diverge sharply in the results: short-term sigma understates true variation compared to the long-term, population-based measure, since consecutive one-second readings are highly autocorrelated."
      ],
      images: [
        { src: "six-sigma-1", alt: "National Grid Frequency Capability dashboard. Four KPI cards show a sigma level above 6, DPMO of 0, Cpk of 95.32 and Ppk of 2.22, each labelled World class or Capable. A control chart of grid frequency for 30 and 31 August 2026 shows readings around 50 hertz between upper and lower control limits, with a few points flagged by Nelson Rule 1." }
      ]
    },
    {
      id: "integrated-programme-controls",
      title: "Integrated Programme Controls",
      kind: "Programme controls report, 7 pages",
      summary: "Schedule, earned value, cost and risk in one view.",
      tools: ["Power BI", "Primavera P6", "Earned value", "Risk"],
      description: [
        "A Power BI report that brings schedule, earned value, milestones, change, risk and opportunities into one integrated programme controls view, across four projects (Alpha-001, Beta-002, Gamma-003 and Delta-004), built on Primavera P6 data.",
        "The question I designed around was: \"Are the projects on plan, what is changing from one month to the next, and where is the exposure?\""
      ],
      highlights: [
        { title: "The thought process", items: [
          { label: "Answer first, explore second", text: "the landing page opens with the headline variances for milestones, schedule and earned value, and a short written overview. The detail sits one click away on its own page." },
          { label: "Read the indices the standard way", text: "the Cost Performance Index (CPI) is earned value divided by actual cost, so below 1.0 means each pound spent is earning less than a pound of planned work. The Schedule Performance Index (SPI) is earned value divided by planned value, so below 1.0 means the work done is behind what the baseline expected by now." },
          { label: "Show movement, not just position", text: "every KPI card reads the latest schedule version against the previous one, so the card shows what changed and whether it is better or worse, not only where things stand." },
          { label: "Let the chart tell the story", text: "the Milestone Movement chart traces each milestone's forecast date across schedule versions against its baseline, so slippage is visible rather than buried in a table." },
          { label: "Make risk readable", text: "a Deneb risk matrix puts likelihood against severity in four bands from Low to Critical, with every data label checked for at least 4.5:1 contrast against its background." },
          { label: "Say what matters in words", text: "every page has a summary written as a DAX measure, so the findings update with every filter and never go stale. A programme narrative measure compiles the page summaries and switches to a single project's overview when one is selected." },
          { label: "Let the reader control the detail", text: "the Change page has a Pareto chart whose cut-off follows a slicer, with its summary text following the same slicer." }
        ] },
        { title: "Technical showcase", items: [
          { label: "Deneb (Vega and Vega-Lite) visuals", text: "the KPI cards with conditional colour and diverging bars, the risk matrix, the milestone movement chart and the UK project map." },
          { label: "Data modelling", text: "a star schema with fact tables for milestones, schedule, earned value, change register, risk, and opportunities, and project, version, milestone stage and risk detail dimensions. A version dimension drives the latest and previous month comparisons." },
          { label: "DAX", text: "latest-version anchoring that ignores the version slicer, previous-month and month-over-month measures for every card, and text measures that write each page summary, chart subtitle, and the programme narrative." },
          { label: "Power Query", text: "the Primavera P6 exports, actualised cost exports and the risk and opportunities register are loaded through one folder query, filtered by source path, and the data location is a parameter, so the report can point at a different folder without editing each table." },
          { label: "PBIP / TMDL", text: "the project is built and versioned as plain files, so measures, visuals and layout can be reviewed and changed like code." }
        ] }
      ],
      images: [
        { src: "programme-controls-1", alt: "The Home page of the INFPMO Programme Controls Reporting report, with a navy title band, a map of the UK showing the four project locations, and a programme overview that changes with a Project Code slicer. Selecting one project shows its own overview, and leaving the slicer clear shows the whole programme. The page sits above the Earned Value, Milestones, Schedule, Change, Risk and Opportunities Realised pages, which are one click away. Each of those has a row of KPI cards, with the current value, the previous month and the month-over-month movement, and a written summary under the title." },
        { src: "programme-controls-2", alt: "The Earned Value Analysis page, with a navy title band and a Select Project dropdown. The summary says progress is 81.2 percent, 2.5 points behind the 83.7 percent expected, and each pound spent is earning 90 pence of value (CPI 0.90). Four KPI cards show Earned Value to Date of 79,482,932 pounds, Progress of 81.2 percent, Progress Variance of minus 2.5 percent and CPI of 0.90, each with a bar, the previous month and the month-over-month change. Below, a donut shows 81.2 percent of the 98 million pound budget used, with 79.5 million spent and 18.4 million remaining. A bar chart compares actual spend with budget for Alpha-001, Beta-002, Gamma-003 and Delta-004, and says Gamma-003 is furthest over budget by 0.08 million pounds (6.1 percent). A line chart of planned against earned value says earned value is 2.4 million pounds behind planned value at March 2025, with a reporting date marker." },
        { src: "programme-controls-3", alt: "The Milestone Analysis page, with a navy title band, a written summary of milestone completion and a Select Project dropdown. Four KPI cards show 24 total milestones, 15 completed, completion of 62.5 percent with a bar, and a completion variance of minus 4.2 points, each with the previous month and the month-over-month change. A Milestone Movement chart for Delta-004 traces the forecast date of six milestones across the January, February and March 2025 schedule versions, labelled with their baseline dates for Handover, Monitoring and Control, Execution, Procurement, Planning and Design, with a link to the milestones breakdown. A stacked bar shows 62.5 percent completed and 37.5 percent open and late. A table of upcoming milestones lists baseline and forecast dates for each project, with a red diamond marking late forecasts and a link to all milestones." },
        { src: "programme-controls-4", alt: "The Schedule Analysis page, with a navy title band and a summary saying 989 activities have started, 64.9 percent of the baseline total, 8.1 points behind the baseline plan and up 11.7 points on the previous version. Four KPI cards show 989 activities started, completion of 64.9 percent with a bar, a completion variance of minus 8.1 points and an SPI of 0.91, each with the previous month and the month-over-month change. An S-curve compares baseline and actual cumulative activity starts from 2024 to 2025, with the actual line running below the dotted baseline. A bar splits activity starts into 30.4 percent open and late, a small share open and on time, and 64.9 percent started, with a link to the activities breakdown. A table lists the activities due in the next 30 days with baseline start, forecast start and status, and a red diamond marks open and late activities." },
        { src: "programme-controls-5", alt: "The Change Analysis page, with a navy title band and a summary saying there are 20 change orders worth 1,684,600 pounds, 17 approved worth 1,204,600 pounds and 3 pending worth 480,000 pounds, unchanged from the previous version. Four KPI cards show 17 approved, 3 pending, an approved impact of 1,204,600 pounds and a pending impact of 480,000 pounds, each with the previous month and the month-over-month change. A Pareto chart ranks the cost impact of each change request from CO-002 at 250 thousand pounds downwards, with a cumulative line and a cut-off slicer set at 27 percent, and says the top 2 of 20 requests make up 28 percent of the total. A table of approved requests lists the request, category, description, rank, impact and share, from CO-002, an incorrect steel beam size, at 250,000 pounds or 20.8 percent, with a link to the change register." },
        { src: "programme-controls-6", alt: "The Risk Analysis page, with a navy title band and a summary saying there are 14 open and 9 closed risks with a total cost impact of 453,190 pounds, and 9 due in the next 90 days. Four KPI cards show 14 open risks, 9 closed risks, costs of 453,190 pounds and 9 risks in the next 90 days, down 2 on the previous month. A Risk Matrix plots likelihood from Rare to Very Likely against impact from Negligible to Catastrophic, with each cell showing a count and shaded by band from Low to Critical. Its subtitle says 16 of 23 risks are High or Critical, and 9 critical risks, 39 percent of all risks, have a combined cost impact of 179,748 pounds. A link leads to the risks due in the next 30 days. A table breaks open risks down by project and work breakdown structure, with a count and cost impact for each, from Alpha-001 with 7 risks and 100,547 pounds to Gamma-003 with 4 risks and 82,102 pounds." },
        { src: "programme-controls-7", alt: "The Opportunities Realisation page, with a navy title band and a summary saying 35 opportunities are realised and 24 still open, with 2,576,325 pounds realised of 6,083,000 pounds expected benefit, 42 percent, unchanged from the previous version. Four KPI cards show 35 realised opportunities, 24 open, a total cost realised of 2,576,325 pounds and a total benefit expected of 6,083,000 pounds, each with the previous month and the month-over-month change. A column chart compares the cumulative benefit outturn with the dotted baseline by month, and says that at 1 March 2025 the outturn is 3,529,325 pounds, 866,675 pounds behind the baseline of 4,396,000 pounds. A table of open opportunities says 24 are worth 2,640,000 pounds of expected benefit, the largest being Gamma - 50 at 205,000 pounds, and lists the project, category, start date and expected benefit for each, with a link to the opportunities breakdown." }
      ]
    }
  ]
};
