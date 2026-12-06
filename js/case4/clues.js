// @ts-check
// Chapter 4 evidence and statements. C_marisol and C_faro carry over from Chapter 3 (a fresh start gets them free).

export const CLUES = {
  C_marisol: { kind: 'clue', name: 'The Marisol stones', desc: 'Twelve matched diamonds, about four carats each, old European cut, stolen from the Marisol family in Cartagena in 1989. Never recovered. There is a federal warrant on them that never expired.' },
  C_faro: { kind: 'clue', name: 'Servicios Faro', desc: 'The Tijuana answering service behind the number on the Room 1114 mirror. Shame left a message there: "Twelve pieces. Sunday. You know who\'s asking."' },
  S_terms: { kind: 'statement', name: '{mendoza}: "All twelve, Wednesday midnight"', desc: '"All twelve stones. Wednesday, midnight. Valentin and Company, Rodeo Drive. Miss Valentin will tell me they are real. Then you get your secretary back." He has {peaches}.' },
  S_marcus: { kind: 'statement', name: '{angela}: "Marcus made the delivery"', desc: '"Marcus brought the stone back to my room at 8:40. He was always on time. They caught him on the stairs on the way down." She gave {mendoza}\'s men the case. Empty.' },
  C_case: { kind: 'clue', name: "{angela}'s makeup case", desc: "A makeup case that rattles like a bag of marbles. Under the mirror in the lid: twelve stones that look exactly like the ones in {wayman}'s sock. The real twelfth is still in the velvet pouch around her neck." },
  C_pink: { kind: 'clue', name: "{peaches}' note", desc: 'Scribbled on {peaches}\' desk calendar, the pen dragged off the page: "Pink matches." She saw something before they took her.' },
  S_sunny: { kind: 'statement', name: '{sunny}: "She bit a man at the Mirage"', desc: '"She bit a guy in the parking lot of the Mirage last night. He\'s getting stitches at County. I didn\'t tell you that."' },
  S_miller: { kind: 'statement', name: 'Miller: "Catch him holding the stones"', desc: '"Pruitt\'s word is a killer\'s word. I need {mendoza} tied to those stones. Physically. In his hands." Anyone caught with the Marisol stones goes away.' },
  C_order: { kind: 'clue', name: "Celeste's work order", desc: 'Valentin & Co., three months ago: twelve copies, old European cut, paste. "Very good paste." Paid in cash. Initialed "A.F."' },
  S_lorraine: { kind: 'statement', name: 'Lorraine: "Pink matchbooks only upstairs"', desc: '"Mirage matchbooks are pink. But they only hand them out upstairs. The office floor. Nobody goes up there unless they\'re carried."' },
  S_told: { kind: 'statement', name: 'Silk: "You told us"', desc: '"Servicios Faro. You left a message. Twelve pieces, Sunday. Mr. {mendoza} paid the answering service more than they make in a year to play it for him."' },
  S_upstairs: { kind: 'statement', name: 'Silk: "Upstairs, until midnight"', desc: '"Upstairs at the Mirage. The office with the green carpet. Two men on the door until midnight Wednesday. At midnight they bring her to Rodeo Drive."' },
};
