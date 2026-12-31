// What Bob Ross says, in captions. These lines were written for this game in
// the spirit of his show. They are not quotations.

export type Moment =
  | 'hello' | 'hint' | 'tree' | 'grove' | 'leafy' | 'cloud' | 'mountain' | 'cabin' | 'sky' | 'flowers' | 'coat'
  | 'mix' | 'mud' | 'wash' | 'squirrel' | 'fire' | 'outside' | 'lake' | 'visit' | 'quiet' | 'noon' | 'gold' | 'sunset' | 'hang'
  | 'forage' | 'petals' | 'grind' | 'petalpaint' | 'acorn' | 'planted' | 'oak' | 'kettle' | 'tea' | 'friend' | 'gift' | 'rain' | 'snow' | 'bow' | 'clear' | 'deer' | 'dusk'
  | 'aim1' | 'aim2' | 'aim3' | 'aim4' | 'aim5';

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
  forage: ['When the brush wants a rest, there are flowers on the porch. Petals make a lovely paint.', 'Some of the best colours are growing outside. Bring me back a few petals.'],
  petals: ['Those will do nicely. The bowl by your easel turns petals into paint.', 'Just a few, and the plant hardly notices. Now for the grinding bowl.'],
  grind: ['Round and round. There it is, a colour with sunshine in it.', 'You made that one yourself. Touch your brush to the dish.'],
  petalpaint: ['Look out there. The butterflies have found it already.', 'Paint made from the meadow goes straight back to the meadow.'],
  acorn: ['Two good homes for an acorn. Our friend on the sill, or a patch of soft ground outside.'],
  planted: ['There is a whole oak folded up in there. Give it the afternoon.', 'Now that is painting with a very slow brush.'],
  oak: ['Would you look at that. Your oak is all grown up, and dropping acorns of its own.'],
  kettle: ['I can hear the kettle. A good fire does that.', 'Kettle is singing, if you fancy pouring a cup.'],
  tea: ['Thank you, friend. That is just right. Here, let me add something to yours.'],
  friend: ['I gave your tree a friend. Everybody needs one.', 'One more little tree, right beside the other. There we are.'],
  gift: ['Look on the sill. He has brought you something for the acorn.', 'He likes to pay his way. There are petals by the window for you.'],
  rain: ['Here comes a little rain. Anything you plant will be glad of it.', 'Rain on the roof. The whole valley is having a drink.'],
  snow: ['Look at it come down. The ground is tucking everything in.'],
  bow: ['Well, there is a rainbow. I could not have put it in a better place myself.'],
  clear: ['And it is through. Everything looks freshly painted.'],
  deer: ['Stay quite still and look by the trees. We have company.', 'The deer have come out. They like what you have done with the place.'],
  dusk: ['Watch the things you painted with petals. The fireflies are coming.'],
  aim1: ['Look at that valley. There is hardly a lonely spot left in it.'],
  aim2: ['Every brush has had a turn. They will sleep well tonight.'],
  aim3: ['The meadow is painted in its own colours now. That is a fine thing.'],
  aim4: ['Two oaks in the ground. Somebody will sit under those one day.'],
  aim5: ['A fed squirrel and a warm cup of tea. That is what I call a good studio.'],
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
