---
title: "Good Strategy for the Last Frontier: Defending Alaska Against Cyberattack"
book: Good Strategy Bad Strategy
author: Richard Rumelt
topics: strategy, Alaska
date: 2026-12-02
---

## Introduction

The next attack on Alaska probably won't come from a bomber or a warship. It will come through a borough email server, a water plant's control panel, or a home router. And the first people to deal with it won't be soldiers. They'll be a city IT person, a utility manager, and regular residents.

In *Good Strategy Bad Strategy*, Richard Rumelt uses General Norman Schwarzkopf's 1991 "left hook" as his model of good strategy. Saddam Hussein braced for a frontal assault and a landing from the sea. Schwarzkopf let him believe it, then quietly moved two corps west and hit the Iraqi line from the side. Rumelt's lesson is that good strategy is simple. It names the real problem, picks one approach, and commits to a few actions that reinforce each other. He calls this the kernel: **diagnosis, guiding policy, and coherent actions**.

Cyber is Alaska's left hook problem in reverse. Our adversaries aren't hitting where we're strong. They go around the military and hit the small, local, underfunded systems that everyone depends on. This essay applies Rumelt's kernel to that problem, with a focus on what local governments and citizens can actually do.

## Diagnosis: Alaska has already been hit

The core problem: Alaska's critical services run on small local systems with thin IT staffs, and foreign attackers specifically hunt for those. This isn't hypothetical. It has already happened here.

| Year | What happened in Alaska | Source |
| --- | --- | --- |
| 2025 | At least four Alaska school districts were caught up in the PowerSchool data breach | [CIS](https://www.cisecurity.org/about-us/media/media-mention/data-breach-affects-thousands-of-alaskan-students-and-school-staff) |
| 2021 | A nation-state-sponsored group broke into the state health department through a vulnerable website; the state notified all Alaskans their data may have been exposed | [GovInfoSecurity](https://www.govinfosecurity.com/post-attack-health-agency-notifying-all-alaskans-a-17578) |
| 2021 | Malware forced the Alaska Court System offline; CourtView, e-filing, payments and video hearings went down for weeks | [Alaska Public Media](https://alaskapublic.org/2021/06/23/qa-hackers-have-penetrated-multiple-alaska-agencies-this-year-heres-what-we-know) |
| 2018 | Ransomware infected 120 of the Mat-Su Borough's 150 servers and roughly 500 to 600 computers, and crippled the City of Valdez; Valdez paid, Mat-Su didn't | [National League of Cities](https://www.nlc.org/article/2019/10/01/how-one-alaskan-borough-stood-up-to-a-cyber-attack/) |

The Mat-Su attack is the one every Alaska town should study. The malware sat inside the network from early May until it went off in late July ([SecLists](https://seclists.org/dataloss/2018/q3/116)). Staff went back to typewriters and handwritten notes. Response costs topped $2 million ([ADN](https://adn.com/alaska-news/mat-su/2018/10/11/price-tag-for-mat-su-cyberattack-now-tops-2-million)).

**What each competitor does:**

- **China: quiet pre-positioning.** The group known as Volt Typhoon has broken into communications, energy, transportation and water systems ([CISA joint advisory](https://www.cyber.gov.au/advisory/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure)). The goal isn't theft. It's being ready to switch things off in a crisis. FBI Director Wray said the aim is to disrupt the military's ability to mobilize ([TechCrunch](https://techcrunch.com/?p=2662372)). In Littleton, Massachusetts, a utility serving about 15,000 people found Volt Typhoon on its network ([The Register](https://www.theregister.com/2025/03/12/volt_tyhoon_experience_interview_with_gm/)). Small towns are not too small to target.
- **Iran: cheap, noisy disruption.** The IRGC-linked group CyberAv3ngers broke into a water authority near Pittsburgh by exploiting default passwords on industrial controllers. Crews had to switch a pump station to manual ([SecurityWeek](https://www.securityweek.com/breaches-by-iran-affiliated-hackers-spanned-multiple-u-s-states-federal-agencies-say/amp/)). Since March 2026 the group has been hitting internet-exposed controllers at local water utilities and municipal governments ([WatchGuard](https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-threat-briefing-cyberav3ngers-activity-increases)). In July 2026, more than 30 Minnesota water systems were hit in a coordinated attack that U.S. officials believe was likely Iranian, though attribution isn't final. A state law enforcement memo said the attackers were trying to drop pipe pressure below safe levels and contaminate drinking water ([Cybernews](https://cybernews.com/security/minnesota-water-systems-cyberattack-iranian-hackers/)).
- **Russia: ransomware and probing.** Many of the biggest ransomware gangs operate out of Russia, protected as long as they serve the state's interests. The BitPaymer ransomware that hit Mat-Su was developed by Evil Corp, a Russian criminal group the U.S. has sanctioned. Russia's intelligence services also use the same playbook of phishing and stolen passwords.

**The crux.** Alaska's towns run water, power, ports, schools and emergency dispatch on systems that are often managed by one or two people. Each one is a door into the whole community. Adversaries know that, and they're already testing the handles.

## Bad strategy to avoid

- **"That's the feds' job."** The FBI and CISA respond after the fact. They don't patch a borough's servers or change a water plant's default password. In Littleton, the utility learned it had been breached from a phone call from the FBI.
- **"That's IT's problem."** Cyber gets handed to one overworked IT person and forgotten. Rumelt would call this a failure to face the challenge. The real decisions, like budgets, vendors and what gets connected to the internet, are made by assemblies, councils and managers.
- **The vague goal.** "Improve our cybersecurity posture" is a wish, not a plan. Nobody knows what to do on Monday.
- **The shopping list.** Buying a fancy security product and calling it done. The Mat-Su borough had antivirus. The malware sat there for months anyway.
- **Secrecy.** After the 2021 attacks, both the court system and the health department kept most details secret ([Alaska Public Media](https://alaskapublic.org/2021/09/30/months-later-details-of-alaska-cyberattacks-remain-a-closely-held-secret)). Some secrecy is necessary. Too much of it means other Alaska towns never learn the lesson.

## Guiding policy

**Proposed policy: make every Alaska community a hard, boring target, and make sure it can keep running on paper when the computers go down.**

That policy makes three choices:

1. **Basics before gadgets.** Most of these attacks worked because of default passwords, unpatched systems and controls left open to the internet. Fix those first, everywhere, before buying anything new. Attackers go for the easy door. Make sure there isn't one.
2. **Plan to fail gracefully.** Assume someone eventually gets in. What matters is whether the water still flows, dispatch still answers, and payroll still goes out. Mat-Su kept working with typewriters. That should be a plan, not an accident.
3. **Neighbors, not islands.** No single small town can afford a full security team. Boroughs, cities, tribes, utilities and school districts can share one. Alaska already does this for disasters through mutual aid. Cyber should work the same way.

**The left-hook parallel.** Our adversaries are going around the strong points to hit the small ones. The answer isn't to out-spend them. It's to close the flank they're aiming at, and that flank is local.

## What local government can do

These actions build on each other. The inventory tells you what to fix. The fixes make the paper plan smaller. The shared team keeps it all going.

| Action | Who | Why it matters |
| --- | --- | --- |
| Inventory everything connected to the internet, especially water, power and harbor controls | Borough and city managers, utilities | You can't protect what you don't know you have. CyberAv3ngers found its targets by searching the internet for exposed controllers. |
| Change every default password and turn on multi-factor login for email and remote access | IT staff, every department | The Aliquippa water attack came down to default passwords. This is the cheapest fix there is. |
| Sign up for CISA's free Cyber Hygiene vulnerability scanning | IT staff | Outside eyes catch what one busy person misses. |
| Keep offline backups and test restoring them | IT staff, finance | Ransomware can't encrypt what isn't plugged in. |
| Write a "paper mode" plan for water, dispatch, payroll and harbor operations | Department heads | The Mat-Su typewriters should be a drill, not a surprise. |
| Create a shared regional cyber team across boroughs, cities, tribes, schools and utilities | Assemblies, Southeast Conference, regional groups | One good team serving ten towns beats ten towns with nobody. |
| Add basic security requirements to every vendor contract and grant | Assemblies, councils, grant committees | Many breaches come through vendors. PowerSchool and the Anchorage police incident both started at a third party ([The Record](https://therecord.media/anchorage-police-takes-servers-offline-after-third-party-attack)). |
| Hold a yearly tabletop exercise with elected officials in the room | Mayors, assemblies, managers | The people who approve budgets should feel what an outage is like before it happens. |
| Publish a short public report after any incident | Managers, councils | Other towns learn, and residents keep trust. |

**Where planning commissions and grant committees fit.** These bodies rarely think about cyber, but they control a lot of the levers. New harbor, water and utility projects can be required to keep control systems off the open internet. Local grants can require basic security from recipients. That's cheap leverage, and it's the kind Rumelt talks about.

## What citizens can do

Citizens are part of this whether they want to be or not. When the FBI took down Volt Typhoon's "KV Botnet," it found the group had hijacked hundreds of small-business and home-office routers in the U.S. to hide its traffic ([TechCrunch](https://techcrunch.com/?p=2662372)). Your router can be part of an attack on someone else.

**At home**

- Replace or update old routers, cameras and smart devices. Change their default passwords.
- Turn on two-step login for email, banking and social media.
- Keep a little cash, a paper list of phone numbers, and a battery radio. If the network goes down, you're not stuck.

**At work or in a small business**

- Back up your important files somewhere offline.
- Ask your IT vendor one question: "If we got ransomware tomorrow, how fast could we be running again?"
- If you run anything for the public, like a harbor, a fuel dock, a clinic or a store, make a paper fallback plan.

**In the community**

- Ask your assembly or council when they last ran a cyber drill. Ask whether the water plant's controls are on the internet.
- Support funding for local IT and shared regional security. It's not glamorous, but it's the actual defense.
- Volunteer. Retired IT folks, students and local techies could form a cyber reserve, like a volunteer fire department for computers.
- Report scams and suspicious messages instead of just deleting them. Patterns show up when people report.

## Why should Alaskans care?

This question doesn't have a clean answer yet, and it's worth asking honestly.

A lot of Alaskans don't feel all that tied to Washington. We like to call ourselves independent, and we also take in a lot of federal money. So why should a borough clerk or a guy with a home router care about a fight between the U.S. and China, Russia or Iran?

Some possible answers, none of them settled:

- **It's not abstract.** A cyberattack doesn't hit "the U.S." It hits your water, your court date, your kid's school records, your paycheck. Alaska has already lived through that.
- **Independence.** Taking care of our own systems is about as independent as it gets. Whoever does the defending usually gets to make the decisions.
- **Nobody else is coming fast.** In a state this spread out, help from outside takes days. Local readiness is the only kind that shows up on time.
- **Home.** The harbors, the fuel docks, the clinics, the small businesses. These are the systems that keep a town alive.

The other side has a point too. Plenty of people would say this is the government's job, they're paid to do it, and we've got enough on our plates. That's fair. But Rumelt's lesson is that a strategy only works when people understand why they're doing it.

Schwarzkopf's plan looked obvious after the fact. Good strategy usually does. So here's the question: if Alaska's systems went dark tomorrow, would your town know what to do, and would you?

## Sources

- Richard Rumelt, *Good Strategy Bad Strategy* (2011): [Penguin Random House](https://www.penguinrandomhouse.com/books/207809/good-strategy-bad-strategy-by-richard-rumelt/9780307886231/)
- [National League of Cities: How one Alaskan borough survived a cyber attack](https://www.nlc.org/article/2019/10/01/how-one-alaskan-borough-stood-up-to-a-cyber-attack/)
- [SecLists: Aftermath of Mat-Su's ransomware attack (2018)](https://seclists.org/dataloss/2018/q3/116)
- [ADN: Mat-Su cyberattack costs top $2 million (2018)](https://adn.com/alaska-news/mat-su/2018/10/11/price-tag-for-mat-su-cyberattack-now-tops-2-million)
- [Alaska Public Media: Hackers penetrated multiple Alaska agencies (2021)](https://alaskapublic.org/2021/06/23/qa-hackers-have-penetrated-multiple-alaska-agencies-this-year-heres-what-we-know)
- [Alaska Public Media: Details of Alaska cyberattacks remain secret (2021)](https://alaskapublic.org/2021/09/30/months-later-details-of-alaska-cyberattacks-remain-a-closely-held-secret)
- [GovInfoSecurity: Health agency notifying all Alaskans (2021)](https://www.govinfosecurity.com/post-attack-health-agency-notifying-all-alaskans-a-17578)
- [CIS: PowerSchool breach affects Alaska school districts (2025)](https://www.cisecurity.org/about-us/media/media-mention/data-breach-affects-thousands-of-alaskan-students-and-school-staff)
- [The Record: Anchorage police take servers offline after vendor attack](https://therecord.media/anchorage-police-takes-servers-offline-after-third-party-attack)
- [CISA et al.: Volt Typhoon joint advisory](https://www.cyber.gov.au/advisory/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure)
- [TechCrunch: Volt Typhoon lurked in U.S. infrastructure for five years](https://techcrunch.com/?p=2662372)
- [The Register: Littleton utility and Volt Typhoon (2025)](https://www.theregister.com/2025/03/12/volt_tyhoon_experience_interview_with_gm/)
- [SecurityWeek: Iran-affiliated breaches spanned multiple states](https://www.securityweek.com/breaches-by-iran-affiliated-hackers-spanned-multiple-u-s-states-federal-agencies-say/amp/)
- [WatchGuard: CyberAv3ngers activity increases (2026)](https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-threat-briefing-cyberav3ngers-activity-increases)
- [Cybernews: Minnesota water systems targeted](https://cybernews.com/security/minnesota-water-systems-cyberattack-iranian-hackers/)
- [SecureWorld: Coordinated cyberattack on Minnesota water systems (2026)](https://www.secureworld.io/industry-news/cyberattack-taps-minnesota-water?hs_amp=true)
- [Recorded Future: Dark Covenant 3.0 — Russia's cybercriminals (2025)](https://www.recordedfuture.com/research/dark-covenant-3-controlled-impunity-and-russias-cybercriminals)
- [Sophos: GOLD DRAKE (Evil Corp) threat profile](https://www.sophos.com/en-us/threat-profiles/gold-drake)
- [CISA: Cyber Hygiene Services](https://www.cisa.gov/cyber-hygiene-services)
