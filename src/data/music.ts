// Music page. Add more videos to this list; only the poster image loads with
// the page, the YouTube player (privacy-enhanced mode) starts on click.

export interface MusicVideo {
  youtube: string;
  title: string;
  description: string;
}

export const musicIntro =
  'Music is where I go when the architecture diagrams are done. Here are the pieces I have worked on.';

export const videos: MusicVideo[] = [
  {
    youtube: 'EXcdYwg9vRE',
    title: 'The Running Man',
    // TODO(Petar): describe your part in this piece (composition, performance, sound design…).
    description:
      'A short film by Nikolay Nachev for “The Running Ones”, a Plakat Kombinat project that pairs poster art with the personal stories of people fleeing war, terror and political persecution.',
  },
];
