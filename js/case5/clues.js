// @ts-check
// Chapter 5 evidence and statements. Script: story/Chapter-5-Script.md.

export const CLUES = {
  C_car: { kind: 'clue', name: 'The brown hatchback', desc: 'Parked across from the office three mornings running. Brown, one hubcap, partial plate 2-L-something-something-9. The man inside reads the same newspaper every day. It is from Friday.' },
  C_ricky: { kind: 'clue', name: "Ricky's hatchback (Ricardo Salas)", desc: "{wayman}'s rig ran the partial plate: a brown hatchback registered to Ricardo Salas. Twelve parking tickets, all outside Club Mirage. He has been watching the office since Saturday." },
  C_card: { kind: 'clue', name: "{angela}'s card", desc: 'A Valentin & Co. card with a lipstick kiss, found in the coat pocket with the twelfth stone: "For Marcus\'s family. You\'ll know what to do. A."' },
  C_lab: { kind: 'clue', name: 'The FBI lab report', desc: 'Federal laboratory, on the stones seized at Valentin & Co.: eleven genuine diamonds, one paste copy. The defense wants the Marisol count thrown out at the hearing, Thursday, 9 AM.' },
  C_reward: { kind: 'clue', name: 'The Hartwell & Lowe reward notice', desc: 'Hartwell & Lowe, Underwriters, London. Claim #89-0412, the Marisol Collection, Cartagena. Paid in full, 1990. Standing reward: 10% of recovered value, to whoever brings a stone in through the police.' },
  S_miller: { kind: 'statement', name: 'Miller: "Bring it before Thursday and I won\'t ask"', desc: '"Hypothetically, if somebody walked into my evidence room with it before Thursday, I wouldn\'t ask where it had been. If I found it in somebody\'s office, I\'d ask a lot."' },
  S_diane: { kind: 'statement', name: 'Diane: "A man with a gold chain asked what Marcus left"', desc: '"A man on Saturday. Said he was from the insurance company. Curly hair, gold chain, shirt the color of a bad bruise. He wanted to know if Marcus left anything at the house. Small. Valuable. Maybe in a pouch."' },
  S_angela: { kind: 'statement', name: 'Celeste: "He thinks {angela} has it"', desc: '"{mendoza} came Saturday. He asked who walked out of my shop with your coat. I told him {angela}. I did not tell him the coat came back."' },
  S_reward: { kind: 'statement', name: 'Celeste: "The reward pays whoever brings it in"', desc: '"Hartwell & Lowe posted a reward in 1989: ten percent of any stone recovered, to whoever brings it in. Through the police, with a name on the paperwork. Rewards like that never expire."' },
  S_lorraine: { kind: 'statement', name: 'Lorraine: "Ricky calls somebody every night at ten"', desc: '"To the pay phone. Every night at ten. Short calls. Nothing yet, nothing yet. Last night it was a long call, and he looked like he was going to throw up."' },
  S_ricky: { kind: 'statement', name: 'Ricky: "Wednesday night. He\'s going himself"', desc: '"He thinks {angela} gave it to the widow. Wednesday night, after the kids are asleep, he\'s going over there himself. He doesn\'t trust me to do it."' },
  S_mendoza: { kind: 'statement', name: '{mendoza}: "I always find what\'s mine"', desc: '"I only want one thing in this life, and it\'s very small. It fits in a pocket. A pouch. A sock drawer. I always find what\'s mine." He sat in Shame\'s chair to say it.' },
};
