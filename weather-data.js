const weatherMoods = [
  {
    id: "overwhelmed", title: "Overwhelmed", subtitle: "When everything feels like too much.", icon: "☁️",
    quotes: [
      { quote: "You don't have to carry tomorrow's weight while you're still standing in today.", example: "A backpack can only hold so much before its zipper starts struggling. Adding more doesn't make it stronger; sometimes taking a few things out is what lets it function again.", cheer: "Today's backpack is already full. Let's not pack next week's worries in there too. 🎒" },
      { quote: "Even a clock stops being useful when you expect every second to solve your entire life.", example: "A clock only moves one second at a time. It doesn't skip to the end of the day just because someone is impatient. Progress doesn't need to happen all at once.", cheer: "One second at a time, little time traveller. You've got nowhere you need to teleport to. ⏰" },
      { quote: "Being exhausted by the weight of your own expectations doesn't mean you're weak; it means you've been lifting something for too long without putting it down.", example: "A phone left charging while dozens of apps run in the background still loses battery. It isn't broken; it just needs some processes to stop.", cheer: "Close a few mental tabs. You weren't designed to run 47 applications simultaneously. 📱" },
      { quote: "Not every problem deserves an immediate answer. Some deserve a quieter version of you.", example: "Muddy water becomes clearer when left undisturbed. Stirring it repeatedly only makes it harder to see through.", cheer: "Don't stir the emotional soup today. Let it settle, chef. 🍲" },
      { quote: "You can be ambitious without treating yourself like a machine that owes the world uninterrupted productivity.", example: "Even an engine needs cooling. Running it continuously without maintenance doesn't make it powerful; it makes it vulnerable to damage.", cheer: "You're a human, not a subscription-based productivity machine. Maintenance mode is allowed. 🔧" }
    ]
  },
  {
    id: "lost", title: "Lost", subtitle: "When the map isn't making sense.", icon: "🧭",
    quotes: [
      { quote: "A delayed destination doesn't make your journey meaningless; it just means your map is still being drawn.", example: "A map isn't created by knowing every road beforehand. Some roads only get added after someone actually travels them.", cheer: "Your map is still buffering. Please don't cancel the entire adventure. 🗺️" },
      { quote: "You aren't behind just because your life hasn't started looking like the version you imagined at eighteen.", example: "A staircase doesn't make every step the same height. One step takes longer to climb, but it still leads upward.", cheer: "Your timeline isn't a group project with everybody else's deadlines. Take your own staircase. 🪜" },
      { quote: "Sometimes confusion is the price of refusing to build a life that doesn't belong to you.", example: "A compass doesn't point toward the loudest landmark. It keeps pointing in its own direction, even when everything around it looks unfamiliar.", cheer: "Being confused is not a GPS failure. Recalculating is part of the journey. 🧭" },
      { quote: "Don't mistake the absence of a clear path for the absence of potential.", example: "A seed buried beneath soil doesn't have a visible path to the surface. Its growth is happening before anyone can see it.", cheer: "Underground progress counts too. The audience doesn't need to see rehearsals. 🌱" },
      { quote: "You don't need to know the next ten years to make the next ten minutes meaningful.", example: "A torch illuminates only a few metres of a dark road, but those few metres are often enough to keep moving.", cheer: "Forget the ten-year plan for a second. Just win these ten minutes. 🔦" }
    ]
  },
  {
    id: "ambitious", title: "Ambitious", subtitle: "For the dreams you're quietly building.", icon: "✨",
    quotes: [
      { quote: "The version of you that dreams of greatness and the version of you that washes dishes after a tiring day are the same person. Respect both.", example: "A building's foundation is rarely admired, but the tallest floors cannot exist without it. The unseen work is part of the achievement.", cheer: "Even the CEO of your future needs to wash a plate sometimes. Keep building. 🏗️" },
      { quote: "Success is not only about how far you rise; it's about how much of yourself you don't lose while climbing.", example: "A ladder leaning against the wrong wall can help you climb very high, but height alone won't make it the right destination.", cheer: "Check the wall before the climbing montage. Your destination matters. 🪜" },
      { quote: "Build quietly enough that your peace doesn't depend on who notices.", example: "A battery stores energy without making a sound. Its value becomes evident when something actually needs power.", cheer: "Silent loading. Loud results. But please, enjoy the loading screen too. 🔋" },
      { quote: "Your potential isn't a debt you owe the world; it's an opportunity you owe yourself the patience to develop.", example: "A blank notebook doesn't become valuable because someone demands its pages be filled. It becomes valuable through what is thoughtfully written in it.", cheer: "Nobody's grading the first draft of your life. Write at your own pace. 📓" },
      { quote: "Don't let the urgency of becoming somebody make you forget that you're already somebody while trying.", example: "A house under renovation is still a house. It doesn't lose its worth just because the paint, furniture or finishing touches aren't done yet.", cheer: "Under construction, not underqualified. Put that on your imaginary building permit. 🏠" }
    ]
  },
  {
    id: "lonely", title: "Lonely", subtitle: "When you wish someone understood.", icon: "🌙",
    quotes: [
      { quote: "Loneliness isn't always the absence of people; sometimes it's the absence of being understood while surrounded by them.", example: "A radio can be surrounded by signals and still produce static if it isn't tuned to the right frequency.", cheer: "Maybe you haven't found your frequency yet. Your signal isn't broken. 📻" },
      { quote: "Some of the loudest rooms are where the quietest loneliness lives.", example: "A television can be running all night, but the noise doesn't necessarily make an empty room feel occupied.", cheer: "Noise isn't company. But hey, somewhere out there is your kind of comfortable silence. 🫶" },
      { quote: "Being the one who always checks on others doesn't mean you never wish someone would check on you without being asked.", example: "A lamp can illuminate an entire room, but it still needs electricity from somewhere outside itself.", cheer: "Reminder: even the designated sunshine deserves a little sunshine. ☀️" },
      { quote: "You don't have to turn every silence into a joke to prove that you're okay.", example: "A radio doesn't have to keep playing music every second to prove it's working. Silence isn't always a malfunction.", cheer: "No comedy performance required today. Your resting face has full permission. 😌" },
      { quote: "The right people won't make you feel like your emotions need a translation manual.", example: "A USB cable that fits the right port doesn't need force, twisting or repeated adjustments. Compatibility makes connection easier.", cheer: "May your people come with easy connection and zero technical difficulties. 🔌" }
    ]
  },
  {
    id: "heartbroken", title: "Heartbroken / disappointed", subtitle: "For the things that didn't turn out as hoped.", icon: "💌",
    quotes: [
      { quote: "Some endings hurt because you weren't only losing what existed; you were losing what you had imagined it could become.", example: "An unfinished house can hurt more to abandon than an old building because you're grieving the rooms you never got to live in, not just the walls.", cheer: "Your imagination was beautiful. Now let's give reality a little room to surprise you again. 🏡" },
      { quote: "You can appreciate what a bridge helped you cross without spending the rest of your life standing on it.", example: "A bridge serves a purpose by helping you reach the other side. You don't have to remain there forever to prove that the crossing mattered.", cheer: "Thank the bridge. Keep walking. Don't set up a permanent residence on it. 🌉" },
      { quote: "Not every broken thing is your responsibility to repair, especially when you were the only one holding the tools.", example: "A chair with one person constantly tightening every loose screw while others keep damaging it will never remain stable through effort alone.", cheer: "Put the toolbox down, handyman. Some repairs require more than one person. 🧰" },
      { quote: "Sometimes moving on isn't about forgetting; it's about no longer letting yesterday make decisions for tomorrow.", example: "A rear-view mirror is useful for understanding what is behind you, but a car cannot safely travel by staring into it all the time.", cheer: "Rear-view check done. Eyes forward, driver. 🚗" },
      { quote: "The fact that something was beautiful doesn't mean it was built to last forever.", example: "A sunset lasts only a little while, but its temporary nature doesn't make it less beautiful or less real.", cheer: "Some beautiful things are chapters, not subscriptions. And that's okay. 🌅" }
    ]
  },
  {
    id: "insecure", title: "Insecure", subtitle: "When you question whether you're enough.", icon: "🪞",
    quotes: [
      { quote: "You keep comparing your unfinished work to someone else's polished display, forgetting that both of you started with empty hands.", example: "A painting in its first few layers doesn't look like the painting hanging in a gallery. The gallery only displays the finished stage, not every messy brushstroke.", cheer: "Stop comparing your behind-the-scenes to the museum tour. 🎨" },
      { quote: "You don't become less valuable because someone else is more visible.", example: "Stars don't disappear because the moon is brighter. Visibility changes; existence doesn't.", cheer: "Your spotlight is not a limited-edition product. It'll find you too. ✨" },
      { quote: "The cracks in your confidence are not proof that your foundation is weak; they may simply show where you've been putting too much pressure.", example: "Even concrete can crack under uneven pressure. That doesn't mean every part of the structure is worthless; it means something needs attention.", cheer: "Maintenance doesn't mean demolition. Be kinder to your inner architecture. 🏛️" },
      { quote: "You don't need to be the most impressive person in the room to deserve a place in it.", example: "A puzzle doesn't need every piece to be the largest or most colourful. Each piece matters because of where it fits.", cheer: "Your place isn't an audition. You already belong in the room. 🧩" },
      { quote: "Confidence isn't believing you'll never fail; it's knowing a failure won't erase the person you are.", example: "A pencil can make a mistake, but an eraser doesn't destroy the entire page. It allows the page to continue.", cheer: "Oops is not the end credits. It's just a pencil moment. ✏️" }
    ]
  },
  {
    id: "peaceful", title: "Peaceful / content", subtitle: "For the days you just want peace.", icon: "🍃",
    quotes: [
      { quote: "There is a kind of success that doesn't need an audience, a salary announcement or applause; it simply lets you sleep without fighting your own thoughts.", example: "A window doesn't need to be enormous to let enough sunlight into a room. Sometimes what is sufficient is better than what is excessive.", cheer: "Quiet wins count. No press conference needed. ☀️" },
      { quote: "You are allowed to enjoy an ordinary day without turning it into a stepping stone for something bigger.", example: "A cup of tea doesn't have to become something else to be worth drinking. Its purpose can simply be to warm you in that moment.", cheer: "Today's achievement: existing and possibly having snacks. Elite performance. ☕" },
      { quote: "Peace is often the moment you stop negotiating with things that were never yours to control.", example: "You can't hold the wind in your hands, but you can close a window when it becomes too much.", cheer: "Close a few windows, not your heart. Weather management is allowed. 🍃" },
      { quote: "A life that feels good from the inside doesn't always look extraordinary from the outside.", example: "A comfortable chair doesn't need a luxurious appearance to make sitting in it feel wonderful.", cheer: "Comfort is underrated. Fancy furniture is not a personality requirement. 🪑" },
      { quote: "Perhaps growing up is learning that not every day needs a plot twist to be worth remembering.", example: "A calendar has ordinary days between the holidays. Those days still make up the entire year.", cheer: "No plot twist needed. Today's episode can just be a nice one. 📅" }
    ]
  },
  {
    id: "hopeful", title: "Hopeful", subtitle: "For the little beginnings and second chances.", icon: "🌈",
    quotes: [
      { quote: "Hope isn't the certainty that things will get better; it's the decision not to let uncertainty convince you that they won't.", example: "An umbrella doesn't stop the rain from existing. It allows you to keep walking despite it.", cheer: "Rain or shine, you're still in the story. ☂️" },
      { quote: "Sometimes the most important progress is the quiet decision to try one more time without needing to feel inspired first.", example: "A printer doesn't need enthusiasm to print the next page; it needs the paper to keep moving through the process.", cheer: "Motivation can be late. You can start without waiting for its arrival. 📄" },
      { quote: "Your future doesn't need a perfect version of you; it needs a version of you that doesn't give up on learning.", example: "A software update doesn't make a device perfect. It makes it capable of correcting, improving and continuing.", cheer: "Version 2.0 is not required today. A tiny update is enough. 💻" },
      { quote: "A small beginning is not an embarrassing version of a big dream; it is the only version a big dream ever gets to have.", example: "A candle begins with a tiny flame. That flame doesn't look like the light it eventually provides, but without it, there is no light.", cheer: "Small flame, big main-character energy. Keep going. 🕯️" },
      { quote: "Don't underestimate the days when nothing dramatic happens but you quietly become a little more capable of handling life.", example: "Rust is removed from metal little by little. The changes may not be dramatic each day, but eventually the surface looks and works differently.", cheer: "Quiet progress has entered the chat. No fireworks required. 🌱" }
    ]
  },
  {
    id: "angry", title: "Angry / frustrated", subtitle: "When things just aren't going your way.", icon: "⚡",
    quotes: [
      { quote: "Don't let one bad moment become the architect of the next ten.", example: "A hammer is useful for building, but using it on everything just because you're angry with a nail damages things that never needed fixing.", cheer: "Put the hammer down, construction hero. Let's not demolish the whole neighbourhood. 🔨" },
      { quote: "Your anger may be justified, but it doesn't have to be in charge of your next decision.", example: "A steering wheel turns a car, but it shouldn't be jerked in every direction whenever the road gets rough.", cheer: "You're the driver. Your emotions can sit in the passenger seat. 🚘" },
      { quote: "Not every closed door is an insult; some are simply information.", example: "A locked door tells you that the entrance isn't available right now. It doesn't tell you that you're unworthy of entering anywhere.", cheer: "Door closed? Cool. Let's not argue with architecture. Find another entrance. 🚪" },
      { quote: "You can refuse to accept what happened without allowing it to consume who you become.", example: "A stain on a shirt doesn't require you to throw the entire wardrobe away. One damaged part doesn't have to define everything else.", cheer: "One stain, not an entire wardrobe crisis. Take it easy. 👕" },
      { quote: "Sometimes the strongest response to being underestimated is to stop spending energy explaining yourself.", example: "A measuring tape doesn't argue with someone about a length. It simply measures what is there.", cheer: "Less explaining, more living. The measuring tape has spoken. 📏" }
    ]
  },
  {
    id: "loved", title: "Appreciated / loved", subtitle: "A reminder that you're seen.", icon: "🫶",
    quotes: [
      { quote: "Being loved well doesn't make you less independent; it gives you a place where independence doesn't have to mean isolation.", example: "A charging cable doesn't make a phone incapable of functioning on its own. It helps replenish what the phone has used.", cheer: "Accept the recharge. Even the best batteries need a little help. 🔋" },
      { quote: "The people who matter won't only celebrate the version of you that succeeds; they'll make room for the version that is still figuring things out.", example: "A sturdy table doesn't stop supporting something because one leg is being repaired. Support is most useful when things aren't perfectly balanced.", cheer: "You don't have to arrive fully assembled to deserve support. 🛠️" },
      { quote: "You deserve affection that doesn't make you feel like you're auditioning for the right to receive it.", example: "A light switch doesn't have to prove its worth before the room allows it to illuminate. Its function is simply to work when needed.", cheer: "No auditions for affection. You've officially cancelled the casting call. 🎬" },
      { quote: "Sometimes being remembered in the smallest detail is more powerful than being praised in the biggest words.", example: "A bookmark doesn't contain the entire book, but it remembers exactly where someone wanted to return.", cheer: "Little things have big feelings. Someone remembering your tiny details? That's lovely. 📖" },
      { quote: "You don't have to earn every soft moment by first surviving a hard one.", example: "A cushion isn't reserved for someone who has finished all their work. It exists to make sitting a little more comfortable, right now.", cheer: "Softness isn't a reward for suffering. Go have your comfy moment. 🧸" }
    ]
  }
];
