/*
  Siege Strat Caller data — edit this file to update the meta.
  Season: Y11S4 Operation Vital Signal (Dec 2026)

  OPS:      [name, tier S/A/B/C, roles, one-line note]
  BANPCT:   ranked ban % (drives ban advice + threat order)
  RISING:   ops buffed this season (get a "Y11S4 buff" tag)
  COUNTER:  how to play against each op
  MAPS:     map-wide favoured ops + sites:
            [site name, attack plan, defense plan, site attack ops, site defense ops]
  SLOTS:    the 5 lineup roles per side
  HARDEXEC: ops nudged down for a Gold/Plat stack
*/
/* ---------- Operators ---------- */
// roles attack: hard, support, intel, entry, flank, shield | defense: denial, antiutil, anchor, intel, roam
var OPS = {
 atk: [
  ["Ace","S",["hard"],"SELMA hard breach, opens walls in sections. Most banned attacker on console."],
  ["Thermite","A",["hard"],"Exothermic charge does 220 now. Most reliable full wall opener."],
  ["Maverick","A",["hard","entry"],"Silent torch lines and murder holes; still banned despite the AR-15.50 nerf."],
  ["Hibana","A",["hard"],"X-KAIROS opens walls and hatches from range, great for vertical."],
  ["Thatcher","S",["support"],"EMPs wipe Kaid, Bandit, Mute and Thorn gear before the breach."],
  ["Kali","A",["support"],"LV lances destroy gadgets through walls; reworked CSRX fires faster."],
  ["Twitch","A",["support","intel"],"Shock drones snipe gadgets and scout in prep."],
  ["Brava","B",["support","intel"],"Kludge drone flips or kills their electronics."],
  ["Zero","B",["intel","support"],"Argus cams see through walls and zap gadgets."],
  ["IQ","C",["support"],"Finds electronics through walls for your support player."],
  ["Noor","B",["support","entry"],"Horus Lance breaks shields fast after the mid-season buff."],
  ["Solid Snake","S",["intel"],"Soliton Radar pings defenders. Most banned attacker on PC."],
  ["Dokkaebi","A",["intel"],"Remastered Jegeo Payload plus the XK23; still a ban target."],
  ["Lion","A",["intel"],"EE-ONE-D scans punish anchors who move."],
  ["Iana","A",["intel","entry"],"Hologram clears angles without risking a life."],
  ["Jackal","B",["intel","flank"],"Tracks roamer footprints to kill flanks."],
  ["Deimos","B",["intel"],"Hunts one defender; strong against a lone roamer."],
  ["Grim","A",["entry","intel"],"Bee swarm pings anyone it touches."],
  ["Ram","A",["entry"],"BU-GI rips soft walls and floors. Barbed wire now stops it."],
  ["Ash","A",["entry"],"Breaching rounds and a fast entry kit."],
  ["Zofia","A",["entry"],"Impacts and concussions; M762 recoil eased on controller."],
  ["Buck","A",["entry","vertical"],"Skeleton Key for vertical play from above."],
  ["Sledge","B",["entry","vertical"],"Quiet soft destruction and vertical."],
  ["Flores","B",["entry"],"RCE drones clear utility on site."],
  ["Fuze","B",["entry","vertical"],"Cluster charge clears rooms through floors."],
  ["Striker","B",["entry"],"Flexible gadget pick when your main is banned."],
  ["Rauora","B",["entry"],"D.O.M. panels block lanes for plants."],
  ["Ying","B",["entry"],"Candelas for a hard swing."],
  ["Finka","B",["entry"],"Adrenal surge and revives for trades."],
  ["Blackbeard","B",["entry"],"Rifle shield for holding long angles."],
  ["Nomad","S",["flank"],"Airjabs lock flanks so the team can commit."],
  ["Gridlock","A",["flank"],"Trax Stingers deny roam routes."],
  ["Capitão","B",["flank"],"Fire bolts cut off rotations."],
  ["Montagne","B",["shield"],"Extended shield covers a plant."],
  ["Blitz","B",["shield","entry"],"Flash shield for close-range entry."],
  ["Osa","B",["shield"],"Talon shields make cover on open plants."],
  ["Glaz","C",["entry"],"Long-range picks through smoke."],
  ["Amaru","C",["entry"],"Garra hook for odd entries."],
  ["Nøkk","C",["flank"],"Sneaky flank, beats cameras."],
  ["Sens","C",["entry"],"Light walls cut sightlines on a plant."]
 ],
 def: [
  ["Mira","S",["anchor"],"Black Mirrors on the key wall. Banned in about 87% of PC ranked."],
  ["Kaid","S",["denial"],"Electroclaws deny hard breach. TCSG12 dropped to 50 damage."],
  ["Azami","S",["anchor"],"Kiba barriers rebuild the site. ACS12 dropped to 45 damage."],
  ["Mute","S",["antiutil"],"Jammers stop drones and hard breach."],
  ["Bandit","A",["denial"],"Shock batteries for tricking a breach."],
  ["Jäger","A",["antiutil"],"ADS eats grenades; now has the MBZ-19 (64 rounds)."],
  ["Wamai","A",["antiutil"],"Mag-NETs turn their throwables back."],
  ["Tubarão","B",["denial"],"Zoto canisters freeze breach gadgets."],
  ["Smoke","A",["anchor"],"Gas denies the plant late in the round."],
  ["Thunderbird","A",["anchor"],"Rising: 4 Kóna Stations, 10 s cooldown, clears stuns. MBZ-19."],
  ["Doc","A",["anchor"],"Rising: remote heals and revives from anywhere on the map."],
  ["Goyo","A",["anchor"],"Volcan shields block pushes. TCSG12 nerfed."],
  ["Clash","A",["anchor"],"Shield holds a hallway; taser slows retreats 10%."],
  ["Castle","B",["anchor"],"Barricades to shape the site."],
  ["Rook","B",["anchor"],"Armor for the whole team."],
  ["Warden","B",["anchor"],"Sees through smoke and flashes; now has the MBZ-19."],
  ["Valkyrie","A",["intel"],"Black Eye cams; picked up the Glaive-12."],
  ["Melusi","A",["intel"],"Banshees slow and reveal entries."],
  ["Fenrir","A",["intel"],"Dread mines blind pushes."],
  ["Denari","A",["intel"],"Ranked staple for site intel and denial."],
  ["Lesion","A",["intel"],"Gu mines pressure all round."],
  ["Echo","A",["intel"],"Yokai drones stall plants."],
  ["Maestro","B",["intel"],"Evil Eyes watch and burn. ACS12 nerfed."],
  ["Kapkan","B",["intel"],"Door traps on entry routes."],
  ["Skopós","B",["intel"],"Two-body play for map control."],
  ["Frost","B",["intel"],"Welcome mats under windows."],
  ["Aruni","B",["antiutil"],"Surya gates; her Mk 14 was nerfed."],
  ["Mozzie","B",["antiutil"],"Pests steal drones."],
  ["Thorn","A",["roam","intel"],"Razorblooms punish drones and pushes."],
  ["Vigil","A",["roam"],"Invisible to drones."],
  ["Solis","A",["roam","intel"],"Spec-IO hunts drones and gadgets."],
  ["Ela","B",["roam"],"Grzmot mines for roaming."],
  ["Oryx","B",["roam"],"Fast rotations through walls."],
  ["Caveira","B",["roam"],"Silent step and interrogations."],
  ["Pulse","B",["roam"],"Heartbeat sensor through floors."],
  ["Alibi","B",["roam"],"Prismas fake her position. ACS12 nerfed."],
  ["Tachanka","C",["anchor"],"Fire damage buff to 14 helps a little."],
  ["Sentry","C",["anchor"],"Flexible gadget pick when your main is banned."]
 ]
};
var BANRATE = { // Y11S3.3 ranked Plat+, PC / console
  "Solid Snake":"53% PC, 44% console","Ace":"43% PC, 57% console","Ram":"21% PC, 25% console",
  "Thermite":"15% PC, 21% console","Dokkaebi":"12% PC","Thatcher":"12% PC","Maverick":"9% PC, 10% console",
  "Mira":"87% PC, 84% console","Kaid":"52% PC, 54% console","Azami":"14% PC, 11% console",
  "Mute":"8% PC, 14% console","Bandit":"7% PC, 8% console","Thorn":"7% PC","Valkyrie":"4% PC"
};
var BANPCT = {"Solid Snake":53,"Ace":50,"Ram":23,"Thermite":18,"Dokkaebi":12,"Thatcher":12,"Maverick":10,"Mira":86,"Kaid":53,"Azami":13,"Mute":11,"Bandit":8,"Thorn":7,"Valkyrie":4};
var RISING = new Set(["Doc","Thunderbird","Noor","Jäger","Warden"]);

var COUNTER = {
  // defenders we face on attack
  "Mira":"Open her mirrors from behind with Ace, Hibana or Thermite, or shoot the canister. Don’t peek the glass.",
  "Kaid":"Thatcher EMP or Kali lances before the breach. Twitch drones can pick claws off.",
  "Azami":"Kiba barriers break to Ram, Ash, Buck, Sledge and Zofia. Clear them before planting.",
  "Mute":"Thatcher, Twitch or Kali for jammers. Drone with a second drone after he jams.",
  "Bandit":"Expect tricks. Call the battery, EMP it, then place the charge.",
  "Thorn":"Drone for Razorblooms and shoot them; Thatcher wipes them.",
  "Valkyrie":"Shoot cams when you find them. A second drone pass catches new ones.",
  "Smoke":"Hold the plant from outside his gas, or deny his position before planting.",
  "Thunderbird":"Stuns and concs no longer stop a healed retake. Kill Kóna Stations with Thatcher or Twitch.",
  "Doc":"Downed players can be revived remotely. Finish downs with a headshot and trade fast.",
  "Melusi":"Shoot Banshees through soft walls or EMP them before pushing.",
  "Goyo":"Shoot the Volcan canister from range, not when you’re next to it.",
  "Clash":"Flank her or Noor the shield; Zofia concs help.",
  "Fenrir":"Drone and shoot Dread mines; EMP clears them.",
  "Denari":"Drone and clear his gadgets before you walk the lane.",
  "Jäger":"Throw utility in pairs or EMP the ADS first.",
  "Wamai":"Mag-NETs redirect throwables. EMP or bait them first.",
  "Echo":"Shoot Yokai on the ceiling before the plant.",
  "Lesion":"Walk the plant lane slow and pull Gu mines.",
  // attackers we face on defense
  "Solid Snake":"His radar pings you. Shift after each pulse and play off-angles near the site.",
  "Ace":"Electrify his wall and shoot SELMA off from a headhole. Keep the shooter near the wall.",
  "Ram":"Barbed wire now stops BU-GI. Wire the rooms he’ll come through.",
  "Thermite":"Bandit or Kaid on his wall; shoot the charge if you can see it.",
  "Thatcher":"Jäger or Wamai catch EMPs. Trick after he throws.",
  "Dokkaebi":"Mute and Mozzie make her intel weaker; stay off obvious cameras.",
  "Maverick":"Listen for the torch and pre-fire his holes.",
  "Nomad":"Airjabs guard flanks. Shoot them or take a different route.",
  "Lion":"Don’t move when the scan is up. Plan your rotation around it.",
  "Hibana":"Electrify or jam the wall and hatch; shoot pellets if visible.",
  "Buck":"Reinforce key floors and hatches; watch above you.",
  "Zofia":"Wamai and Jäger eat impacts; avoid stacking in one room.",
  "Iana":"Shoot the hologram, then expect her real swing.",
  "Twitch":"Kill shock drones; Mute stops them.",
  "Kali":"Lances hit gadgets through walls; place gadgets late.",
  "Grim":"Bees reveal you. Back off and re-peek elsewhere.",
  "Montagne":"Flank him or use Clash, Goyo fire or Noor-style splash.",
  "Noor":"Shields lose to his lance now; don’t rely on Clash or Goyo alone."
};

/* ---------- Maps ---------- */
// each: atk/def = map-wide bonus ops; sites: [name, atkPlan, defPlan, atkOps, defOps]
var MAPS = [
 {n:"Bank", atk:["Ace","Thatcher","Solid Snake","Nomad","Ash"], def:["Mira","Kaid","Mute","Valkyrie","Azami"], note:"New rear area by Alley Access gives attackers a faster, covered route.", sites:[
  ["2F Executive Lounge / CEO Office","Take Janitor and Stock early from the roof or skylight, then hard-breach a CEO wall. Use the new area behind the bank by Alley Access for a second push while the first group draws Trump.","Five positions cover each other: Janitor, Stock, Meeting, Trump and E3. Both CEO walls reinforced, headholes from Trump and Janitor onto Curve, and keep E3 shut so rappellers can’t hold the hallway. The new rear access means expect faster 2F hits.",["Ace","Ash"],["Mira","Azami"]],
  ["1F Staff Room / Open Area","Win top floor first, then go vertical onto Staff and Kitchen while a hard breacher opens a Kitchen wall. Clear Electrical and Printer before planting.","Three Kitchen walls reinforced and the fourth holed so Kitchen supports Tellers and Archives. Footholes on the Electrical and Printer walk-ins. Two players contest 2F from Janitor and Trump, then layer down.",["Buck","Sledge"],["Kaid","Valkyrie"]],
  ["B Lockers / CCTV Room","You need a hard breach on the plant wall, so protect it. Hit Red and Blue stairs together and clear Server and E1 above so nobody drops on your plant.","Bunker it. Reinforce the wall at the default plant, keep the wall behind the server rack soft, and cut knee-high holes so there’s no safe plant. Waste time in Server, Open Area and E1, then drop the hatches.",["Thermite","Thatcher"],["Bandit","Mute"]]
 ]},
 {n:"Border", atk:["Ace","Thermite","Lion","Twitch","Buck"], def:["Mira","Kaid","Smoke","Mute","Azami"], sites:[
  ["2F Armory Lockers / Archives","Take East stairs and CCTV first. Smoke or flash Archives for a fast plant, or hard-breach Armory from the hallway. Clear 90 and Fountain, that’s where the crossfire lives.","Crossfire site. Hold long angles through Armory and CCTV with a player out on 90 or Fountain. Triple wall is the aggressive seat; East stairs is the flank that decides how much time you get.",["Ying","Ace"],["Mira","Smoke"]],
  ["1F Bathroom / Tellers","Take 2F (East stairs, Armory) then play vertical onto Tellers. Open a wall on the Customs side for a planting lane, with Thatcher or Twitch on their wall denial.","Layered: hold CCTV and Armory early, then fall back through Fountain with walls closed behind you. Workshop and Bathroom hold against smokes, and East stairs on 2F burns clock.",["Thermite","Buck"],["Kaid","Smoke"]],
  ["1F Ventilation Room / Workshop","Clear Armory above first, it sees your plant. Then hard-breach Workshop or come through Customs. Buck or Sledge from 2F punishes anyone under the hatches.","Widest site. Extend into Bathroom and roam Customs. Hold upstairs but keep the drop open; once the hatches are gone, give up top floor. Armory covers the plant from above.",["Buck","Sledge"],["Valkyrie","Bandit"]]
 ]},
 {n:"Calypso Casino", atk:["Ace","Thatcher","Solid Snake","Ram","Nomad"], def:["Mira","Kaid","Azami","Valkyrie","Melusi"], sites:[
  ["2F Cigar Room / Pool","Use the crane for roof access and Kitchen as an entry. Clear Barista and the Aqua stairs, then breach the Lobby walls. Clear the high holes between the rooms before planting.","Double Lobby walls and both outside Kitchen walls reinforced. Barista gets a reinforcement left and a rotation right to contest it. Waste time on the Aqua stairs, then fall back into Cigar through the headholes.",["Ace","Ash"],["Azami","Mira"]],
  ["1F Bar / Betting","The attacker spawn is right outside the Wine windows, so pressure early. Clear the Roulette and Bathroom extensions, then plant from the Janitor side.","Reinforce the two walls toward Janitor and the Wine wall, with a rotation to hold the windows facing spawn. Extend into Roulette and Bathroom instead of sealing both rooms, and block the long line from the Green stairs.",["Lion","Ram"],["Valkyrie","Melusi"]],
  ["1F Blackjack / Poker","Tequila windows are a common entry, so swing them together with flashes. Take Secret so the rotation can’t be used, then hard-breach an outside wall.","Both outside walls reinforced with a rotation into Secret. High holes between rooms give a C4 on the deep Bar plant; the Roulette wall gets footholes toward Lobby. A smoke player denies the breach and the Tequila window.",["Ying","Thermite"],["Smoke","Kaid"]],
  ["B CCTV / Vault Checkpoint","Big, mostly horizontal basement. Split the Yellow and Green stairs and hard-breach a Vault wall with protection. Clear Server before planting.","All five downstairs. Wall-deny the two Vault walls. Server gets headholes and a rotation, and someone wastes time on the Yellow stairs. Locker wall, both Manager walls and both hatches reinforced.",["Thatcher","Kali"],["Kaid","Bandit"]]
 ]},
 {n:"Chalet", atk:["Thermite","Ace","Buck","Lion","Nomad"], def:["Mira","Bandit","Valkyrie","Smoke","Goyo"], sites:[
  ["2F Master Bedroom / Office","Rappel into the Solarium and Big window rooms, then clear the Mezzanine and Blue stairs. Hard-breach Master or Office and plant away from the Mezzanine headholes.","Solarium wall reinforced as a fighting spot and two Closet walls against the Bathroom windows. The Mezzanine and the top of the Blue stairs form the main crossfire, with Office headholes supporting.",["Ash","Ace"],["Mira","Valkyrie"]],
  ["1F Bar / Gaming Room","Games window and Stock are your lanes. Open walls with a hard breach and use intel to clear the bunker. Vertical from Office is limited because those walls are doubled.","Bunker. Left Stock wall reinforced against the Games window, a Bar wall covers the second site player, and a far-right rotation links them. Both Office walls above are double reinforced.",["Thermite","Lion"],["Mira","Smoke"]],
  ["1F Kitchen / Dining Room","Clear Office and 2F first, that’s where they hold this site from. Then plant by the bushes or Dining with cover, and use Buck or Sledge to deny the upstairs holes.","Won from top floor: an Office half-wall with vertical holes on the door, the Dining table, the hatch and the bush plants. Dining and Trophy walls reinforced with holes to stop jumps.",["Buck","Sledge"],["Goyo","Valkyrie"]],
  ["B Wine Cellar / Snowmobile Garage","Hard-breach a Garage wall while a second group pushes the Main stairs. Clear Boiler, and bring Thatcher for electricity on the Snowmobile walls.","Both Snowmobile walls and the two walls attackers want are reinforced, along with the Dining and Connector hatches. The breach wall stays soft with headholes. Bottom of the Main stairs is a strong hold; contest Boiler early.",["Thermite","Thatcher"],["Bandit","Kaid"]]
 ]},
 {n:"Clubhouse", atk:["Hibana","Ace","Thatcher","Buck","Solid Snake"], def:["Kaid","Mira","Smoke","Valkyrie","Mute"], sites:[
  ["2F Gym / Bedroom","Pressure the windows, clear Gold and Bathroom, then hard-breach toward Gym. Watch the Red stairs flank.","A rotation sits against the windows, the Gym wall is reinforced with footholes, and the Bathroom wall gets a rotation for the wall-denial player. Defenders extend into Cash and onto the Red stairs.",["Ace","Ash"],["Kaid","Valkyrie"]],
  ["2F CCTV / Cash Room","Take Rafters and Master early, then breach CCTV. Kill the drone hunter in Master before your intel phase.","Middle wall under Red reinforced with a rotation right and headholes left. One defender wastes time in Rafters, one holds the floor underneath, and one extends into Master to shoot drones.",["Thermite","Twitch"],["Mira","Mute"]],
  ["B Church / Arsenal Room","Classic execute: open the Kitchen, Stock and Moto hatches from above with Hibana or Maverick, hard-breach Church, and play vertical. Thatcher or Kali for wall and hatch denial.","Plain bunker. All three Church walls, the middle, Blue and both Dirt walls, plus the Kitchen, Stock and Moto hatches reinforced. Box 3 is the anchor; hold Dirt while it’s still five on five.",["Hibana","Maverick"],["Kaid","Bandit"]]
 ]},
 {n:"Coastline", atk:["Ace","Thatcher","Ash","Dokkaebi","Nomad"], def:["Mira","Kaid","Melusi","Azami","Valkyrie"], sites:[
  ["2F Hookah Lounge / Billiards","Most attacks come from VIP. Smoke or flash 90, take Aqua and plant default, with a hard breach on the VIP side.","Rotation right with headholes to hold the 90 hole. Footholes on the Aqua wall leave attackers no cover; the last reinforcements and a rotation go toward VIP.",["Ace","Ash"],["Mira","Melusi"]],
  ["1F Kitchen / Service Entrance","Take 2F, then push Service from outside with a hard breach while another player trades Lobby and Kitchen.","Part of the hold is upstairs: VIP walls reinforced to stop vertical. Kitchen footholes link Lobby. All three Service walls and a Bathroom wall reinforced against outside wallbangs.",["Thermite","Buck"],["Kaid","Smoke"]],
  ["2F Penthouse / Theater","Use the outside bridge and VIP. Clear Luggage and the 90 hole, then breach a VIP wall.","VIP walls and the 90 wall reinforced. The Penthouse rotation goes right because the left side is visible from the outside bridge. Hold Luggage, the 90 hole and the stairs.",["Ace","Dokkaebi"],["Azami","Valkyrie"]]
 ]},
 {n:"Consulate", atk:["Ace","Thatcher","Buck","Lion","Sledge"], def:["Mira","Bandit","Valkyrie","Smoke","Goyo"], sites:[
  ["2F Consul Office / Meeting Room","Enter through the Bathroom window or the Yellow skylight. Clear Spiral and Bathroom, then hard-breach a CEO wall, with one player below to watch the hatch.","Both CEO walls reinforced against the Bathroom window; the Yellow wall stays soft so defenders contest Bathroom and Spiral. Admin walls reinforced, and the hatch opened so a player below stops the CEO window plant.",["Ace","Ash"],["Mira","Valkyrie"]],
  ["1F Exposition Room / Piano Room","Clear 2F above first, they hold from there. Drop the Piano hatch with cover, and use Buck or Sledge to deny the vertical holes.","Two inside, the rest above. The Yellow wall gets footholes and a big rotation so Lounge catches Piano hatch drops. Vertical holes cover the window jump and the deep Exposition plant.",["Buck","Sledge"],["Goyo","Smoke"]],
  ["B Cafeteria / Garage","The Garage wall is the main hard breach, so protect it from Kaid and Bandit. Push Visa or Spiral as a second lane and clear Storage.","Both Garage walls and the Locker hallway wall reinforced. Rotations link Kitchen, Security and Storage; the Computer and Lockers hatches are reinforced.",["Thermite","Thatcher"],["Bandit","Kaid"]]
 ]},
 {n:"Fortress", atk:["Ace","Thatcher","Dokkaebi","Ram","Nomad"], def:["Kaid","Mira","Azami","Melusi","Valkyrie"], sites:[
  ["2F Bathroom / Commander’s Office","Take Old Tower or New Tower. The Bedroom can’t be planted in, so clear the Lobby stairs and plant Office or Bathroom after a hard breach.","Office wall: rotation right, reinforcement left, footholes into Master Bedroom and floor holes over the Lobby door. A rotation into Old Tower lets them shoot drones before sealing it.",["Ace","Lion"],["Mira","Kaid"]],
  ["2F Dormitory / Games Room","Surround it: one group from Old Tower, one from New Tower and Horse. Breach from the Vending side and clear Horse.","Easy to surround, so both edges are contested. A rotation into Old Tower, the breach side reinforced right with footholes toward Vending, and a defender over Horse watches Lobby.",["Ram","Ace"],["Azami","Melusi"]],
  ["1F Hammam / Sitting Room","Old Tower, Laundry and the Showers are the usual lanes. Clear Fountain before you breach.","Contest the Laundry, Fountain and Showers approaches, then layer back into a site built to be sealed off.",["Thermite","Ram"],["Kaid","Valkyrie"]],
  ["1F Waiting Room / Cafeteria","Infirmary is open, so take it and force their crossfire. Clear upstairs over the hatch, then plant Cafeteria.","The hardest site. The Infirmary wall is opened, Oven and Hammam walls reinforced, and footholes cover the hallway. A defender in Fountain stops a push through Oven; one or two above keep the hatch open.",["Buck","Ram"],["Smoke","Goyo"]]
 ]},
 {n:"Kafe Dostoyevsky", atk:["Thermite","Hibana","Buck","Solid Snake","Ash"], def:["Mira","Kaid","Valkyrie","Smoke","Goyo"], sites:[
  ["3F Bar / Cocktail Lounge","Take Cigar and Piano, often through the Red hatch, and you’re steps from the plant. Mira on C1 is the usual setup, so bring a hard breacher to open her mirrors from the back.","Contest Cigar and Piano. C1 wall reinforced as the main position with a rotation beside it; Stacks and a Piano wall reinforced with headholes, and the Ticket walls funnel attackers through Cigar.",["Hibana","Thermite"],["Mira","Azami"]],
  ["2F Reading Room / Fireplace Hall","Clear 3F first, because they play vertical down. Use the Laundry hatch and the White and Brown stairs, and plant Reading with Buck or Sledge opening angles.","Both Reading walls reinforced; Laundry gets high holes instead of a rotation. A Dining rotation supports retakes, and upstairs Stacks and C1 walls let them watch Reading through the floor.",["Buck","Sledge"],["Valkyrie","Smoke"]],
  ["1F Kitchen Service / Kitchen Cooking","Vertical play wins: take 2F and open the floor with Buck, Sledge or Ram. Hard-breach the Garage walls with Thatcher support and clear Bakery and Freezer.","All five downstairs, extending horizontally. Bakery reinforced with a rotation, Freezer soft with low and high holes, and the hatch and double Garage walls reinforced. A Whiskey Bar rotation covers far plants.",["Buck","Ram"],["Kaid","Goyo"]]
 ]},
 {n:"Kanal", atk:["Ace","Thatcher","Solid Snake","Ash","Nomad"], def:["Mira","Kaid","Azami","Valkyrie","Echo"], sites:[
  ["2F Server Room / Radar Room","Cross the bridges under smoke and take the Red stairs and Sky bridge together. Hard-breach the Radar side.","Walls reinforced against Sky bridge wallbangs, footholes for the Red stairs and bridge push, and the rotation on the side the bridge can’t see. Holes onto the bridge let them surprise crossers.",["Ace","Lion"],["Mira","Azami"]],
  ["1F Security Room / Map Room","Take 2F above, then push the Green stairs with flashes and breach Map Room.","Top-floor walls above the site reinforced, with one hatch left soft so defenders can drop and hold from below. Three site walls reinforced with a rotation; footholes watch the Green stairs.",["Thermite","Ying"],["Kaid","Valkyrie"]],
  ["B Kayaks / Supply Room","Push Main stairs and Scuba together, clear the Scuba headholes with utility, then hard-breach a Kayaks wall.","Two walls reinforced with a rotation on the left. In Scuba the left wall is reinforced and the right has headholes covering the stairs and the hatch drop. Both hatches reinforced.",["Ace","Thatcher"],["Bandit","Echo"]]
 ]},
 {n:"Lair", atk:["Ace","Thatcher","Buck","Solid Snake","Ram"], def:["Mira","Kaid","Azami","Mute","Fenrir"], sites:[
  ["2F Master Office / R6 Room","Take Operations first, it anchors every 2F hold. Then hit the Mask walls with two hard breaches, or plant Master Office after clearing Servers.","Operations is the power spot: reinforced left, headholes right, held to waste time. Inner Mask walls double reinforced, Bathroom walls reinforced, and Servers headholes stop the Master Office plant.",["Ace","Thermite"],["Mira","Azami"]],
  ["1F Bunks / Briefing","Clear 2F (Operations and the Bridge side), and the site goes soft. Plant Green pillar with 2F controlled.","Won from above. Outside walls and the Green pillar walls reinforced, four defenders on 2F, and vertical holes on the Green pillar plant, the breach and the Security door.",["Buck","Ram"],["Fenrir","Kaid"]],
  ["B Lab Support / Lab","Take Armory early, it can’t be attacked through the floor. Push the Missile hallway with flashes and clear Security above Lockers.","Two roam above, three in site. The Missile wall stays shut so attackers walk the Missile hallway into crossfire. Armory is reinforced on three sides and contested early.",["Ram","Thatcher"],["Mute","Kaid"]]
 ]},
 {n:"Nighthaven Labs", atk:["Ace","Thatcher","Ram","Solid Snake","Nomad"], def:["Mira","Kaid","Azami","Fenrir","Thunderbird"], sites:[
  ["2F Command Center / Servers","It’s all about the IT walls: two hard breaches plus Thatcher or Kali. Take Rafters and the Aqua hallway to split them.","The most defensible site. Keep the IT walls shut with wall denial as long as possible. Rafters gets a rotation to waste time, then is sealed; the Aqua hallway is reinforced with footholes for a crossfire.",["Ace","Kali"],["Kaid","Mira"]],
  ["1F Kitchen / Cafeteria","Take 2F and the top of the Lobby stairs, then go vertical since the floors are soft. Only use the window jump with flashes.","The Cafeteria corner is the power spot against the Kitchen window, with knee-high Freezer holes covering the jump. The top of the Lobby stairs keeps attackers off vertical.",["Buck","Ram"],["Azami","Thunderbird"]],
  ["1F Storage / Control Room","Take 2F first, then play vertical onto Control. Watch the Storage window late.","Garage outside walls reinforced; rotations link Control with Cargo and Storage. 2F is held like the Servers setup for about 90 seconds before falling back.",["Ram","Sledge"],["Fenrir","Valkyrie"]],
  ["B Assembly / Tank","Split the Exo and Cargo stairs and clear Storage above. Hard-breach an outside wall.","Three outside walls reinforced, footholes in the Animus wall, all hatches reinforced, and holes toward Exo and Cargo to contest both stairs.",["Thermite","Thatcher"],["Kaid","Bandit"]]
 ]},
 {n:"Oregon", atk:["Thermite","Ace","Buck","Ram","Lion"], def:["Mira","Kaid","Smoke","Valkyrie","Goyo"], sites:[
  ["2F Kids’ Dorms / Dorms Main Hall","Big window, Attic and the Master door are the entries. Take Attic, then hit Big window with flashes while Buck plays vertical.","Three up top, two below. Left Kids wall reinforced with footholes toward Big window, the rotation out of the window’s sight, Pit and Closet walls doubled, and the Attic and Kids hatches open.",["Buck","Ace"],["Mira","Smoke"]],
  ["1F Kitchen / Dining Hall","Clear the player at the top of Small Tower first. Hard-breach a Dining wall and use vertical from above.","Held with a player at the top of Small Tower. Both Dining walls reinforced, Showers reinforced right with footholes left, and Kitchen high holes line up with the default plant.",["Thermite","Lion"],["Kaid","Goyo"]],
  ["1F Meeting Hall / Kitchen","Clear the Kids players above, then plant Stage or the Kitchen door.","Three below, two above. The default Kitchen wall, both Split walls and both Stage walls reinforced, with the Kids setup above stopping plants through open hatches.",["Ram","Buck"],["Smoke","Valkyrie"]],
  ["B Laundry Room / Supply Room","Come down Laundry, Freezer and the tower stairs. Flash Freezer and hard-breach the Elbow or Blue Tarps side.","Crossfire site. Elbow reinforced right with a rotation left, Blue Tarps walls doubled, high holes on the tower stairs, and Freezer left open with holes.",["Thermite","Thatcher"],["Bandit","Kaid"]]
 ]},
 {n:"Outback", atk:["Ace","Thatcher","Ram","Solid Snake","Nomad"], def:["Mira","Kaid","Melusi","Azami","Echo"], sites:[
  ["2F Laundry / Piano Room","Take the Games window and the Shark stairs, clear Master, then hard-breach the Piano side.","The rotation between sites goes on the right; the wall next to the bomb is reinforced against the Games window. Bathroom has headholes, Picnic and Games walls are reinforced, and a small hallway rotation lets them retake.",["Ace","Ram"],["Mira","Melusi"]],
  ["2F Party Room / Office","Push the Games door to burn their utility, clear Garage and the Shark stairs, then breach Electrical.","Three Party Room walls reinforced, headholes to hold Games, footholes on the Garage stairs, and both Electrical walls reinforced with a rotation into Garage.",["Thermite","Lion"],["Azami","Kaid"]],
  ["1F Green Bedroom / Red Bedroom","Mostly horizontal since the hatch is reinforced. Push the hallway under smoke and clear the Piano roamer.","A rotation links the rooms and another opens into the hallway to deny the plant. The hatch and the walls under it are reinforced, and Bunks upstairs is reinforced to stop vertical.",["Ram","Ash"],["Echo","Smoke"]]
 ]},
 {n:"Villa", atk:["Ace","Thatcher","Buck","Solid Snake","Nomad"], def:["Mira","Kaid","Valkyrie","Azami","Melusi"], sites:[
  ["2F Aviator Room / Games Room","Clear Statuary and Trophy first, then double-breach Games. The Study window and the 90 hallway give early lines.","The strongest site. Main Games walls double reinforced with footholes beside them; Aviator keeps one wall reinforced and headholes across the other. Statuary and Trophy are held as an extension for about a minute.",["Ace","Thermite"],["Mira","Kaid"]],
  ["2F Trophy Room / Statuary Room","Open the Statuary triple wall with a hard breach, that decides the round. Pressure the Master window at the same time.","Harder to hold. The Statuary triple wall decides it, so keep it shut if possible. Bathroom and closet walls reinforced to contest the Master window, with headholes into Blue.",["Thermite","Thatcher"],["Kaid","Valkyrie"]],
  ["1F Dining Room / Kitchen","Take 2F above and play vertical, then breach from the Kitchen side.","Hold Dining and Kitchen with crossfires and keep players above for vertical denial.",["Buck","Sledge"],["Azami","Smoke"]],
  ["B Art Storage / Old Office","The reworked basement has almost no vertical, so play it horizontally. Watch the Arches hallway from the barrel spot and hard-breach the Old Office walls with Thatcher support. Art Storage is the likely default plant.","Both outside Garage walls reinforced. The two Old Office walls into Garage are the strongest on the site, so keep them shut. Rotations link the side rooms for crossfires and every hatch is reinforced.",["Thermite","Thatcher"],["Bandit","Melusi"]]
 ]}
];

// [key, label, roles that can fill it, what this player does]
var SLOTS = {
  atk:[
    ["hard","Support · hard breach",["hard"],"Last in. Don’t place the charge until anti-gadget calls the wall clean, then call “charge up.”"],
    ["support","Flex-support · anti-gadget",["support"],"Drone the breach wall, kill claws, batteries and jammers, then hold the breach angle."],
    ["intel","Flex-support · intel",["intel"],"Keep your drone alive all round and feed the entries locations using the callout format."],
    ["entry","Entry",["entry"],"Swing only on a drone call, with a partner ready to trade."],
    ["flex","Flex-entry · vertical and flank",["vertical","flank","shield"],"Open floors or lock the flank. Stay on flank duty until the plant is down."]
  ],
  def:[
    ["denial","Anchor · wall denial",["denial"],"Electrify the walls they must open. Against Thatcher, place late. Play to live."],
    ["antiutil","Flex · anti-utility",["antiutil"],"Cover the breach and plant spots with your gadgets, shoot drones early, then anchor."],
    ["anchor","Anchor · site",["anchor"],"Your life is the round. Don’t take first contact; make them come to you."],
    ["intel","Flex · intel and traps",["intel"],"Put gadgets on their entry routes and call every ping."],
    ["roam","Roamer · interference",["roam"],"Stall on their path, burn drones and utility, and fall back before they reach site."]
  ]
};
// ops that punish mistakes or need a lot of coordination; nudged down for a Gold/Plat stack
var HARDEXEC = new Set(["Maverick","Hibana","Kali","Iana","Nøkk","Deimos","Glaz","Caveira","Vigil","Oryx","Alibi","Echo","Skopós","Solis"]);
function teamBonus(side,n){ let b = 0; if(state.mains[side].includes(n)) b += 16; if(HARDEXEC.has(n)) b -= 6; return b; }
var TIERPTS = {S:40,A:30,B:18,C:8};

/* ---------- What each op does this round ----------
   JOB: one practical line per operator, shown as "Your job" on the lineup card. */
var JOB = {
  // attackers
  "Ace":"Wait for the wall to be called clean, then open it with SELMAs in sections: one low for crouch plays, the rest to make a full opening onto site.",
  "Thermite":"Plant your charge on the main reinforced wall only after anti-gadget calls it clean. One charge opens it fully, so pick the wall the plan hits.",
  "Maverick":"Torch silent lines and murder holes into the reinforced wall to pick anchors, or burn a full hole late if the hard breacher dies.",
  "Hibana":"Fire X-KAIROS pellets at the hatch or wall from a safe angle; you can breach from range, so you don't have to stand next to it.",
  "Thatcher":"Stay behind the hard breacher. Throw EMPs at the target wall to wipe Bandit, Kaid and Mute gear, then hold an angle while the charge goes on.",
  "Kali":"Shoot LV lances through the breach wall to clear denial gear from range, then play long angles with the CSRX onto site.",
  "Twitch":"Use shock drones to zap cameras and gadgets around the breach and plant spot, then keep one alive for intel calls.",
  "Brava":"Send Kludge drones into cameras, Kaid claws and Mute jammers to flip or destroy them before the breach.",
  "Zero":"Shoot Argus cams through walls near site for intel, and use them to zap gadgets or watch the flank.",
  "IQ":"Scan the breach wall for electronics and call where they are; shoot what you can see through soft walls.",
  "Noor":"Break deployable shields and hold angles; use the Horus Lance on shields guarding the plant spot.",
  "Solid Snake":"Use the Soliton Radar to track defenders and call positions so entries swing on good info.",
  "Dokkaebi":"Hack phones mid-round to ping roamers and open their cameras for the team; time the call right before the push.",
  "Lion":"Pop EE-ONE-D right as the team pushes or the plant starts so anyone who moves gets marked.",
  "Iana":"Send your hologram in first to draw fire and scout; swing behind it once it spots someone.",
  "Jackal":"Scan footprints to hunt roamers early, then watch the flank while the team hits site.",
  "Deimos":"Track and hunt the roamer bothering your flank so the rest of the team can focus on site.",
  "Grim":"Fire bee swarms into doorways and corners before the entry swings so anyone hiding gets pinged.",
  "Ram":"Use BU-GI on soft walls and floors to open site from new angles; clear barbed wire first.",
  "Ash":"Open soft walls and barricades with breaching rounds, then entry first with a teammate ready to trade.",
  "Zofia":"Open soft walls or stun defenders with concussion rounds right before your team swings.",
  "Buck":"Open floors from above with the Skeleton Key and shoot anchors from upstairs (vertical play).",
  "Sledge":"Open hatches and floors silently with the hammer so the team can play vertical.",
  "Flores":"Drive RCE drones onto site to blow up gadgets and flush anchors before the plant.",
  "Fuze":"Drop cluster charges through floors or walls onto anchor spots before the push. Don't use them next to the defuser hostage spot in hostage modes.",
  "Striker":"Take the gadget your team is missing (usually the one from a banned op) and play entry.",
  "Rauora":"Put D.O.M. panels across lanes that see the plant spot so the planter is covered.",
  "Ying":"Throw Candelas into site right before the entry swings to blind the anchors.",
  "Finka":"Pop Adrenal Surge before the push so the team swings healthy and resists concussion.",
  "Blackbeard":"Use the rifle shield to hold a tight angle on site while the team takes space.",
  "Nomad":"Put Airjabs on flank doors and stairs to stop roamers, then stay on flank duty until the plant is down.",
  "Gridlock":"Lay Trax Stingers across roam routes and the flank so roamers slow down and get heard.",
  "Capitão":"Fire bolts to cut off rotations or burn defenders out of tight anchor spots.",
  "Montagne":"Extend the shield and walk in first to take info and cover the planter.",
  "Blitz":"Push in with the flash shield and blind the anchor at close range for your teammate's trade.",
  "Osa":"Drop Talon shields to make cover at the plant spot in open areas.",
  "Glaz":"Hold long sightlines through smoke and windows; pick defenders as they peek.",
  "Amaru":"Hook up to windows or hatches for a fast surprise entry while the team draws attention.",
  "Nøkk":"Sneak in on a flank without showing on cameras and catch defenders from behind.",
  "Sens":"Fire light walls across sightlines so the planter can't be seen.",
  // defenders
  "Mira":"Place mirrors where anchors can see the attackers' entry and plant spots without being shot; don't peek the glass when they're looking.",
  "Kaid":"Electrify the reinforced walls and hatches they must breach. Against Thatcher, place late so the EMPs miss.",
  "Azami":"Rebuild destroyed walls and block doorways and windows with Kiba barriers to slow their push.",
  "Mute":"Put jammers on the breach walls and near the drone holes into site to stop drones and charges.",
  "Bandit":"Battery the breach walls and trick (pull and replace) when you hear the charge go on.",
  "Jäger":"Place ADS around site where grenades and charges land to catch flashes, frags and gadgets.",
  "Wamai":"Put Mag-NETs where grenades and breaching charges will land to pull them away from site.",
  "Tubarão":"Throw Zoto canisters on the breach walls and plant spots to freeze charges and slow attackers.",
  "Smoke":"Hold site and throw remote gas onto the plant spot to stop the plant.",
  "Thunderbird":"Put Kóna Stations on site so anchors can heal and clear stuns, then anchor yourself.",
  "Doc":"Anchor and heal teammates, including picking them up from downed, to keep numbers up.",
  "Goyo":"Put the fire shields at doorways and plant spots so attackers can't push or plant through them.",
  "Clash":"Hold a hallway into site with the shield and tase attackers to slow them for your teammates.",
  "Castle":"Barricade the doors and windows they need so they must use more utility to get in.",
  "Rook":"Drop armor plates early so the team plays the round with extra protection.",
  "Warden":"Anchor through smoke and flashes; you can see through them when the push comes.",
  "Valkyrie":"Put Black Eyes in spots that see the approach and site entries, then call positions.",
  "Melusi":"Put Banshees on the entry routes into site to slow and reveal pushes.",
  "Fenrir":"Put Dread mines at doorways into site to blind attackers as they push.",
  "Denari":"Set your gadgets across the main entry routes into site so pushes get slowed and pinged, and re-set them when they're destroyed.",
  "Lesion":"Hide Gu mines in doorways and corners on their routes; each hit slows and pings them.",
  "Echo":"Hide Yokai drones above site to stun the planter and spot attackers.",
  "Maestro":"Put Evil Eyes in spots overlooking the plant; zap attackers through the glass.",
  "Kapkan":"Put EDDs on doors and windows the attackers use to enter site.",
  "Skopós":"Use one body to hold site and the other to scout or take map control.",
  "Frost":"Put Welcome Mats under windows and around corners where attackers vault or swing.",
  "Aruni":"Put Surya gates on doorways into site to burn gadgets and damage pushes.",
  "Mozzie":"Capture their drones with Pests and use them for intel on the attack.",
  "Thorn":"Put Razorblooms in corners near entries to punish drones and pushes.",
  "Vigil":"Roam far out and stay hidden from drones (ERC-7); waste their time before they reach site.",
  "Solis":"Use Spec-IO to find and kill drones and gadgets, then roam and harass.",
  "Ela":"Roam with Grzmot mines on their routes and pick off attackers stunned by them.",
  "Oryx":"Roam through walls and hatches with Remah dashes; stall and flank pushes.",
  "Caveira":"Roam silently and interrogate attackers to reveal their team; fall back before they reach site.",
  "Pulse":"Use the heartbeat sensor to find attackers above or below site and shoot through floors.",
  "Alibi":"Place Prismas on their routes to waste time and ping anyone who shoots them.",
  "Tachanka":"Lock down a doorway into site with the shoulder launcher; burn pushes and plants.",
  "Sentry":"Take the gadget your team is missing (often the one from a banned op) and anchor."
};
