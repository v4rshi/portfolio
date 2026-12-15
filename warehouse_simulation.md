---
title: Warehouse Simulation
description: "Case study: simulating how raw materials move through a manufacturing warehouse, to find the layout and slotting changes worth making. Includes a toy simulation you can play with."
---

<header class="post-header">
  <p class="kicker">Client work · Kalypso · 2022</p>
  <h1>Fewer Miles, Same Warehouse: Simulating How Materials Move Through a Factory</h1>
  <p class="meta">Varshi Srinivas · 6 min read</p>
</header>

<dl class="tldr">
  <dt>The problem</dt><dd>At a Fortune 500 consumer goods plant, about twenty forklift drivers moved raw materials from trucks to storage to the production lines, all on manual decisions. Storage was full, and every improvement idea had to be tested on the real floor.</dd>
  <dt>My role</dt><dd>Data scientist consultant. I owned the data review and requirements, ran the client sessions, tested scenarios and helped build the ROI case.</dd>
  <dt>What we built</dt><dd>A simulation (a "digital twin") of material movement, so layout and storage changes could be tested on a laptop before anyone moved a pallet.</dd>
  <dt>Impact</dt><dd>Identified a $2.2M a year operational inefficiency and presented the ROI case to senior leadership, which led to a proposal to scale the approach to more products and sites.</dd>
</dl>

<div class="snapshot">
  <div><span>When</span>2022</div>
  <div><span>Team</span>Me, simulation engineers, an engagement lead, and the client's operations and IT teams</div>
  <div><span>Tools</span>Python (pandas), SQL, Excel, Arena, Azure</div>
  <div><span>Methods</span>Process mapping, Pareto analysis, discrete-event simulation, scenario testing</div>
</div>

<p class="note">This was client work, so the client's name, their data and the original decks stay private. Every chart and number below (apart from the impact figure) is rebuilt from made-up data that behaves the same way.</p>

## The problem

The plant made consumer products around the clock, and its lines were fed by a warehouse next door. Trucks arrived with raw materials, drivers unloaded and stored them, and when a line ran low, a driver fetched the right pallet and brought it over.

Every one of those moves was a human decision: where to put this pallet, which one to fetch first, which route to take. Storage was close to full, the plant was paying for a lot of forklift time, and it wanted to try automation like self-driving carts. The catch was that the only way to test an idea was to try it on the real floor, which is slow, expensive and disruptive.

So the question became: **can we build a model of the warehouse that is accurate enough to test ideas on first?**

## How materials moved

Before touching any data, I mapped the process with the site team. Every pallet followed roughly the same path:

<ol class="flow">
  <li>Truck unload</li><li>Staging</li><li>Put away</li><li>Storage</li><li>Pick</li><li>Prep</li><li>Line delivery</li>
</ol>

Each arrow in that chain is a driver's trip, and each trip takes time that depends on where things are stored. That is the part we could change.

## Starting with the data

We had two main sources: the warehouse management system, which logs every pallet move with a timestamp and location, and the ERP system's inbound and outbound records. One month was hundreds of thousands of rows.

I cleaned and joined them in Python and quickly found that the data and the real floor did not always agree. The same pallet ID was picked twice. Some bays seemed to hold a dozen different products. Some stock looked as if it had been sitting there for two years. Rather than guess, I turned every oddity into a question and ran **data review sessions** with the client's operations team. Those sessions decided whether we could trust the model at all. Some oddities were real (yes, they really did stack mixed products in one bay), and some were data problems we had to filter out.

The most useful finding was how lopsided movement was. A small group of items made most of the trips:

<img src="images/warehouse/pareto.png" width="1000" class="zoom" alt="Pareto chart: about a quarter of items make 80% of moves (illustrative data)"/>

Yet those fast movers were not stored any closer to the lines than items that moved once a month. Storage was decided by whatever bay was free when the truck arrived.

## Turning it into a model

From the cleaned data I built timing distributions for each step: unloading, travel between staging, storage, prep and the line, and prep time. Line requests and truck arrivals were modelled as random arrivals, so the model would show busy and quiet stretches, not just averages. I wrote these up as the simulation's requirements, and our simulation engineers built the model in Arena. We then checked it against real throughput from the logs before trusting it with any scenario.

## Try it yourself

This is a tiny toy version I built for this page. Both warehouses get the **exact same** line requests and truck deliveries. The only difference is where products live. The darker a bay, the more often its product moves.

<div class="wsim" id="wsim">
  <div class="wsim-controls">
    <label>Drivers <input type="range" name="drivers" min="3" max="9" value="5"> <output for="drivers"></output></label>
    <label>Line requests per hour <input type="range" name="demand" min="50" max="130" step="10" value="90"> <output for="demand"></output></label>
    <label>Speed <input type="range" name="speed" min="10" max="240" step="10" value="90"> <output for="speed" data-unit="×"></output></label>
    <div class="wsim-buttons"><button class="wsim-play" type="button">Play</button><button class="wsim-reset" type="button">Restart</button><span class="wsim-clock"></span></div>
  </div>
  <div class="wsim-panes">
    <div class="wsim-pane"><h4>Today: store wherever there's space</h4><canvas></canvas><div class="wsim-stats"></div></div>
    <div class="wsim-pane"><h4>Fast movers stored nearest the doors</h4><canvas></canvas><div class="wsim-stats"></div></div>
  </div>
  <p class="wsim-key"><i class="k-empty"></i> driving empty <i class="k-full"></i> carrying a pallet · Line requests always go first, so when drivers fall behind, the backlog builds at the dock.</p>
</div>

With five drivers and 90 requests an hour, the first warehouse drives about a quarter further per move and its drivers are nearly always busy, so pallets pile up at the dock. Add a driver and the backlog clears, which is the expensive fix. Re-slotting does the same job with no new hires.

## Scenarios we tested

Once the model matched reality, we used it to compare options:

- **Re-slotting**: storing fast movers closest to where they are needed. Cheap, and the clearest win.
- **Bay setup**: changing how bays are laid out and how many products share one.
- **Automation**: self-driving carts and automated storage, to show which investments would actually pay back before the client bought them.

Every option had a trade-off. Re-slotting costs a one-off shuffle of the whole warehouse and needs redoing as demand shifts. Automation is a big upfront cost. More model detail means more accuracy, but takes longer to build. My job was to turn each result into a number leadership could compare: time saved, driver hours, and dollars a year.

## Impact

- Identified a **$2.2M a year** operational inefficiency in material movement.
- Presented the ROI case to senior leadership, alongside a plan to scale the simulation to more products and sites.
- Left the client with a model they could reuse to test future layout and automation changes before spending money on them.

## What I learned

- **Talk to the people on the floor early.** The data review sessions mattered more than any model. Half of what looked like insight was a data quirk.
- **A model nobody trusts is useless.** Validating against real throughput before showing any scenario made leadership take the results seriously.
- **Show the trade-off, not just the winner.** Putting cost, disruption and savings side by side made the decision easier than a single "best" answer would have.

If I did it again, I would get live data feeds in from the start, so the model updates itself instead of relying on monthly extracts.

<script src="assets/js/warehouse-sim.js" defer></script>
