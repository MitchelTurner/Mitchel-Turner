/** Seasonal status. Edit this when the beat changes. */
export const status = {
  flag: 'Reporting',
  lede: 'Following the school budget gap, and Thursday’s City Council.',
  back: 'The liaison committee met Dec. 1. Rates and the KPU budget are on Thursday’s agenda. Valley Park comes to the Assembly on Dec. 14.',
}

export type CoverageItem = {
  id: string
  when: string
  title: string
  body: string
}

/** What I’m following now. Facts are from the meeting record at ktn.news. */
export const coverage: CoverageItem[] = [
  {
    id: 'school-budget',
    when: 'Tuesday, Dec. 1',
    title: 'The school budget gap',
    body: 'The Assembly–School Board liaison committee met for the first time with its new members. It chose two co-chairs, School Board member Shari Montgomery and Assembly member Dan Ortiz, each by a 4–0 vote. The committee can’t make a binding decision. It reports back to the Assembly and the school board. The district’s business director said the best-case cash flow is about $1.4 to $1.5 million negative at year end, and that assumes about $2.25 million in state supplemental funding. Without it, he said, the gap grows by roughly $2.3 to $2.5 million. Those figures leave out employee contract increases, and the draft revision is not final. The school board has to review it before it goes to the Assembly. The committee meets again Jan. 5, on cash flow, the budget, the audit, and district healthcare.',
  },
  {
    id: 'city-budget',
    when: 'Thursday, Dec. 3',
    title: 'City budget and rates',
    body: 'The agenda lists City Council at 5:30 p.m. at the White Cliff Building. A special budget meeting is also listed at 6 p.m., then the regular meeting. First readings are up for 8 percent increases on sewer, electric, and water. The 2027 KPU budget is back, after a postponement from Nov. 23, with a collective-bargaining update on pay and benefits. Budget and rate adoption is set for Dec. 17. On Dec. 15 the council is due a capital-program update on what was resequenced and why.',
  },
  {
    id: 'valley-park',
    when: 'Monday, Dec. 14',
    title: 'Valley Park',
    body: 'Borough staff said the public works director will bring the Assembly options and rough costs for the Valley Park building, and a request for a contract to rebuild the emergency-exit stairs. A revised agreement on who pays for school capital projects — borough school CIP versus the district’s minor maintenance — is headed to the Assembly, then the school board. Staff were not sure of the day: Dec. 14 or Jan. 4. An Assembly policy meeting on Jan. 29 is expected to focus on the Valley Park options and ask for direction.',
  },
  {
    id: 'cruise-fees',
    when: 'Through next spring',
    title: 'Cruise fees',
    body: 'The city’s agreement with CLIA took effect Oct. 6 and runs five years. Either side can leave with 30 days’ written notice. Docked-ship fees are $13 per passenger in 2026, rising about 62 percent by 2029. Port fee revenue was described as growing from about $15 million in 2026 to $25 million in 2029, before berth 4 lease payments. Once a year the city and CLIA review other uses of the passenger wharfage fees. The city’s written proposal is due Feb. 1, the final list April 1, and CLIA’s reply by May 1. They meet again around April 20 with a five-year port capital plan.',
  },
]

export const INSTAGRAM_URL = 'https://instagram.com/realmitchelturner'
export const FACEBOOK_URL = 'https://facebook.com/realmitchelturner'
export const PHONE_DISPLAY = '+1 907 617 5774'
export const PHONE_TEL = 'tel:+19076175774'
