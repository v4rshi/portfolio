---
title: Production Scheduler
description: "Case study: an optimization model that schedules a circuit-board factory's production lines, cutting weekly planning time by about 19%. Includes a toy scheduler you can play with."
---

<header class="post-header">
  <p class="kicker">Client work · Kalypso · 2022</p>
  <h1>Who Goes First? Teaching a Computer to Schedule a Circuit-Board Factory</h1>
  <p class="meta">Varshi Srinivas · 6 min read</p>
</header>

<dl class="tldr">
  <dt>The problem</dt><dd>Planners at an industrial manufacturer's electronics plant built each week's production schedule by hand: hundreds of orders, several assembly lines, and a long list of rules to keep in their heads.</dd>
  <dt>My role</dt><dd>Data scientist consultant. I designed the optimization model's scoring formula (the objective function), built the data pipeline that fed it from the plant's systems, and wrote the rules that prepared the orders.</dd>
  <dt>What we built</dt><dd>A scheduling engine that takes open orders, line capacity and shift calendars, and returns the best schedule it can find in about 20 seconds.</dd>
  <dt>Impact</dt><dd>The planners adopted it, and it cut the time they spent scheduling each week by about 19%.</dd>
</dl>

<div class="snapshot">
  <div><span>When</span>2022</div>
  <div><span>Team</span>Me, two teammates on the model, and the plant's planning and IT teams</div>
  <div><span>Tools</span>Python (pandas, Pyomo), REST APIs, Azure</div>
  <div><span>Methods</span>Mixed-integer linear programming, data pipelines, rules-based preprocessing</div>
</div>

<p class="note">This was client work, so the client's name, their data and the code stay private. The demo below runs on made-up orders.</p>

## The problem

The plant builds circuit boards on surface-mount assembly lines. Every week, planners had to decide which orders run on which line, on which shift, and in what order. That meant balancing things that pull against each other: keep expensive lines busy, ship on time, put urgent orders first, and avoid building stock nobody needs yet.

On top of that, each board had its own rules. Most boards have components on both sides, so the top side and the bottom side run separately, on two paired lines. The bottom side has to follow the top side within a set window. Some boards only run well on certain lines. The fastest-selling boards run on a fixed day each week, so the floor has a rhythm.

All of this lived in planners' heads and spreadsheets. Building a schedule took hours, and it was hard to tell whether it was a good one.

## How an order moves

<ol class="flow">
  <li>Open order</li><li>Batch size set</li><li>Top side</li><li>15 min to 10 h gap</li><li>Bottom side</li><li>Done</li>
</ol>

## Getting the data in one place

The information a planner uses was spread across five systems: open orders and part details in the ERP, shift calendars, which line each board runs on and how fast, machine setup times, and where each line's current schedule ends. I built the pipeline that pulled these from the plant's APIs and turned them into one clean table of orders.

That step held a lot of small decisions. Orders for the same part were combined, with the earliest due date kept. Each order was split into its top and bottom side and given its paired lines. A set of rules decided batch sizes: no run shorter than 2 hours or longer than 10, in sensible steps. Along the way I kept a running list of questions for the plant, such as how priority was actually set, because some fields did not mean what their names said.

## Turning rules into math

The scheduler is a **mixed-integer linear program**: a model that chooses yes or no for "does this order run in this shift?" and a start time for each order. The plant's rules became constraints:

- an order runs at most once, and only inside a shift on its line
- no two orders overlap on the same line
- an order can only go in a shift that falls before its due date
- the bottom side starts 15 minutes to 10 hours after the top side ends
- fast-selling boards run on their set weekday
- no line is booked beyond its available time

## The scoring formula (my part)

Rules say what is allowed. The scoring formula says what is good. I designed the objective function: it scores every possible schedule on four goals, and the solver searches for the lowest score.

<div class="formula">
  <p><b>Score</b> = w<sub>1</sub> × priority misses + w<sub>2</sub> × idle line time + w<sub>3</sub> × excess inventory + w<sub>4</sub> × late orders</p>
  <p class="formula-note">Each part is scaled to between 0 and 1, so no goal drowns out the others just because it is measured in bigger numbers. The weights w are settings planners can change.</p>
</div>

Two choices mattered most:

- **Scaling every goal to 0 to 1.** Idle time is measured in minutes and inventory in dollars. Without scaling, whichever number is biggest wins by accident.
- **Letting planners own the weights.** The weights sit in a settings file, not in the code. If the plant cares more about shipping on time this month, a planner changes one number.

## Try it yourself

This toy version has 26 made-up orders, 3 lines and 3 days, which is more work than fits. Move the sliders to tell it what you care about. The top chart is first come, first served on each order's usual line, roughly what a planner does by hand. The bottom chart is the best schedule the computer finds for your settings.

<div class="sched" id="sched">
  <div class="wsim-controls">
    <label>Keep lines busy <input type="range" name="busy" min="0" max="10" value="5"> <output for="busy"></output></label>
    <label>Hit due dates <input type="range" name="due" min="0" max="10" value="5"> <output for="due"></output></label>
    <label>Rush orders first <input type="range" name="pri" min="0" max="10" value="5"> <output for="pri"></output></label>
    <div class="wsim-buttons"><button type="button" data-preset="10,1,1">Busy</button><button type="button" data-preset="1,10,1">On time</button><button type="button" data-preset="1,1,10">Rush</button><button type="button" data-preset="5,5,5">Balanced</button></div>
  </div>
  <h4>By hand: first come, first served</h4>
  <div class="sg sg-base"></div>
  <div class="wsim-stats ss-base"></div>
  <h4>Optimized for your settings</h4>
  <div class="sg sg-opt"></div>
  <div class="wsim-stats ss-opt"></div>
  <p class="wsim-key"><i class="k p1"></i>rush <i class="k p2"></i>normal <i class="k p3"></i>low <i class="k late"></i>finishes late <i class="k off"></i>not its usual line (runs slower)</p>
</div>

There is never one right answer. Push "keep lines busy" all the way and the lines hit 98% but more orders ship late. Push "hit due dates" and nothing is late, but a little line time goes unused. The job of the formula is to make that trade-off visible and adjustable, instead of buried in someone's head.

## Impact

- The planners adopted the scheduler, and it **cut their weekly scheduling time by about 19%**.
- Schedules became explainable: every result came with its scores for each goal, so a planner could see why one schedule beat another.
- Changing priorities became a settings change, not a rebuild.

## What I learned

- **The objective function is a business decision in disguise.** Choosing the weights means choosing what the plant values, which is why they belong to the planners and not inside the code.
- **Most of the work is the data.** The model was a few pages of code. Getting five systems to agree on what an order is took far longer.
- **Fast beats perfect.** A good schedule in 20 seconds was more useful to planners than a perfect one in an hour.

Next, I would add order splitting across shifts, and scale the goals using recent history rather than fixed ranges, so the weights mean the same thing week to week.

<script src="assets/js/scheduler-demo.js" defer></script>
