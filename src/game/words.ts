// What Bob Ross says, in captions. These lines were written for this game in
// the spirit of his show. They are not quotations.

export type Moment =
  | 'hello' | 'hint' | 'tree' | 'grove' | 'leafy' | 'cloud' | 'mountain' | 'cabin' | 'sky' | 'flowers' | 'coat'
  | 'mix' | 'mud' | 'wash' | 'squirrel' | 'fire' | 'outside' | 'lake' | 'visit' | 'quiet' | 'noon' | 'gold' | 'sunset' | 'hang';

const LINES: Record<Moment, string[]> = {
  hello: ['Good morning. The canvas is ready, the paint is out, and we have the whole day.', 'Come on in. There is a clean canvas by the window with your name on it.', 'Morning, friend. Let us see what the valley would like to be today.'],
  hint: ['Touch the brush to a colour, then to the canvas. That is really all there is to it.', 'Any brush, any colour. The valley will make room for it.'],
  tree: ['There he is. A happy little tree. Look out the window.', 'That tree looks glad to be here.', 'He was in the brush all along. You just let him out.', 'Look at that. Now he has a view of the lake.'],
  grove: ['A tree likes company. Give him a friend, and give that friend a friend.', 'That is getting to be a proper wood. The birds will be pleased.', 'Little trees, big trees, crooked ones. There is room for them all.'],
  leafy: ['Warm paint makes a leafy tree. Listen to it rustle.', 'That one has been saving that colour all year.'],
  cloud: ['A cloud goes wherever it likes. Yours has picked a good spot.', 'Just little circles. Let it float.', 'Nothing in the world is as free as a cloud.'],
  mountain: ['Now that is a mountain. It feels like it was always there.', 'Hardly any pressure. Let the knife do the work and the snow will follow.', 'Every valley wants something to look up at.'],
  cabin: ['Somebody is home already. See the smoke?', 'A little cabin. I wonder who lives there. You get to decide.', 'Put a lamp in the window and it will look after you all evening.'],
  sky: ['Look at the light change. You did that.', 'A soft sky, blended until it almost disappears.', 'The lake has noticed. It is holding the same colour.'],
  flowers: ['Wildflowers. Nobody planted them, and everybody is glad.', 'A bit of colour in the grass, just for whoever walks by.'],
  coat: ['A second coat. He is standing a little taller now.', 'You can always go back and give a thing more love.'],
  mix: ['Oh, that is a nice colour. I do not think it has a name yet.', 'Leave it a bit streaky. The canvas likes to finish the mixing.', 'Two colours met and became friends.'],
  mud: ['Even the brown ones are useful. The ground is made of colours like that.', 'When it goes a little muddy, that is just the earth asking for a turn.'],
  wash: ['Clean brush, fresh start. Shake it off and have some fun with it.', 'That is my favourite part. Everything in the room gets a little wet.'],
  squirrel: ['He will remember you for that.', 'Our friend on the sill approves of you.', 'Look at those hands. He could hold a brush.'],
  fire: ['Thank you. That takes the chill off.', 'Hear it crackle? That is good company.'],
  outside: ['Go and take a look around. It is your valley.', 'Fresh air is part of painting. Take your time.'],
  lake: ['From down there you can see it the way the fish do.', 'Stand still a while. The water does the rest.'],
  visit: ['I am only putting in a few branches. How is yours coming along?', 'There is no hurry. The light will wait for you.', 'If something lands where you did not mean it, that is just where it wanted to be.', 'Yours will not look like mine, and that is the best thing about it.', 'I like to stop and look out of the window. It does half the work.'],
  quiet: ['We do not make mistakes here. We just find out what the picture is about.', 'Sometimes I only listen to the fire for a bit.', 'The quiet is good, too.', 'You need a little dark so the light has somewhere to show.', 'Take a step back now and then. It looks different from over there.', 'Any place you would like to be, you can paint yourself into it.'],
  noon: ['The mist has gone. You can see clear across to the far bank.'],
  gold: ['Here comes the good light. Everything it touches turns to honey.'],
  sunset: ['The sun is nearly down. A few last touches, and we will hang yours over the fire.'],
  hang: ['There. Right where everyone can see it. That is a fine day of painting.', 'Up it goes. The room looks better already.'],
};

/** Picks lines for a moment without saying the same one twice in a row. */
export class Words {
  private readonly last = new Map<Moment, number>();

  pick(moment: Moment): string {
    const lines = LINES[moment];
    const before = this.last.get(moment) ?? -1;
    let i = Math.floor(Math.random() * lines.length);
    if (i === before) i = (i + 1) % lines.length;
    this.last.set(moment, i);
    return lines[i];
  }
}
