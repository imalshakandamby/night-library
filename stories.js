// Children's stories for the books on the shelf.
// Each section: text (HTML; <q class="g"> and <q class="b"> are coloured dialogue) and a scene for the illustration.
window.STORIES = {
  "moon-glow": {
    title: "The Moon Who Lost Her Glow", emblem: "moonstar",
    sections: [
      { text: `High above the sleepy forest lived a gentle Moon. Every night she shone so brightly that the owls could read and the mice could find their way home. But one evening, she woke up dim and grey.`,
        scene: { t: "night", p: "forest", props: [["moon", 240, 50, 1.1]], c: [["owl", 110, 190, 1.4]] } },
      { text: `<q class="g">“Why are you so quiet tonight?”</q> asked Little Owl. <q class="b">“I gave away all my light,”</q> sighed the Moon. <q class="b">“Now I have none left for myself.”</q>`,
        scene: { t: "night", p: "meadow", props: [["moon", 200, 55, .9]], c: [["owl", 90, 190, 1.3], ["mouse", 160, 194, 1.2]] } },
      { text: `So Little Owl and Mouse had an idea. They called every firefly in the forest, and one by one the tiny lights flew up, up, up into the sky to sit beside the Moon and keep her company.`,
        scene: { t: "night", p: "forest", props: [["fireflies", 120, 120, 1.4], ["fireflies", 210, 80, 1.2], ["moon", 250, 45, .9]], c: [["owl", 80, 192, 1.2], ["mouse", 150, 194, 1.1]] } },
      { text: `Warm and happy, the Moon began to glow again, softer and sweeter than ever before. <q class="b">“Thank you, little friends,”</q> she whispered, and her silver light tucked the whole forest into bed.`,
        scene: { t: "night", p: "meadow", props: [["moon", 160, 60, 1.4], ["star", 70, 40, 1], ["star", 260, 30, .8]], c: [["owl", 110, 192, 1.2], ["mouse", 200, 195, 1.1, true]] } },
    ],
    moral: "When we give our light to others, friends will always help us shine again." },

  "hedgehog-garden": {
    title: "Grandma Hedgehog's Garden", emblem: "sprig",
    sections: [
      { text: `Grandma Hedgehog had the prettiest garden in the valley, full of mint, thyme and tiny pink roses. But this spring, her back was sore, and the weeds grew taller than she was.`,
        scene: { t: "day", p: "garden", props: [["cottage", 250, 172, 1.1], ["sun", 60, 45, .8]], c: [["hedgehog", 130, 192, 1.4]] } },
      { text: `Little Bunny hopped by with a basket. <q class="g">“Can I help you, Grandma?”</q> he asked. <q class="b">“Oh, my dear,”</q> she smiled, <q class="b">“I would love that very much.”</q>`,
        scene: { t: "day", p: "garden", props: [["basket", 200, 196, 1]], c: [["hedgehog", 100, 192, 1.3], ["bunny", 170, 192, 1.2, true]] } },
      { text: `Every morning, Bunny pulled weeds and watered the seeds, while Grandma told him the names of every herb and what each one was good for. Lavender for sleep. Chamomile for tummy aches. Mint for fun.`,
        scene: { t: "dawn", p: "garden", props: [["sprout", 210, 196, 1.3], ["sprout", 240, 198, 1.1]], c: [["bunny", 150, 192, 1.2], ["hedgehog", 80, 194, 1.2]] } },
      { text: `By summer, the garden was blooming again. Grandma Hedgehog made a big pot of mint tea, and they sat together in the sunshine, sharing stories and the sweetest strawberries.`,
        scene: { t: "sunset", p: "garden", sunx: 250, props: [["flowers", 230, 190, 1.4]], c: [["hedgehog", 110, 192, 1.3], ["bunny", 170, 192, 1.2, true]] } },
    ],
    moral: "A little help, given with love, can make a whole garden grow." },

  "littlest-star": {
    title: "The Littlest Star", emblem: "starburst",
    sections: [
      { text: `In a sky full of big, bright stars, there was one very small star named Pip. Pip twinkled as hard as she could, but nobody on the ground ever seemed to notice her.`,
        scene: { t: "night", p: "sky", props: [["star", 80, 60, 2.2], ["star", 220, 50, 2], ["star", 160, 120, .8], ["cloud", 260, 170, 1]] } },
      { text: `One night, a little fox got lost in the snowy hills. The big stars were hidden behind clouds. Only Pip, peeking through a tiny gap, could still be seen.`,
        scene: { t: "night", p: "snowhill", props: [["raincloud", 120, 60, 1.6], ["raincloud", 230, 50, 1.4], ["star", 178, 40, .9]], c: [["fox", 150, 196, 1.3]] } },
      { text: `<q class="g">“I may be small, but I can help!”</q> said Pip, and she shone her very brightest. The little fox looked up and followed her twinkle all the way across the hills.`,
        scene: { t: "night", p: "snowhill", props: [["star", 250, 45, 1.3], ["pine", 60, 175, 1]], c: [["fox", 170, 196, 1.3]] } },
      { text: `Soon he was home, safe in his warm den. <q class="b">“Thank you, little star,”</q> he whispered. From then on, Pip never worried about her size again.`,
        scene: { t: "night", p: "forest", props: [["door", 200, 190, 1.1], ["star", 120, 50, 1.2]], c: [["fox", 120, 194, 1.2]] } },
    ],
    moral: "Even the smallest light can show someone the way home." },

  "kitten-potion": {
    title: "Midnight's Bubbling Potion", emblem: "flask",
    sections: [
      { text: `Midnight was a curious black kitten who lived above an old potion shop. Every night she watched the bubbling pots and dreamed of making a potion all by herself.`,
        scene: { t: "home", p: "home", props: [["cauldron", 180, 190, 1.3]], c: [["kitten", 100, 192, 1.4]] } },
      { text: `So she tossed in a feather, a moonbeam and three drops of dew. The pot fizzed and popped, and out floated a cloud of rainbow bubbles that filled the whole room!`,
        scene: { t: "home", p: "home", props: [["cauldron", 160, 192, 1.3], ["rainbow", 160, 150, .7]], c: [["kitten", 80, 194, 1.3]] } },
      { text: `Frog hopped in through the window. <q class="b">“What a mess!”</q> he croaked. <q class="g">“Oh no,”</q> said Midnight, <q class="g">“I only wanted to make something wonderful.”</q>`,
        scene: { t: "night", p: "home", props: [["cauldron", 200, 192, 1.2]], c: [["kitten", 90, 194, 1.3], ["frog", 150, 194, 1.2, true]] } },
      { text: `Frog laughed and popped a bubble with his tongue. <q class="b">“But this IS wonderful!”</q> Together they danced among the bubbles until the sun came up, and they cleaned up together too.`,
        scene: { t: "dawn", p: "home", props: [["rainbow", 160, 160, .9]], c: [["kitten", 120, 194, 1.3], ["frog", 190, 194, 1.2, true]] } },
    ],
    moral: "Mistakes can turn into the happiest surprises when we share them with a friend." },

  "crystal-cave": {
    title: "The Crystal Cave", emblem: "crystal",
    sections: [
      { text: `Big Bear was scared of the dark. So when his little friend Mouse wanted to explore the Crystal Cave, Bear's paws began to tremble.`,
        scene: { t: "day", p: "forest", props: [["rock", 230, 190, 2.4]], c: [["bear", 110, 192, 1.4], ["mouse", 170, 194, 1.1, true]] } },
      { text: `<q class="b">“Don't worry,”</q> squeaked Mouse. <q class="b">“I'll hold your paw.”</q> And so, step by tiny step, they tiptoed into the shadows together.`,
        scene: { t: "cave", p: "cave", c: [["bear", 140, 196, 1.3], ["mouse", 190, 198, 1.1]] } },
      { text: `Suddenly, the whole cave began to sparkle. Purple, pink and blue crystals glowed all around them, like a sky full of stars hidden under the ground.`,
        scene: { t: "cave", p: "cave", props: [["crystal", 90, 196, 1.3], ["crystal", 240, 196, 1.5], ["crystal", 170, 80, .8]], c: [["bear", 150, 198, 1.2], ["mouse", 200, 199, 1]] } },
      { text: `<q class="g">“It's beautiful,”</q> whispered Bear. He wasn't scared anymore. Being brave, he learned, doesn't mean not being afraid. It means having a friend beside you.`,
        scene: { t: "cave", p: "cave", props: [["crystal", 230, 196, 1.4]], c: [["bear", 130, 198, 1.3], ["mouse", 175, 199, 1, true]] } },
    ],
    moral: "Courage grows bigger when we hold hands with a friend." },

  "acorn-fly": {
    title: "The Acorn Who Wanted to Fly", emblem: "acorn",
    sections: [
      { text: `At the top of a tall oak tree lived a little acorn who loved watching the birds. <q class="g">“One day,”</q> he said, <q class="g">“I'm going to fly too!”</q>`,
        scene: { t: "day", p: "meadow", props: [["tree", 160, 190, 1.6], ["acorn", 150, 110, 1]], c: [["bird", 230, 120, 1.2, true]] } },
      { text: `When autumn came, the wind shook the branches and the acorn tumbled down, down, down into the soft earth. <q class="g">“Oh no,”</q> he cried. <q class="g">“Now I'll never fly.”</q>`,
        scene: { t: "sunset", p: "meadow", props: [["leaves", 140, 196, 1.4], ["acorn", 170, 196, 1.1]], c: [["mouse", 220, 196, 1.1, true]] } },
      { text: `All winter he slept under the snow. Then, in spring, something magical happened. A tiny green shoot pushed up through the ground and reached for the sky.`,
        scene: { t: "dawn", p: "meadow", props: [["sprout", 160, 196, 1.6]], c: [["bird", 220, 194, 1, true]] } },
      { text: `Years later, the acorn had become a great oak himself. And every day, birds came to rest and sing in his branches, and he felt like he was flying with every one of them.`,
        scene: { t: "day", p: "meadow", props: [["tree", 160, 192, 2], ["nest", 175, 95, 1]], c: [["bird", 120, 98, 1, false]] } },
    ],
    moral: "Everyone grows in their own way and their own time." },

  "fox-lantern": {
    title: "Fox and the Lantern Night", emblem: "lantern",
    sections: [
      { text: `Once a year, the forest animals held the Lantern Night, when everyone carried a glowing lantern through the woods. Little Fox couldn't wait.`,
        scene: { t: "sunset", p: "forest", c: [["fox", 150, 194, 1.4]] } },
      { text: `But on the way, Fox noticed Old Owl sitting alone on a stump, with no lantern at all. <q class="b">“My eyes are too tired to make one,”</q> Owl said quietly.`,
        scene: { t: "night", p: "forest", props: [["lantern", 120, 186, 1], ["rock", 210, 196, 1.4]], c: [["fox", 110, 194, 1.2], ["owl", 210, 182, 1.1, true]] } },
      { text: `Fox thought for a moment, then held out his own lantern. <q class="g">“Let's share mine,”</q> he said. <q class="g">“It's big enough for two.”</q>`,
        scene: { t: "night", p: "forest", props: [["lantern", 160, 182, 1.2]], c: [["fox", 130, 194, 1.2], ["owl", 190, 192, 1.1, true]] } },
      { text: `Side by side, they joined the glowing parade. And everyone agreed that the warmest light that night came from the lantern carried by two friends.`,
        scene: { t: "night", p: "meadow", props: [["lantern", 60, 170, .8], ["lantern", 250, 168, .8], ["lantern", 160, 180, 1.1]], c: [["fox", 135, 194, 1.2], ["owl", 185, 192, 1.1]] } },
    ],
    moral: "Sharing makes every light shine brighter." },

  "sleepy-owl": {
    title: "The Sleepy Little Owl", emblem: "owl",
    sections: [
      { text: `Hoot was a little owl with a big problem. Owls are supposed to stay awake all night, but every time the moon came up, Hoot's eyes went heavy and his head went nod, nod, nod.`,
        scene: { t: "night", p: "forest", props: [["moon", 240, 50, 1]], c: [["owl", 150, 190, 1.5]] } },
      { text: `<q class="b">“What's wrong with me?”</q> he asked Bunny, who was just waking up for the day. <q class="g">“Maybe nothing,”</q> said Bunny. <q class="g">“Maybe you're a morning owl!”</q>`,
        scene: { t: "dawn", p: "meadow", sunx: 250, c: [["owl", 110, 192, 1.3], ["bunny", 180, 192, 1.2, true]] } },
      { text: `So Hoot tried staying up in the daytime. He watched the butterflies dance and the flowers open. He'd never seen colours so bright!`,
        scene: { t: "day", p: "garden", props: [["sun", 260, 40, .8], ["bee", 200, 120, 1.4]], c: [["owl", 140, 192, 1.4]] } },
      { text: `From then on, Hoot was the only morning owl in the forest, and the happiest. Because being different, he found, was simply being himself.`,
        scene: { t: "day", p: "meadow", props: [["tree", 70, 190, 1.2], ["flowers", 240, 190, 1.3]], c: [["owl", 160, 190, 1.4], ["bunny", 220, 192, 1.1, true]] } },
    ],
    moral: "It's okay to be different. Being yourself is the best way to be." },

  "bumble": {
    title: "Bumble's Busy Day", emblem: "bee",
    sections: [
      { text: `Bumble the bee was always in a hurry. Buzz to the roses! Buzz to the daisies! Buzz, buzz, buzz! She never stopped, not even to say hello.`,
        scene: { t: "day", p: "garden", props: [["bee", 150, 110, 2], ["flowers", 220, 186, 1.4]] } },
      { text: `One day she zoomed so fast that she bumped right into Frog's lily pad and tumbled into the pond. <q class="b">“Whoa there, little one!”</q> croaked Frog.`,
        scene: { t: "day", p: "pond", props: [["bee", 205, 178, 1.6]], c: [["frog", 150, 194, 1.4]] } },
      { text: `Frog helped her dry her wings in the sun. <q class="b">“Why are you always rushing?”</q> he asked. <q class="g">“I don't know,”</q> said Bumble. <q class="g">“I've never stopped long enough to think about it.”</q>`,
        scene: { t: "day", p: "pond", props: [["bee", 180, 170, 1.6], ["sun", 260, 45, .7]], c: [["frog", 130, 194, 1.4]] } },
      { text: `So Bumble sat with Frog and watched the clouds float by. It was the nicest afternoon she'd ever had. And she still made plenty of honey, just a little more slowly.`,
        scene: { t: "sunset", p: "pond", props: [["bee", 175, 175, 1.5], ["cloud", 80, 60, 1]], c: [["frog", 130, 194, 1.3]] } },
    ],
    moral: "Slowing down helps us notice the beautiful things around us." },

  "turtle-time": {
    title: "The Turtle Who Took His Time", emblem: "shell",
    sections: [
      { text: `Tobias the turtle did everything slowly. He ate slowly, walked slowly and even blinked slowly. The other animals teased him: <q class="b">“Hurry up, slowpoke!”</q>`,
        scene: { t: "day", p: "meadow", c: [["turtle", 120, 194, 1.5], ["bunny", 210, 192, 1.1, true]] } },
      { text: `One day, Bunny raced off to find the sweetest berries in the valley. He ran so fast that he didn't see the signs, the paths or the little bridge over the stream.`,
        scene: { t: "day", p: "forest", c: [["bunny", 200, 192, 1.3]] } },
      { text: `Soon Bunny was lost. But Tobias, walking slowly behind him, had noticed every tree, every rock and every flower along the way. <q class="g">“Follow me,”</q> he said kindly.`,
        scene: { t: "sunset", p: "forest", props: [["rock", 60, 196, 1.2]], c: [["turtle", 120, 196, 1.4], ["bunny", 190, 192, 1.2, true]] } },
      { text: `Step by careful step, Tobias led Bunny all the way home. <q class="b">“I'm sorry I called you slow,”</q> said Bunny. <q class="g">“That's okay,”</q> smiled Tobias. <q class="g">“Slow is how I see the world.”</q>`,
        scene: { t: "sunset", p: "meadow", props: [["door", 230, 190, 1]], c: [["turtle", 110, 196, 1.3], ["bunny", 160, 192, 1.1]] } },
    ],
    moral: "Taking your time can help you see what others miss." },

  "rainy-puddle": {
    title: "The Rainy Day Puddle", emblem: "cloudrain",
    sections: [
      { text: `It had been raining for three whole days, and Bunny was grumpy. <q class="g">“I can't play outside,”</q> she grumbled, pressing her nose against the window.`,
        scene: { t: "rain", p: "home", c: [["bunny", 130, 192, 1.4]] } },
      { text: `Then she heard a happy sound: <q class="b">“Ribbit! Splash! Ribbit!”</q> Outside, Frog was jumping from puddle to puddle, laughing his head off.`,
        scene: { t: "rain", p: "meadow", props: [["puddle", 170, 196, 1.2], ["puddle", 60, 204, .7]], c: [["frog", 170, 190, 1.3]] } },
      { text: `<q class="b">“Come out!”</q> called Frog. <q class="b">“Rain is the best weather of all!”</q> So Bunny put on her red umbrella and stepped into the very first puddle. Splash!`,
        scene: { t: "rain", p: "meadow", props: [["puddle", 150, 198, 1.3], ["umbrella", 132, 150, 1.5]], c: [["bunny", 120, 194, 1.2], ["frog", 200, 194, 1.2, true]] } },
      { text: `They splashed until the clouds drifted away and a rainbow stretched across the sky. Bunny smiled. Maybe rainy days weren't so bad after all.`,
        scene: { t: "day", p: "meadow", props: [["rainbow", 160, 150, 1.3], ["puddle", 160, 200, 1]], c: [["bunny", 120, 194, 1.2], ["frog", 200, 194, 1.2, true]] } },
    ],
    moral: "Every kind of day has its own kind of fun." },

  "secret-key": {
    title: "The Key to the Little Door", emblem: "key",
    sections: [
      { text: `While digging in the garden, Mouse found a tiny golden key. It was old and shiny, and it seemed to hum a little song when she held it.`,
        scene: { t: "day", p: "garden", props: [["key", 170, 192, 1.4]], c: [["mouse", 120, 194, 1.4]] } },
      { text: `She searched everywhere for the door it might open. Not the barn door. Not the cupboard. Not even Bear's honey jar. <q class="b">“Maybe it's a magic key,”</q> said Bear.`,
        scene: { t: "day", p: "forest", c: [["mouse", 120, 196, 1.2], ["bear", 200, 194, 1.3, true]] } },
      { text: `At last, at the roots of the oldest tree, they found a little round door, no bigger than a teacup. The key fit perfectly. Click!`,
        scene: { t: "sunset", p: "forest", props: [["door", 170, 194, .8]], c: [["mouse", 120, 196, 1.2], ["bear", 230, 194, 1.2, true]] } },
      { text: `Inside was a room full of letters, written by animals long ago, each one sharing a kind wish for whoever found them. Mouse and Bear read them all, and then wrote one of their own.`,
        scene: { t: "home", p: "home", props: [["letter", 160, 170, 1.4], ["letter", 200, 180, 1.1]], c: [["mouse", 110, 194, 1.2], ["bear", 240, 194, 1.2, true]] } },
    ],
    moral: "The best treasures are the kind words we leave for others." },

  "pumpkin-moon": {
    title: "Pumpkin and the Harvest Moon", emblem: "pumpkin",
    sections: [
      { text: `In Hedgehog's garden grew one round, orange pumpkin. It was small and a little bit lumpy, and all the other vegetables said it would never win the Harvest Fair.`,
        scene: { t: "day", p: "garden", props: [["pumpkin", 170, 194, 1.6]], c: [["hedgehog", 110, 194, 1.2]] } },
      { text: `<q class="g">“I love it just the way it is,”</q> said Hedgehog, and he talked to it every evening under the big harvest moon. Fox thought he was a little silly.`,
        scene: { t: "night", p: "garden", props: [["moon", 240, 50, 1.2], ["pumpkin", 160, 194, 1.6]], c: [["hedgehog", 110, 194, 1.2], ["fox", 220, 194, 1.1, true]] } },
      { text: `On the day of the fair, the pumpkin wasn't the biggest or the roundest. But when Hedgehog carved a smiling face and put a candle inside, it glowed like a tiny sun.`,
        scene: { t: "sunset", p: "meadow", props: [["pumpkin", 160, 194, 1.8], ["lantern", 230, 186, .8]], c: [["hedgehog", 100, 194, 1.2]] } },
      { text: `Everyone gathered around its warm glow, even Fox. <q class="b">“It's the best pumpkin here,”</q> he admitted. And Hedgehog's little lumpy pumpkin won the prize for Most Loved.`,
        scene: { t: "night", p: "meadow", props: [["pumpkin", 160, 194, 1.8], ["moon", 250, 50, 1]], c: [["hedgehog", 100, 194, 1.2], ["fox", 220, 194, 1.2, true]] } },
    ],
    moral: "Love makes ordinary things glow." },

  "tallest-tree": {
    title: "The Tallest Tree", emblem: "tree",
    sections: [
      { text: `At the edge of the forest stood the tallest tree of all. It could see over the hills and far beyond, but it felt lonely up there, so far from the ground.`,
        scene: { t: "day", p: "forest", props: [["tree", 170, 192, 2.2]] } },
      { text: `One windy day, a little bird with a hurt wing landed on its lowest branch. <q class="b">“May I rest here?”</q> she chirped. <q class="g">“Of course,”</q> rustled the tree.`,
        scene: { t: "day", p: "meadow", props: [["tree", 160, 192, 2]], c: [["bird", 190, 130, 1.2, true]] } },
      { text: `The tree sheltered her from the rain and the wind. Bear brought berries, and soon a whole family of animals came to visit the tall tree every day.`,
        scene: { t: "rain", p: "meadow", props: [["tree", 160, 192, 2], ["basket", 220, 196, 1]], c: [["bird", 175, 125, 1.1], ["bear", 100, 194, 1.2]] } },
      { text: `When the bird's wing was better, she built a nest right at the top. Now the tallest tree was never lonely, because its branches were full of song.`,
        scene: { t: "sunset", p: "meadow", props: [["tree", 160, 192, 2], ["nest", 170, 80, 1.1]], c: [["bird", 140, 75, 1]] } },
    ],
    moral: "Opening your heart to others is the cure for loneliness." },

  "dream-boat": {
    title: "The Dream Boat", emblem: "boat",
    sections: [
      { text: `Every night, when Little Kitten closed her eyes, a silver boat sailed up to her window. It was made of moonlight, and its sails were stitched from clouds.`,
        scene: { t: "night", p: "home", props: [["bed", 150, 194, 1.4]], c: [["kitten", 140, 168, 1]] } },
      { text: `Kitten climbed aboard, and away they sailed across the starry sea, past sleeping whales and islands made of marshmallows.`,
        scene: { t: "night", p: "sea", props: [["boat", 160, 170, 1.4], ["moon", 250, 45, 1]], c: [["kitten", 150, 162, 1]] } },
      { text: `On a little island, Owl was waiting with cups of warm milk. <q class="b">“Welcome, dreamer,”</q> he hooted. They counted shooting stars until Kitten's eyes grew heavy.`,
        scene: { t: "night", p: "meadow", props: [["star", 80, 50, 1.2], ["star", 240, 40, 1]], c: [["kitten", 130, 194, 1.2], ["owl", 190, 192, 1.2, true]] } },
      { text: `The boat carried her gently back home and tucked her in with a soft, cloudy blanket. <q class="g">“Goodnight, Dream Boat,”</q> she whispered. <q class="b">“See you tomorrow night.”</q>`,
        scene: { t: "night", p: "home", props: [["bed", 150, 194, 1.4], ["star", 250, 60, .8]], c: [["kitten", 140, 168, 1]] } },
    ],
    moral: "Sweet dreams are waiting for those who close their eyes and rest." },

  "brave-mouse": {
    title: "The Brave Little Mouse", emblem: "heart",
    sections: [
      { text: `Mouse was the smallest animal in the whole forest. She was too small to carry big things and too quiet to be heard. But she had the biggest heart of all.`,
        scene: { t: "day", p: "forest", props: [["heart", 160, 120, 1.2]], c: [["mouse", 150, 196, 1.4]] } },
      { text: `One morning, Bear got his paw stuck in a hollow log. He pulled and pulled, but it wouldn't come out. <q class="b">“Help!”</q> he cried. All the big animals were too far away to hear.`,
        scene: { t: "day", p: "forest", props: [["rock", 200, 196, 1.6]], c: [["bear", 180, 194, 1.3]] } },
      { text: `But Mouse heard. She squeezed into the log, nibbled away at the tangled roots, and pushed with all her might. <q class="g">“Now pull, Bear!”</q> she squeaked. Pop!`,
        scene: { t: "day", p: "forest", c: [["mouse", 140, 196, 1.2], ["bear", 200, 194, 1.3, true]] } },
      { text: `Bear was free! He gave Mouse a big, gentle hug. <q class="b">“You may be small,”</q> he said, <q class="b">“but you are the bravest friend I have.”</q>`,
        scene: { t: "sunset", p: "meadow", props: [["heart", 160, 110, 1]], c: [["mouse", 140, 196, 1.2], ["bear", 190, 194, 1.3, true]] } },
    ],
    moral: "You don't have to be big to do big, brave things." },

  "sunny": {
    title: "Sunny the Sunflower", emblem: "sun",
    sections: [
      { text: `In Bunny's garden grew a sunflower named Sunny. Every day she turned her bright face to follow the sun across the sky, from morning until evening.`,
        scene: { t: "day", p: "garden", props: [["sunflower", 160, 194, 1.6], ["sun", 260, 40, .8]], c: [["bunny", 100, 194, 1.1]] } },
      { text: `But one week, grey clouds covered the sky. Sunny's petals drooped. <q class="g">“I don't know which way to look,”</q> she sighed. <q class="g">“I feel so lost without the sun.”</q>`,
        scene: { t: "rain", p: "garden", props: [["sunflower", 160, 194, 1.5], ["raincloud", 200, 50, 1.5]], c: [["bunny", 100, 194, 1.1]] } },
      { text: `So Bunny and her friend Bee had an idea. Every morning they sat beside Sunny and told her jokes and sang her songs, until she couldn't help but smile.`,
        scene: { t: "rain", p: "garden", props: [["sunflower", 160, 194, 1.5], ["bee", 200, 110, 1.4]], c: [["bunny", 110, 194, 1.2]] } },
      { text: `When the sun finally came back, Sunny turned to greet it, but she also turned to Bunny and Bee. <q class="g">“You were my sunshine,”</q> she said, <q class="g">“when the sky was grey.”</q>`,
        scene: { t: "day", p: "garden", props: [["sunflower", 160, 194, 1.6], ["sun", 260, 40, .9], ["bee", 205, 100, 1.3]], c: [["bunny", 110, 194, 1.2]] } },
    ],
    moral: "Friends can be our sunshine on cloudy days." },

  "whale-song": {
    title: "Whale Song", emblem: "whale",
    sections: [
      { text: `Far out in the blue sea lived a gentle whale who sang the most beautiful songs. But her voice was so deep that the little sea creatures thought it was thunder and swam away.`,
        scene: { t: "day", p: "sea", props: [["whale", 160, 160, 1.3]] } },
      { text: `Turtle, who was very old and very wise, swam up to her. <q class="b">“Why do you look so sad?”</q> he asked. <q class="g">“Everyone hides when I sing,”</q> she said.`,
        scene: { t: "day", p: "sea", props: [["whale", 190, 158, 1.1]], c: [["turtle", 90, 160, 1.2]] } },
      { text: `So Turtle gathered the little fish and the seabirds. <q class="b">“Close your eyes and listen,”</q> he said. And the whale sang, soft and low, like a lullaby from the bottom of the sea.`,
        scene: { t: "sunset", p: "sea", props: [["whale", 180, 160, 1.2]], c: [["turtle", 80, 160, 1.1], ["bird", 250, 80, 1, true]] } },
      { text: `Nobody swam away this time. They floated around her, smiling and swaying. And from then on, every evening, the whole sea gathered for Whale's song.`,
        scene: { t: "night", p: "sea", props: [["whale", 170, 160, 1.2], ["moon", 260, 45, 1]], c: [["turtle", 70, 162, 1]] } },
    ],
    moral: "When we take time to listen, we find beauty in what we once feared." },

  "wind-letters": {
    title: "Letters on the Wind", emblem: "feather",
    sections: [
      { text: `Hedgehog's best friend, Little Bird, had flown south for the winter. Hedgehog missed her so much that he wrote her a letter every single day.`,
        scene: { t: "sunset", p: "meadow", props: [["letter", 170, 180, 1.4], ["leaves", 220, 198, 1]], c: [["hedgehog", 120, 194, 1.3]] } },
      { text: `But how could he send them so far? He climbed the tallest hill and held them up high. Whoosh! The wind caught each letter and carried it away over the clouds.`,
        scene: { t: "day", p: "meadow", props: [["letter", 180, 90, 1.2], ["letter", 230, 60, 1], ["cloud", 260, 110, 1]], c: [["hedgehog", 120, 190, 1.3]] } },
      { text: `Far away in a sunny land, Little Bird found letters drifting down from the sky like leaves. <q class="b">“Hedgehog!”</q> she chirped, and held each one close to her heart.`,
        scene: { t: "day", p: "garden", props: [["letter", 170, 100, 1.1], ["sun", 260, 40, .8]], c: [["bird", 140, 190, 1.4]] } },
      { text: `When spring came, Little Bird flew home with a feather tucked under her wing: a gift for Hedgehog. <q class="b">“I read every word,”</q> she said. <q class="b">“They kept me warm all winter.”</q>`,
        scene: { t: "dawn", p: "meadow", props: [["flowers", 230, 190, 1.2]], c: [["hedgehog", 120, 194, 1.3], ["bird", 180, 190, 1.2, true]] } },
    ],
    moral: "Love travels farther than any distance." },

  "snow-bunny": {
    title: "The Snow Bunny's First Winter", emblem: "snowflake",
    sections: [
      { text: `Little Bunny had never seen snow before. When she woke up, the whole world was white and sparkly, and her nose went cold and pink.`,
        scene: { t: "snow", p: "snowhill", props: [["pine", 60, 180, 1], ["pine", 270, 176, 1.1]], c: [["bunny", 160, 196, 1.4]] } },
      { text: `<q class="g">“What is this?”</q> she asked, catching a snowflake on her paw. Fox laughed and rolled a little snowball. <q class="b">“It's winter! Let me show you how to play.”</q>`,
        scene: { t: "snow", p: "snowhill", c: [["bunny", 120, 196, 1.3], ["fox", 200, 196, 1.2, true]] } },
      { text: `They built a snowman with acorn eyes, slid down the hill on a big leaf and made snow angels until their paws were frosty.`,
        scene: { t: "snow", p: "snowhill", props: [["snowman", 180, 196, 1.3]], c: [["bunny", 110, 196, 1.2], ["fox", 240, 196, 1.1, true]] } },
      { text: `Back home by the fire, Bunny sipped warm cocoa. <q class="g">“Winter is magical,”</q> she said sleepily. <q class="b">“It is,”</q> smiled Fox, <q class="b">“especially with a friend.”</q>`,
        scene: { t: "night", p: "home", props: [["lantern", 160, 170, 1]], c: [["bunny", 110, 194, 1.2], ["fox", 210, 194, 1.2, true]] } },
    ],
    moral: "New things can be wonderful when we try them together." },

  "counting-stars": {
    title: "The Kitten Who Counted Stars", emblem: "constellation",
    sections: [
      { text: `Midnight the kitten wanted to know exactly how many stars were in the sky. So one night she climbed onto the roof with her grandpa's old telescope.`,
        scene: { t: "night", p: "meadow", props: [["telescope", 190, 194, 1.4], ["moon", 260, 45, .8]], c: [["kitten", 140, 196, 1.3]] } },
      { text: `<q class="g">“One, two, three…”</q> she counted. <q class="g">“Ninety-nine, one hundred…”</q> But every time she blinked, she lost her place and had to start all over again.`,
        scene: { t: "night", p: "sky", props: [["star", 80, 50, 1], ["star", 140, 80, .8], ["star", 220, 40, 1.1], ["star", 270, 100, .7]], c: [["kitten", 160, 200, 1.3]] } },
      { text: `Owl landed beside her. <q class="b">“Why count them all?”</q> he asked. <q class="b">“Pick your favourite few, and connect them into pictures.”</q> So Midnight found a fish, a teacup and a sleeping cat.`,
        scene: { t: "night", p: "meadow", props: [["star", 90, 50, 1], ["star", 130, 70, 1], ["star", 170, 45, 1], ["star", 220, 65, 1]], c: [["kitten", 120, 196, 1.2], ["owl", 200, 194, 1.2, true]] } },
      { text: `She never did count every star. But she knew her very own constellations by heart, and every night she said goodnight to each one before she fell asleep.`,
        scene: { t: "night", p: "home", props: [["bed", 150, 194, 1.4], ["star", 240, 60, .8]], c: [["kitten", 140, 168, 1]] } },
    ],
    moral: "Wonder is more important than knowing everything." },

  "moonflower-mouse": {
    title: "The Mouse and the Moonflower", emblem: "heart",
    sections: [
      { text: `At the edge of the meadow grew a single silver flower that opened only when the moon was full. Little Mouse had waited all summer to see it bloom, but every night she fell asleep too soon.`,
        scene: { t: "night", p: "meadow", props: [["flowers", 220, 192, 1.3], ["moon", 250, 45, 1]], c: [["mouse", 130, 196, 1.4]] } },
      { text: `<q class="g">“I will stay awake tonight,”</q> she promised. But her eyes grew heavy, and her whiskers drooped. Just then, a firefly drifted down. <q class="b">“I will keep you company,”</q> it whispered.`,
        scene: { t: "night", p: "meadow", props: [["fireflies", 170, 130, 1.3], ["moon", 240, 50, .9]], c: [["mouse", 120, 196, 1.3]] } },
      { text: `They told stories and counted clouds until, at the stroke of midnight, the silver petals unfolded one by one. The whole meadow glowed softly, as if the moon had planted a little piece of herself.`,
        scene: { t: "night", p: "meadow", props: [["flowers", 200, 190, 1.6], ["fireflies", 130, 110, 1.2], ["star", 270, 40, .8]], c: [["mouse", 120, 196, 1.3]] } },
      { text: `Little Mouse smiled and curled up beside the flower. She had seen it bloom at last, and she fell asleep with a heart as bright as the moon.`,
        scene: { t: "night", p: "meadow", props: [["moon", 160, 55, 1.3], ["flowers", 230, 192, 1.3]], c: [["mouse", 140, 196, 1.2]] } },
    ],
    moral: "The best things are worth waiting for, especially with a friend beside you." },

  "rain-song-frog": {
    title: "The Frog Who Sang for the Rain", emblem: "cloudrain",
    sections: [
      { text: `It had not rained for many days, and the pond had shrunk to a muddy puddle. Little Frog's lily pad was dry and the reeds were drooping. <q class="g">“If only the clouds knew we were thirsty,”</q> he sighed.`,
        scene: { t: "day", p: "meadow", props: [["sun", 70, 45, 1], ["puddle", 210, 198, 1]], c: [["frog", 130, 194, 1.4]] } },
      { text: `So Frog sat on his favourite rock and began to sing, a deep, bubbly song that rolled across the meadow. Bird joined in from the branch above, and soon the whole meadow was humming along.`,
        scene: { t: "sunset", p: "meadow", props: [["rock", 120, 196, 1.4], ["tree", 260, 190, 1.4]], c: [["frog", 120, 176, 1.2], ["bird", 220, 100, 1.1, true]] } },
      { text: `High above, a grey cloud heard the music and drifted closer. Plip. Plop. Plip-plop-plop! Fat, happy raindrops fell on the thirsty ground, and Frog leapt for joy.`,
        scene: { t: "rain", p: "meadow", props: [["raincloud", 160, 55, 1.6], ["umbrella", 240, 190, 1]], c: [["frog", 110, 194, 1.4]] } },
      { text: `By morning the pond was full again, and a bright rainbow stretched across the sky. Frog hopped onto his lily pad and smiled. <q class="g">“Thank you for listening,”</q> he said.`,
        scene: { t: "dawn", p: "meadow", props: [["rainbow", 170, 150, 1], ["puddle", 240, 198, 1.3]], c: [["frog", 120, 194, 1.4]] } },
    ],
    moral: "Raise your voice with joy, and the world may answer." },
};
