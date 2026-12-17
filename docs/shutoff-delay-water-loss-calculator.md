---
title: "Shutoff Delay Water Loss Calculator (Free Tool)"
description: "Free tool: enter a leak flow rate and the minutes before the water is shut off to see gallons lost, bathtub equivalents and a rough water cost."
---

# Shutoff Delay Water Loss Calculator

Enter how fast water is escaping and how many minutes pass before the valve is closed. The tool shows how many gallons that adds up to. The examples are made up, so replace them with your own guess.

<div class="panel">
<h2>Your leak</h2>
<p class="s">Nothing is saved or sent. A flow rate is hard to know, so try a few values.</p>
<div class="fld"><label>Examples (made-up scenarios)</label><div class="chips"><button type="button" data-p="2,5,8" class="on">Supply line, found fast</button><button type="button" data-p="5,20,8">Washer hose, found late</button><button type="button" data-p="10,60,8">Broken line, found after an hour</button></div></div>
<div class="g2"><div class="fld"><label for="k1">Leak flow in gallons per minute (0.5 to 30)</label><input type="number" id="k1" value="2" step="0.5"></div><div class="fld"><label for="k2">Minutes until water is off (1 to 240)</label><input type="number" id="k2" value="5" step="1"></div></div>
<div class="fld"><label for="k3">Water price in dollars per 1,000 gallons (0 to 30)</label><input type="number" id="k3" value="8" step="0.5"></div>
</div>

<div class="res" aria-live="polite">
<h2>Result</h2>
<div class="big" id="big">-</div>
<div class="bk"><div><span>Gallons lost</span><b id="a1">-</b></div><div><span>Bathtubs of water</span><b id="a2">-</b></div><div><span>Water cost</span><b id="a3">-</b></div><div><span>Gallons saved with a 2 minute shutoff</span><b id="a4">-</b></div></div>
<p class="vd" id="vd"></p>
</div>

## How it works

Gallons lost are the flow rate times the minutes. Bathtubs are the gallons divided by 40, which is a made-up round figure for a typical tub. The water cost is the gallons divided by 1,000, times the price you enter. The last box shows the gallons that would be saved if the water were shut off after 2 minutes instead. The labels Small spill, Wet floors likely and Large loss use cutoffs of 50 and 500 gallons that this site chose as a rough guide. They do not come from a standard. The example numbers are made up, and real leaks vary.

## What it cannot do

* It cannot measure the flow of a real leak.
* It does not include damage to floors, drywall, cabinets or belongings, which is often a bigger cost than the water.
* It does not count water that stays in the pipes after the valve closes.
* It does not know your water price or your sewer charges.
* It does not replace a visit from a plumber or an insurance adjuster.

Read more: the [shutoffs and valves reference](shutoffs-and-valves-a-homeowners-reference.md) and the [valve tag and map project](valve-tags-and-a-house-shutoff-map-a-30-minute-project.md).
