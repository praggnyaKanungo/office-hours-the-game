import type { Mood } from '../game/student.ts'
import type { StudentId } from '../game/students.ts'
import type { Palette, Pixels } from './PixelArt.tsx'

// The pictures of the students, drawn by hand in Piskel. Each one is 20 pixels
// wide and 28 tall, without eyes or a mouth. What each letter means:
//   K outline   S skin     s hands   E ears     C cheeks
//   H hair      T clothes  t clothes detail     P trousers   B shoes
// A color can be used in more than one place: Theo's belt is the color of his hair.
const INK = '#2b2140'

type StudentArt = {
  palette: Palette
  pixels: Pixels
}

export const STUDENT_ART: Record<StudentId, StudentArt> = {
  // A yellow suit with a black belt.
  theo: {
    palette: {
      K: INK, S: '#dba888', s: '#f6cfae', E: '#b97a50', C: '#f59a97',
      H: '#000000', T: '#ffb52e', t: '#fff6e0',
    },
    pixels: [
      '....................',
      '....................',
      '....KKKKKKKKKKKK....',
      '...KHHHHHHHHHHHHK...',
      '..KHHHHHHHHHHHHHHK..',
      '..KHHHHHHHHHHHHHHK..',
      '..KHHSHHHHHHHHHHHK..',
      '..KHSSSSSSSSSSSSHK..',
      '...KSSSSSSSSSSSSK...',
      '..KSSSSSSSSSSSSSSK..',
      '..KESSSSSSSSSSSSEK..',
      '...KSCSSSSSSSSCSK...',
      '...KSSSSSSSSSSSSK...',
      '....KSSSSSSSSSSK....',
      '.....KKSSSSSSKK.....',
      '....KTTKSSSSKTTK....',
      '...KTTTTKKKKTTTTK...',
      '..KTTTTTTHHTTTTTTK..',
      '..KTTKTTTTTTTTKTTK..',
      '..KTTKTTTHHTTTKTTK..',
      '..KTTKTTTTTTTTKTTK..',
      '..KssKHHHttHHHKssK..',
      '...KKKTTTTTTTTKKK...',
      '....KTTTTTTTTTTK....',
      '....KTTTTKKTTTTK....',
      '....KTTTK..KTTTK....',
      '...KHHHHK..KHHHHK...',
      '...KKKKKK..KKKKKK...',
    ],
  },
  // A pink dress over a white shirt, and blue shoes.
  maya: {
    palette: {
      K: INK, S: '#d99a6c', E: '#b97a50', H: '#000000', T: '#e63c82',
      t: '#ffffff', B: '#2878e6',
    },
    pixels: [
      '....................',
      '....................',
      '.....KKKKKKKKKK.....',
      '...KKHHHHHHHHHHKK...',
      '..KKHHHHHHHHHHHHKK..',
      '..KHHHHHHHHHHHHHHK..',
      '.KHHHHHSHHHHHHHHHHK.',
      '.KHHHSSSSSSSSSSHHHK.',
      '.KHHSSSSSSSSSSSSHHK.',
      '.KHSSSSSSSSSSSSSSHK.',
      '.KHESSSSSSSSSSSSEHK.',
      '.KHHSTSSSSSSSSTSHHK.',
      '.KHHSSSSSSSSSSSSHHK.',
      '.KHHHSSSSSSSSSSHHHK.',
      '.KHHHHHSSSSSSHHHHHK.',
      '..KKKKTTSSSSTTKKKK..',
      '...KttTTttttTTttK...',
      '..KtttTTttttTTtttK..',
      '..KttKTTTTTTTTKttK..',
      '..KttKTTTTTTTTKttK..',
      '..KttKTTTTTTTTKttK..',
      '..KSSKTTTTTTTTKSSK..',
      '...KKKTTTTTTTTKKK...',
      '....KTTTTTTTTTTK....',
      '....KTTTTTTTTTTK....',
      '....KtttK..KtttK....',
      '...KBBBBK..KBBBBK...',
      '...KKKKKK..KKKKKK...',
    ],
  },
  // Purple hair and a blue and pink top.
  kit: {
    palette: {
      K: INK, S: '#b97a50', C: '#f59a97', H: '#8e6bd1', T: '#2878e6',
      t: '#e63c82', P: '#38415f', B: '#000000',
    },
    pixels: [
      '....................',
      '....................',
      '....................',
      '.....KKKKKKKKKK.....',
      '....KKHHHHHHHHKK....',
      '...KKHHHHHHHHHHKK...',
      '...KHHHHHHHHHHHHK...',
      '...KHHHHHHSSSSHHK...',
      '...KHHHSSSSSSSHHK...',
      '...KHHSSSSSSSSHHK...',
      '...KHHSSSSSSSSHHK...',
      '...KHCSSSSSSSSCHK...',
      '...KHKSSSSSSSSKHK...',
      '...KHKSSSSSSSSKHK...',
      '...KHKKSSSSSSKKHK...',
      '....KTTKSSSSKTtK....',
      '...KtTtTtTTTtTttK...',
      '..KTTTtttTTTTTTtTK..',
      '..KTTKTtTTtTtTKTTK..',
      '..KtTKTTTTtttTKTTK..',
      '..KttKTTTTTtTTKTtK..',
      '..KSSKtTtTTTTtKSSK..',
      '...KKKPPPPPPPPKKK...',
      '....KPPPPPPPPPPK....',
      '....KPPPPKKPPPPK....',
      '....KPPPK..KPPPK....',
      '...KBBBBK..KBBBBK...',
      '...KKKKKK..KKKKKK...',
    ],
  },
}

/** How the student looks. It adds two faces to the moods from the game rules. */
export type Face = Mood | 'thinking' | 'happy'

/** Every student uses these faces: K is the outline, W white and M the mouth. */
export const FACE_PALETTE: Palette = { K: INK, W: '#ffffff', M: '#a83246' }

type FaceArt = {
  /** These start at row 7. */
  eyes: Pixels
  /** These start at row 11. */
  mouth: Pixels
}

export const FACES: Record<Face, FaceArt> = {
  sure: {
    eyes: [
      '......KK....KK......',
      '.....K........K.....',
      '......KW....WK......',
      '......KK....KK......',
    ],
    mouth: [
      '....................',
      '.......K....K.......',
      '........KKKK........',
    ],
  },
  confused: {
    eyes: [
      '............KK......',
      '......KK............',
      '......KWK...KWK.....',
      '......KKK...KKK.....',
    ],
    mouth: [
      '....................',
      '........KKKK........',
      '....................',
    ],
  },
  figuring_it_out: {
    eyes: [
      '....................',
      '.....KKK....KKK.....',
      '.....KWK....KWK.....',
      '.....KKK....KKK.....',
    ],
    mouth: [
      '........KKKK........',
      '........KMMK........',
      '........KKKK........',
    ],
  },
  thinking: {
    eyes: [
      '....................',
      '.....KKK....KKK.....',
      '......KKK..KKK......',
      '....................',
    ],
    mouth: [
      '....................',
      '.........KK.........',
      '....................',
    ],
  },
  happy: {
    eyes: [
      '....................',
      '.....KKK....KKK.....',
      '.....K.K....K.K.....',
      '....................',
    ],
    mouth: [
      '.......KKKKKK.......',
      '........KMMK........',
      '.........KK.........',
    ],
  },
}

/** Shown for a moment instead of the eyes, starting at row 7. */
export const CLOSED_EYES = [
  '....................',
  '....................',
  '....................',
  '......KKK..KKK......',
]

/** Swaps with the mouth while the student talks, starting at row 11. */
export const TALKING_MOUTH = [
  '........KKKK........',
  '.......KMMMMK.......',
  '........KKKK........',
]
