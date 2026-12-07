// @ts-check
// Chapter 7 clues (C_) and statements (S_). Follows story/Chapter-7-Script.md.

export const CLUES = {
  C_left: { kind: 'clue', name: 'The torn photograph (left half)', desc: 'Casa Marisol\'s front steps, 1989. A young {mendoza} at the car door, a young Ortega at the house door, and a hand with a signet ring on Señor Marisol\'s shoulder. From behind the blue tile in Tomás\'s room.' },
  C_right: { kind: 'clue', name: 'The torn photograph (right half)', desc: 'The rest of the man the hand belongs to: Harlan Voss, twelve years younger, shaking Señor Marisol\'s hand. A red stone in the ring. Tomás kept it in a plastic bag inside his shirt for twelve years.' },
  C_offer: { kind: 'clue', name: "Voss's offer", desc: '$250,000 on the Voss & Associates account, signed with a fountain pen. Undated. The price of a photograph, a ticket home for Tomás, and {angela}\'s Interpol notice going away.' },
  C_policy: { kind: 'clue', name: 'The 1988 policy schedule', desc: 'Hartwell & Lowe, policy 88-1176, the Marisol household. "Item 1: twelve stones, old European cut, in a wall safe, study, upper gallery, behind the portrait of Sra. Marisol." Agent of record: H. Voss. Payment on loss: Fideicomiso Marisol, Banco del Istmo, Panamá.' },
  C_deed: { kind: 'clue', name: 'The building deed', desc: '9440 Wilshire Blvd, bought in 1991 by FM Holdings S.A., Panamá, for $3.4 million. Sole tenant: Voss & Associates. FM: Fideicomiso Marisol.' },
  C_trust: { kind: 'clue', name: 'The trust filing', desc: 'Fideicomiso Marisol, registered in Cartagena, 1988. Trustee: "H. V." Received £2.1 million from Hartwell & Lowe in 1990. Dissolved in 1991, balance zero.' },
  C_ledger: { kind: 'clue', name: "Valentin's 1987 ledger", desc: '"Signet ring, 18k, carnelian intaglio, crest of lion and key. For Mr. Harlan Voss. Paid in cash." In Celeste\'s father\'s handwriting.' },
  C_whole: { kind: 'clue', name: 'The whole photograph', desc: 'Both halves joined under {wayman}\'s enlarger. Same paper, same year, the tear matches fiber for fiber. The hand on Señor Marisol\'s shoulder and the man shaking his hand are one man.' },
  C_flight: { kind: 'clue', name: "Voss's flight plan", desc: 'Gulfstream, registered to FM Holdings. Van Nuys to Grand Cayman, Thursday, 6 AM. Two passengers. One of them is a dog.' },

  S_angela_list: { kind: 'statement', name: 'Angela: "He wrote down where everything was"', desc: '"An American came to the house in \'88. He walked through the house with my father and wrote down where everything was. For the insurance company, he said. Including the safe."' },
  S_angela_ring: { kind: 'statement', name: 'Angela: "He said Valentin made the ring"', desc: '"He let me hold his ring once. I was fourteen. He said it was made by the best jeweler in Beverly Hills. Valentin."' },
  S_tomas_english: { kind: 'statement', name: 'Tomás: "He said it in English"', desc: '"If the boy talks, the girl is next." He said it in English, so {mendoza} and Rafael wouldn\'t understand. Papá made us learn English. For the friend in America.' },
  S_miller_wire: { kind: 'statement', name: 'Miller: "Get him to say it, on tape"', desc: '"I can\'t arrest a Beverly Hills lawyer over a photograph of a handshake. I need him to say it. Out loud. On tape."' },
  S_mendoza_plea: { kind: 'statement', name: 'Mendoza: "The plea is Thursday at nine"', desc: '"Fifteen years. I say the robbery was mine, the boy was mine, the courier was mine." The plane leaves at six. The plea is at nine.' },
  S_mendoza_knew: { kind: 'statement', name: 'Mendoza: "He always knew where the stones were"', desc: '"In 1989 he knew which painting. In 2001 he knew which hotel room. How do you think I knew a courier would be on the Belcourt stairs at 8:40? Voss called me."' },
  S_diane_panama: { kind: 'statement', name: 'Diane: "The payout went to a Panama account"', desc: 'Mr. Ashworth at Hartwell & Lowe: the 1990 payout went to the Fideicomiso Marisol, at the Banco del Istmo in Panama, on instructions signed by the agent of record.' },
  S_celeste_ring: { kind: 'statement', name: 'Celeste: "My father made that ring for Harlan Voss"', desc: '"Carnelian intaglio, a lion holding a key. My father made that. I watched him cut the crest."' },
};
