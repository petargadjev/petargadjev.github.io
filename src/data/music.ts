// Music page. Add more pieces to this list; only the poster image loads with
// the page, the YouTube player (privacy-enhanced mode) starts on click.

export interface MusicVideo {
  youtube: string;
  title: string;
  role: string;
  description: string;
  process?: { title: string; text: string }[];
}

export const musicIntro = 'Music I have composed, recorded and produced.';

export const videos: MusicVideo[] = [
  {
    youtube: 'EXcdYwg9vRE',
    title: 'The Running Man',
    role: 'Composer',
    description:
      'Original music for a short animated film by Nikolay Nachev, made for “The Running Ones”, a Plakat Kombinat project that pairs poster art with the personal stories of people fleeing war, terror and political persecution.',
    process: [
      {
        title: 'Theme and structure',
        text: 'The work started on the storyboard, before any animation existed: the concept of the musical theme and the structure of the composition. Each part follows the storytelling and has its own feeling.',
      },
      {
        title: 'Recording',
        text: 'As the storyboard turned into live animation, I recorded material for each part of the composition.',
      },
      {
        title: 'Fitting to picture and mastering',
        text: 'Finally, I adjusted the recorded material and effects to the final animation, and mastered the track.',
      },
    ],
  },
];
