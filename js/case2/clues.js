// @ts-check
// Chapter 2 evidence and statements.

export const CLUES = {
  F1: { kind: 'clue', name: 'Beach house forensics', desc: "Miller's file on the Malibu beach house: no forced entry, every room tossed, the wall safe opened by combination and left empty. $1,100 cash and the silver left behind. Professional." },
  S_neighbors: { kind: 'statement', name: 'Neighbors: "A look-see"', desc: "Miller: neighbors saw a man matching {mendoza}'s description leaving the beach house the day before the break-in. \"Just a look-see,\" they said. A warning." },
  T_gone: { kind: 'statement', name: 'Miller: "{wayman} has gone dark"', desc: "No one has seen {wayman} for a week. His apartment is clean. Too clean." },
  P1: { kind: 'clue', name: 'Tijuana photo', desc: "A grainy long-lens photo from Miller's informant in Tijuana: {angela}, dark hair, sunglasses, her jacket, stepping out of Cantina El Faro three days ago." },
  T_ricky: { kind: 'statement', name: 'Miller: "Ricky, at Peaches"', desc: "One of {mendoza}'s men, Ricky, low-level muscle, has been spending a lot of time at Peaches, a bar down on the waterfront. He's been asking about {wayman} too." },
  W1: { kind: 'clue', name: 'Beach house key', desc: "Taped inside {wayman}'s washing machine number three: a house key on a tag that reads \"Malibu · 2214 Pelican.\" The beach house." },
  W2: { kind: 'clue', name: 'Peaches napkin', desc: 'A napkin from Peaches, the waterfront bar, in {wayman}\'s handwriting: "R. Thurs, 10pm. Bring the money first."' },
  T_shell: { kind: 'clue', name: 'Beach house owner', desc: '{peaches} followed the shells: Seaview Holdings, owned by the Marisol Trust, paid for out of a Tijuana P.O. box rented to "A. Fleur." {angela}\'s alias from the Belcourt.' },
  T_salas: { kind: 'clue', name: "Ricky's record", desc: 'Ricardo "Ricky" Salas, 29. Two priors, both assault, both dropped. Works the door at Club Mirage. {mendoza}\'s club.' },
  S_ricky: { kind: 'statement', name: 'Ricky: "I mind my own business"', desc: '"I mind my own business. You should too."' },
  T_ricky_talks: { kind: 'statement', name: "Ricky's story", desc: "\"{wayman} got spooked. He took something. Something important. He was supposed to meet me, but he never showed.\" And {mendoza} is asking about an American woman. \"He says she's the key.\"" },
};
