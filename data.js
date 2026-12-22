// Words, rules and day plan. Pictures: a Mulberry symbol name, or one drawn in app.js (starts with "@").
// Word: [id, label, picture, colour group, what is said (if different)]
// Groups: v doing, s social, d describing, n thing, p person, l place
const QUICK = [
  ["q-yes","Yes","@yes","s","Yes"],["q-no","No","@no","s","No"],["q-help","Help","help","s","I need help, please"],["q-stop","Stop","@stop","s","Stop! I don't like it"],
  ["q-toilet","Toilet","need_toilet","n","I need the toilet"],["q-hurt","Hurt","plaster","d","Something hurts"],["q-break","Break","relax_2","v","I need a break"],["q-done","Finished","finish","v","I am finished"]
];
const CATS = [
  {id:"words",name:"Words",pic:"talk_2",words:[
    ["want","I want","want","v"],["dontwant","I don't want","push","v"],["more","more","more","d"],["like","I like","good","v"],["dislike","I don't like","bad","v"],["go","go","go","v"],
    ["eat","eat","eat","v"],["drink","drink","drink_,_to","v"],["play","play","toys","v"],["look","look","look","v"],["give","give me","give","v"],["open","open","open_,_to","v"],
    ["please","please","ask","s"],["thanks","thank you","smile","s","Thank you"],["hello","hello","hello","s"],["bye","goodbye","exit_door","s"],["sorry","sorry","hug","s"],["wait","wait","wait","v"],
    ["you","you","point","p"],["me","me","@me","p"],["with","with","hold_hands","d"],["now","now","now","d"],["next","later","next","d"],["what","What is it?","confused_man","s"],
    ["where","Where?","lost","s"],["show","I'll show you","show_me","v","I will show you"],["come","come with me","come","v","Come with me"],["wrong","That's not it","wrong_thought","s","That's not what I mean"],["else","Something else","change","s"],["yesidea","That's right!","correct_thought","s","That's right"]]},
  {id:"food",name:"Food",pic:"dinner_hot",words:[
    ["hungry","I'm hungry","hungry","d","I am hungry"],["thirsty","I'm thirsty","thirsty","d","I am thirsty"],["water","water","water","n"],["milk","milk","milk","n"],["ajuice","apple juice","apple_juice","n"],["ojuice","orange juice","orange_juice","n"],
    ["bread","bread","bread","n"],["rice","rice","rice","n"],["pasta","pasta","pasta","n"],["noodles","noodles","noodles","n"],["chicken","chicken","chicken_leg","n"],["nuggets","nuggets","chicken_nuggets","n"],
    ["egg","egg","egg_fried","n"],["fish","fish","fish","n"],["pizza","pizza","pizza","n"],["chips","chips","chips","n"],["soup","soup","soup","n"],["sandwich","sandwich","sandwich","n"],
    ["cereal","cereal","breakfast_1","n"],["cheese","cheese","cheese","n"],["yogurt","yogurt","yogurt","n"],["apple","apple","apple","n"],["banana","banana","banana","n"],["grapes","grapes","grapes","n"],
    ["biscuit","biscuit","biscuits","n"],["cake","cake","cake","n"],["icecream","ice cream","ice_cream","n"],["chocolate","chocolate","chocolate_bar","n"],["toohot","too hot","food_hot","d","It is too hot"],["full","I'm full","stomach","d","I am full"]]},
  {id:"feelings",name:"Feelings",pic:"@happy",words:[
    ["happy","happy","@happy","d","I feel happy"],["sad","sad","@sad","d","I feel sad"],["angry","angry","@angry","d","I feel angry"],["scared","scared","@scared","d","I feel scared"],["worried","worried","@worried","d","I feel worried"],["excited","excited","@excited","d","I feel excited"],
    ["calm","calm","@calm","d","I feel calm"],["tired","tired","@tired","d","I feel tired"],["sick","sick","@sick","d","I feel sick"],["confused","confused","@confused","d","I feel confused"],
    ["tooloud","too loud","loud","d","It is too loud"],["quiet","quiet please","quiet","s","Quiet, please"],["space","I need space","push","s","I need some space"],["hug","I want a hug","hug","s"],["nohug","no touching","@notouch","s","Please don't touch me"],["muffs","headphones","ear_muffs","n","I want my headphones"]]},
  {id:"body",name:"Hurt",pic:"cut",words:[
    ["head","head","headache","n","My head hurts"],["tummy","tummy","stomach_ache","n","My tummy hurts"],["teeth","teeth","toothache","n","My teeth hurt"],["throat","throat","throat","n","My throat hurts"],["ear","ear","ear","n","My ear hurts"],["eyes","eyes","eyes","n","My eyes hurt"],
    ["back","back","back_ache","n","My back hurts"],["arm","arm","arm","n","My arm hurts"],["handh","hand","left_hand","n","My hand hurts"],["legh","leg","leg","n","My leg hurts"],["blood","bleeding","cut","d","I am bleeding"],["itchy","itchy","itch","d","I am itchy"],
    ["hotp","I'm hot","hot_person","d","I feel hot"],["coldp","I'm cold","snow","d","I feel cold"],["vomit","throw up","vomit","v","I am going to throw up"],["cough","sneezing","sneeze_cold","d","I keep sneezing"],["little","a little","@little","d","It hurts a little"],["lot","a lot","@lot","d","It hurts a lot"],
    ["medicine","medicine","medicine","n","I need medicine"],["doctor","doctor","doctor_2a","p","I need a doctor"]]},
  {id:"people",name:"People",pic:"family",words:[
    ["mum","Mum","mum_parent","p"],["dad","Dad","dad_parent","p"],["brother","brother","brother","p"],["sister","sister","sister","p"],["grandma","Grandma","grandmother","p"],["grandpa","Grandpa","grandfather","p"],
    ["family","family","family","p"],["friend","friend","talk_3","p"],["teacher","teacher","teacher_2b","p"],["doc2","doctor","doctor_1b","p"],["dentist","dentist","dentist_1b","p"],["police","police","police_1b","p"],["dog","dog","dog","n"],["cat","cat","cat","n"]]},
  {id:"places",name:"Places",pic:"house",words:[
    ["home","home","house","l"],["school","school","school","l"],["park","playground","play_area","l"],["shop","shop","shop","l"],["outside","outside","outside","l"],["beach","beach","beach","l"],
    ["pool","swimming","swimming_class","l"],["cafe","café","cafe","l"],["garden","garden","back_garden","l"],["car","car","car","n"],["bus","bus","bus","n"],["train","train","train","n"],["bedroom","bed","bed_time","l"],["bathroom","bathroom","bath","l"]]},
  {id:"play",name:"Play",pic:"football",words:[
    ["ball","ball","ball_beach","n"],["football","football","football","n"],["lego","building bricks","lego","n"],["puzzle","puzzle","jigsaw_puzzle","n"],["cars","toy cars","toy_car","n"],["teddy","teddy","teddy_bear","n"],
    ["tv","TV","childrens_tv","n"],["tablet","tablet","touch_screen","n"],["game","video game","computer_game","n"],["music","music","music","n"],["book","book","read_book","n"],["draw","draw","draw","v"],
    ["bubbles","bubbles","bubbles_blow","n"],["swing","swing","swing","n"],["slide","slide","slide","n"],["tramp","trampoline","trampoline_,_to","v"],["swim","swim","swim","v"],["bike","bike","cycle","v"],["dance","dance","dance","v"],["tickle","tickle me","tickle","v"]]},
  {id:"things",name:"My things",pic:"school_bag",words:[
    ["blanket","blanket","blanket","n"],["phones","headphones","headphones","n"],["beanbag","beanbag","beanbag","n"],["bag","bag","school_bag","n"],["coat","coat","put_on_coat","n"],["shirt","shirt","shirt","n"],
    ["trousers","trousers","trousers","n"],["socks","socks","socks","n"],["shoes","shoes","trainers","n"],["pyjamas","pyjamas","pyjamas","n"],["pants","pants","pants","n"],["brush","toothbrush","toothbrush","n"],
    ["bathv","bath","bath","n"],["shower","shower","shower_1","v"],["sleep","sleep","sleep_male","v"],["loff","light off","turn_off_light_switch","v","Turn the light off, please"],["lon","light on","turn_on_light_switch","v","Turn the light on, please"],["broken","broken","break_2","d","It is broken"]]}
];
// Rule: steps are [picture, sentence]; the question has one right and one other choice.
const RULE_GROUPS = [["safe","Staying safe"],["people","With other people"],["every","Every day"],["mine","Our own rules"]];
const RULES = [
  {id:"road",g:"safe",title:"Crossing the road",pic:"zebra_crossing",steps:[["@stop","I stop before the road."],["hold_hands","I hold a grown-up's hand."],["look","I look for cars. I listen for cars."],["wait","I wait until the cars have stopped."],["walk","We walk across together."]],
    q:"What do I do first at the road?",yes:["@stop","I stop"],no:["run","I run"]},
  {id:"close",g:"safe",title:"Staying close",pic:"hold_hands",steps:[["outside","Sometimes we go outside."],["hold_hands","I stay close to my grown-up."],["show_me","If I want to go somewhere, I show my grown-up."],["walk_up_to","I wait for them. Then we go together."]],
    q:"I see something I like. What do I do?",yes:["show_me","I show my grown-up"],no:["run","I run to it"]},
  {id:"lost",g:"safe",title:"If I am lost",pic:"lost",steps:[["lost","Sometimes I cannot see my grown-up."],["@stop","I stop. I stay where I am."],["police_1b","I look for police or a person who works in the shop."],["touch_screen","I show them my About me card."],["hug","My grown-up is looking for me too. They will come."]],
    q:"I can't see my grown-up. What do I do?",yes:["@stop","I stop and stay"],no:["run","I run away"]},
  {id:"stranger",g:"safe",title:"People I don't know",pic:"visitor_1a",steps:[["family","I go places with my family and people my family trusts."],["visitor_1a","Someone I don't know may ask me to come with them."],["@no","I say no. I do not go."],["run","I go back to my grown-up fast."],["show_me","I tell my grown-up what happened."]],
    q:"Someone I don't know says, come with me. What do I do?",yes:["@no","I say no"],no:["go","I go with them"]},
  {id:"body",g:"safe",title:"My body is mine",pic:"@notouch",steps:[["@me","My body belongs to me."],["pants","The parts under my pants are private."],["doctor_2a","A doctor or a grown-up who cares for me may help me wash or get better. They tell me first."],["@stop","If I don't like a touch, I can say stop. I can say it to anyone."],["show_me","I tell a grown-up I trust. I tell again until someone helps. I am not in trouble."]],
    q:"I don't like a touch. What do I do?",yes:["@stop","I say stop and tell"],no:["quiet","I keep it secret"]},
  {id:"hot",g:"safe",title:"Hot and sharp things",pic:"cooker",steps:[["cooker","The cooker can be hot. Hot things burn."],["fire","Fire burns too."],["knife","Knives are sharp. They can cut."],["@notouch","I keep my hands away."],["help","If I need something, I ask for help."]],
    q:"The cooker is on. What do I do?",yes:["@notouch","I keep my hands away"],no:["touch","I touch it"]},
  {id:"car",g:"safe",title:"In the car",pic:"seat_belt",steps:[["car","We go in the car."],["sit","I sit in my seat."],["seat_belt","I put my seat belt on. It keeps me safe."],["music","I can listen to music while we drive."],["park","I keep my belt on until the car stops."]],
    q:"The car is moving. What do I do?",yes:["seat_belt","I keep my belt on"],no:["stand","I stand up"]},
  {id:"turn",g:"people",title:"Waiting my turn",pic:"queue",steps:[["queue","Sometimes other people go first."],["wait","I wait. Waiting can be hard."],["set_timer","I can look at the timer."],["squeeze","I can squeeze something in my hand."],["@happy","Then it is my turn."]],
    q:"Someone else is first. What do I do?",yes:["wait","I wait"],no:["push","I push"]},
  {id:"hello",g:"people",title:"Saying hello",pic:"hello",steps:[["walk_up_to","I meet someone I know."],["hello","I can wave to say hello."],["touch_screen","I can use my app to say hello."],["@notouch","I don't have to hug. I can choose."]],
    q:"My friend comes in. What can I do?",yes:["hello","I wave"],no:["push","I push"]},
  {id:"hands",g:"people",title:"Kind hands",pic:"clean_hands",steps:[["@angry","Sometimes I feel angry. That is OK."],["kick_person","Hitting and kicking hurt people."],["push_2","I can push the wall instead."],["touch_screen","I can use my app to say: I am angry."],["relax_2","I can go to a quiet place."]],
    q:"I feel angry. What can I do?",yes:["relax_2","I go to a quiet place"],no:["kick_person","I kick"]},
  {id:"playing",g:"people",title:"Playing together",pic:"share",steps:[["talk_3","I see someone playing."],["ask","I can ask to play with my app."],["share","We share. I have a turn, then they have a turn."],["@no","Sometimes they say no. That is OK."],["toys","I can play with something else."]],
    q:"I want a toy my friend has. What do I do?",yes:["ask","I ask for a turn"],no:["grab","I grab it"]},
  {id:"wash",g:"every",title:"Washing my hands",pic:"wash_hands",steps:[["tap","I turn on the tap."],["wash_hands","I make my hands wet."],["soap","I put on soap. I rub my hands."],["wash_hands","I wash the soap off."],["dry_hands","I dry my hands."]],
    q:"What do I put on my hands?",yes:["soap","Soap"],no:["paint","Paint"]},
  {id:"toilet",g:"every",title:"Using the toilet",pic:"toilet",steps:[["need_toilet","I feel that I need the toilet."],["touch_screen","I press Toilet on my app, or I go."],["toilet","I use the toilet."],["toilet_roll","I wipe with paper."],["flush_toilet","I flush."],["wash_hands","I wash my hands."]],
    q:"I used the toilet. What do I do next?",yes:["flush_toilet","I flush"],no:["toys","I go and play"]},
  {id:"teeth",g:"every",title:"Brushing my teeth",pic:"brush_teeth",steps:[["toothbrush","I get my toothbrush."],["toothpaste","I put on a little toothpaste."],["brush_teeth","I brush my top teeth and my bottom teeth."],["tap","I spit. I wash my toothbrush."],["smile","My teeth are clean."]],
    q:"What do I use to clean my teeth?",yes:["toothbrush","My toothbrush"],no:["knife","A knife"]},
  {id:"calm",g:"every",title:"When it is too much",pic:"@calm",steps:[["loud","Sometimes there is too much noise or light."],["touch_screen","I can press Break on my app."],["ear_muffs","I can put on my headphones."],["relax_2","I can sit in a quiet place."],["blow","I breathe in. I blow out slowly."],["@calm","I stay until I feel ready."]],
    q:"It is too loud. What can I do?",yes:["ear_muffs","I use my headphones"],no:["hit_something","I hit"]},
  {id:"change",g:"every",title:"When the plan changes",pic:"change",steps:[["calendar","I like to know the plan."],["change","Sometimes the plan changes."],["@worried","I may feel worried. That is OK."],["show_me","My grown-up can show me the new plan."],["relax_2","I can take a break. Then I try the new plan."]],
    q:"The plan changed. What can I do?",yes:["show_me","I look at the new plan"],no:["throw_away","I throw things"]}
];
const DAY = [["d1","Breakfast","breakfast_time"],["d2","Brush teeth","brush_teeth"],["d3","Get dressed","get_dressed"],["d4","School","school"],["d5","Play","toys"],["d6","Dinner","dinner_hot"],["d7","Bath","bath"],["d8","Bed","bed_time"]];
if (typeof module !== "undefined") module.exports = {QUICK,CATS,RULES,DAY};
