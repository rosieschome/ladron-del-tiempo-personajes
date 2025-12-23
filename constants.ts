import { CharacterGroup } from './types';

export const CHARACTER_GROUPS: CharacterGroup[] = [
  {
    id: 'monjes',
    title: 'Los Monjes de la Historia (Los Oi Dong)',
    description: 'Viven en un valle oculto y se encargan de mover el tiempo de un lado a otro para asegurarse de que la historia suceda.',
    characters: [
      {
        id: 'lu-tze',
        name: 'Lu-Tze (El Barrendero)',
        description: 'Es una leyenda viva, aunque finge ser un simple conserje. Es bajo, calvo, sonríe mucho y es peligrosamente competente.',
        details: [
          'Maestro del Déjà Fu (golpear en el pasado para doler hoy).',
          'Lema: "La regla número uno es no actuar como si fueras la regla número uno".'
        ],
        imageUrl: ''
      },
      {
        id: 'lobsang',
        name: 'Lobsang Ludd',
        description: 'El nuevo aprendiz de Lu-Tze. Es un joven genio con un talento natural inaudito para manipular el tiempo.',
        details: ['Su origen es el gran misterio del libro.'],
        imageUrl: ''
      },
      {
        id: 'marco-soto',
        name: 'Marco Soto',
        description: 'Monje agente de campo en Ankh-Morpork. Tiene una melena de pelo negro y largo muy inusual para un monje.',
        details: ['Insiste en que su pelo es una "entidad separada".'],
        imageUrl: ''
      },
      {
        id: 'qu',
        name: 'Qu',
        description: 'El equivalente a "Q" de James Bond. Diseña artilugios como los Procrastinadores.',
        details: ['Siempre se queja de que Lu-Tze rompe sus inventos.'],
        imageUrl: ''
      },
      {
        id: 'abad',
        name: 'El Abad',
        description: 'El líder supremo. Actualmente vive en el cuerpo de un bebé con la mente de un anciano sabio.',
        details: ['Exige respeto supremo mientras le cambian los pañales.'],
        imageUrl: ''
      }
    ]
  },
  {
    id: 'familia-muerte',
    title: 'La Familia de la Muerte',
    characters: [
      {
        id: 'susan',
        name: 'Susan Sto Helit',
        description: 'La nieta de la Muerte. Pragmática, sensata y usa un atizador de chimenea contra monstruos.',
        details: ['La voz de la razón.'],
        imageUrl: ''
      },
      {
        id: 'muerte',
        name: 'La Muerte',
        description: 'El esqueleto con guadaña y voz en MAYÚSCULAS.',
        details: ['Reúne a los "Viejos Jinetes" para enfrentar la crisis.'],
        imageUrl: ''
      }
    ]
  },
  {
    id: 'reloj',
    title: 'El Eje del Reloj (Ankh-Morpork)',
    characters: [
      {
        id: 'jeremy',
        name: 'Jeremy Clockson',
        description: 'Un relojero genio, pero completamente loco. Obsesionado con la precisión absoluta.',
        details: ['Construyó el reloj de cristal.'],
        imageUrl: ''
      },
      {
        id: 'igor',
        name: 'Igor',
        description: 'El ayudante de Jeremy. Excelente cirujano y ayudante tradicional con muchos puntos de sutura.',
        details: ['Empieza a asustarse de la obsesión de Jeremy.'],
        imageUrl: ''
      }
    ]
  },
  {
    id: 'antagonistas',
    title: 'Los Antagonistas',
    characters: [
      {
        id: 'auditores',
        name: 'Los Auditores de la Realidad',
        description: 'Seres sin cuerpo que odian la vida, la imaginación y el desorden.',
        details: ['Si adquieren personalidad, mueren.'],
        imageUrl: ''
      },
      {
        id: 'myria',
        name: 'Myria LeJean',
        description: 'Una Auditora que toma cuerpo humano y empieza a experimentar sensaciones.',
        details: ['Fascinada por el sabor del chocolate.'],
        imageUrl: ''
      }
    ]
  },
  {
    id: 'otros',
    title: 'Otros Jugadores Importantes',
    characters: [
      {
        id: 'kaos',
        name: 'Ronnie Soak (Kaos)',
        description: 'El quinto jinete del Apocalipsis, ahora lechero. Encarnación del Caos puro.',
        details: ['Enemigo natural de los Auditores.'],
        imageUrl: ''
      },
      {
        id: 'nanny',
        name: 'Nanny Ogg',
        description: 'La bruja de Lancre. Aparece en un flashback crucial.',
        details: [],
        imageUrl: ''
      }
    ]
  }
];