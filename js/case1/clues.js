// @ts-check
// Case 1 evidence and statements. Ids match the design doc (C1..C9).

export const CLUES = {
  C1: { kind: 'clue', name: 'Scuffs going up', desc: 'Two black heel marks on the service stairs, side by side, running *up* the steps. You don\'t fall upstairs. Somebody dragged him.' },
  C2: { kind: 'clue', name: 'Stopped watch', desc: "Marcus Bell's wristwatch. Crystal cracked, hands frozen at 9:12. The body wasn't reported until 9:40." },
  C3: { kind: 'clue', name: 'Camera log', desc: 'Belcourt security log: "Cameras offline 21:05 to 21:35, scheduled maintenance." Signed G. Pruitt. Nothing was on the maintenance calendar.' },
  C4: { kind: 'clue', name: 'Room 1114 key card', desc: 'A Belcourt key card for Room 1114, hidden in Marcus\'s sock. Couriers hide what matters.' },
  C5: { kind: 'clue', name: 'Appraisal copy', desc: 'Valentin & Co.: one loose diamond, 4.1 carats, D color, old European cut. Client "A. Fleur," Hotel Belcourt, Room 1114. Stone and papers returned by courier, 9:00 PM. The case was never found.' },
  G1: { kind: 'clue', name: 'Champagne glass', desc: 'From Room 1114. A lipstick print on the rim, deep plum-red. Somebody who knows makeup could name that shade.' },
  C6: { kind: 'clue', name: 'Sable Rouge lipstick', desc: '{peaches} named the shade on the glass: Sable Rouge, discontinued in 1991. {angela} wore nothing else.' },
  C7: { kind: 'clue', name: 'Key card log', desc: "{peaches} pulled the Belcourt's door log: Gil Pruitt's master card opened the service stairwell door at 9:08 PM." },
  C8: { kind: 'clue', name: 'Valet ticket', desc: "Dez's ticket stub: the Room 1114 guest in the white hat picked up her car at 8:50 PM. Before Marcus ever arrived." },
  C9: { kind: 'clue', name: 'Club Mirage envelope', desc: 'A cash envelope from the concierge desk with a Club Mirage matchbook inside. Somebody paid for information.' },

  S_pruitt: { kind: 'statement', name: 'Pruitt: "In my chair all night"', desc: '"Right here, in that chair, watching those monitors. All night. Didn\'t see a thing."' },
  S_nico: { kind: 'statement', name: 'Nico: "Never saw him"', desc: '"I never saw the courier. Not once. It was very busy."' },
  S_celeste: { kind: 'statement', name: 'Celeste: "Paperwork only"', desc: '"Paperwork. A courier carries paperwork. Nothing of value."' },
  T_dez: { kind: 'statement', name: 'Dez: "Nico sent him to the stairs"', desc: '"Courier came in around nine. Nico pointed him to the service stairs, not the elevators. Who does that?"' },
  T_nico: { kind: 'statement', name: "Nico's confession", desc: '"A man paid me five hundred for Room 1114\'s number and told me to send the courier up the service stairs. He left the money in a Club Mirage envelope."' },
  T_wayman: { kind: 'statement', name: "{wayman}'s tip", desc: '"Belcourt security got new friends at Club Mirage. Uniform, bald on top, bad mustache. Club Mirage is {mendoza}\'s place."' },
  T_registry: { kind: 'statement', name: 'Guest registry', desc: 'Nico, for $40: Room 1114 was "A. Fleur." Checked out at 8:47 PM. Paid cash.' },
  T_fleur: { kind: 'clue', name: 'Fake identity', desc: '"A. Fleur" has no history older than three weeks. Expensive fake ID. Fleur is French for flower.' },
  T_mirage: { kind: 'clue', name: 'Club Mirage owner', desc: "Club Mirage is owned through a shell company whose lawyer also represents {mendoza}." },
};
