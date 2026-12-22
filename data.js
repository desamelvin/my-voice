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
    ["where","Where?","lost","s"],["show","I'll show you","show_me","v","I will show you"],["come","come with me","come","v","Come with me"],["wrong","That's not it","wrong_thought","s","That's not what I mean"],["else","Something else","change","s"],["yesidea","That's right!","correct_thought","s","That's right"],
    ["excuse","excuse me","hello","s","Excuse me"],["again","again","return","s"],["when","When?","clock","s","When?"],["who","Who?","visitor_1a","s","Who is it?"],["why","Why?","think","s","Why?"],["love","I love you","heart","s","I love you"],["myturn","my turn","@me","s","It is my turn"],["yourturn","your turn","point","s","It is your turn"],["dontknow","I don't know","@confused","s","I don't know"],["ok","OK","correct","s"]]},
  {id:"food",name:"Food",pic:"dinner_hot",words:[
    ["hungry","I'm hungry","hungry","d","I am hungry"],["thirsty","I'm thirsty","thirsty","d","I am thirsty"],["water","water","water","n"],["milk","milk","milk","n"],["ajuice","apple juice","apple_juice","n"],["ojuice","orange juice","orange_juice","n"],
    ["bread","bread","bread","n"],["rice","rice","rice","n"],["pasta","pasta","pasta","n"],["noodles","noodles","noodles","n"],["chicken","chicken","chicken_leg","n"],["nuggets","nuggets","chicken_nuggets","n"],
    ["egg","egg","egg_fried","n"],["fish","fish","fish","n"],["pizza","pizza","pizza","n"],["chips","chips","chips","n"],["soup","soup","soup","n"],["sandwich","sandwich","sandwich","n"],
    ["cereal","cereal","breakfast_1","n"],["cheese","cheese","cheese","n"],["yogurt","yogurt","yogurt","n"],["apple","apple","apple","n"],["banana","banana","banana","n"],["grapes","grapes","grapes","n"],
    ["biscuit","biscuit","biscuits","n"],["cake","cake","cake","n"],["icecream","ice cream","ice_cream","n"],["chocolate","chocolate","chocolate_bar","n"],["toohot","too hot","food_hot","d","It is too hot"],["full","I'm full","stomach","d","I am full"],
    ["orangef","orange","orange_2","n"],["straw","strawberry","strawberry","n"],["mango","mango","mango","n"],["melon","watermelon","watermelon","n"],["pine","pineapple","pineapple","n"],["pear","pear","pear","n"],["carrot","carrot","carrot","n"],["tomato","tomato","tomato","n"],["cucumber","cucumber","cucumber","n"],["peas","peas","peas","n"],["corn","sweetcorn","sweetcorn","n"],["potato","potato","potato","n"],["broccoli","broccoli","broccoli","n"],["salad","salad","salad","n"],["beans","beans","baked_beans","n"],["meat","meat","meat","n"],["sausage","sausages","sausages","n"],["burger","burger","hamburger","n"],["hotdog","hot dog","hot_dog","n"],["spag","spaghetti","spaghetti","n"],["curry","curry","curry","n"],["toast","toast","toast","n"],["porridge","porridge","porridge","n"],["pancake","pancake","pancakes","n"],["butter","butter","butter","n"],["jam","jam","jam","n"],["honey","honey","honey","n"],["ketchup","tomato sauce","sauce_tomato","n"],["salt","salt","salt","n"],["crisps","crisps","crisps","n"],["nuts","nuts","nuts","n"],["doughnut","doughnut","doughnut","n"],["lolly","ice lolly","ice_lolly","n"],["lollipop","lollipop","lollipop","n"],["tea","tea","tea","n"],["hotchoc","hot chocolate","hot_chocolate","n"],["shake","milkshake","milkshake","n"],["spoon","spoon","spoon","n"],["fork","fork","fork","n"],["plate","plate","plate","n"],["bowl","bowl","bowl","n"],["strawd","drinking straw","straw","n"],["yuck","I don't like it","disgusted_man","d","I don't like this food"],["yum","yummy","good_to_eat","d","This is yummy"]]},
  {id:"feelings",name:"Feelings",pic:"@happy",words:[
    ["happy","happy","@happy","d","I feel happy"],["sad","sad","@sad","d","I feel sad"],["angry","angry","@angry","d","I feel angry"],["scared","scared","@scared","d","I feel scared"],["worried","worried","@worried","d","I feel worried"],["excited","excited","@excited","d","I feel excited"],
    ["calm","calm","@calm","d","I feel calm"],["tired","tired","@tired","d","I feel tired"],["sick","sick","@sick","d","I feel sick"],["confused","confused","@confused","d","I feel confused"],
    ["tooloud","too loud","loud","d","It is too loud"],["quiet","quiet please","quiet","s","Quiet, please"],["space","I need space","push","s","I need some space"],["hug","I want a hug","hug","s"],["nohug","no touching","@notouch","s","Please don't touch me"],["muffs","headphones","ear_muffs","n","I want my headphones"],
    ["proud","proud","medal","d","I feel proud"],["bored","bored","yawn","d","I feel bored"],["shy","shy","quiet","d","I feel shy"],["lonely","lonely","wait","d","I feel lonely"],["silly","silly","laughing_man","d","I feel silly"],["notok","not OK","bad","d","I am not OK"],["better","better now","good","d","I feel better now"],["bright","too bright","light","d","It is too bright"],["toomany","too many people","queue","d","There are too many people"],["breathe","breathe with me","blow","s","Please breathe with me"]]},
  {id:"body",name:"Hurt",pic:"cut",words:[
    ["head","head","headache","n","My head hurts"],["tummy","tummy","stomach_ache","n","My tummy hurts"],["teeth","teeth","toothache","n","My teeth hurt"],["throat","throat","throat","n","My throat hurts"],["ear","ear","ear","n","My ear hurts"],["eyes","eyes","eyes","n","My eyes hurt"],
    ["back","back","back_ache","n","My back hurts"],["arm","arm","arm","n","My arm hurts"],["handh","hand","left_hand","n","My hand hurts"],["legh","leg","leg","n","My leg hurts"],["blood","bleeding","cut","d","I am bleeding"],["itchy","itchy","itch","d","I am itchy"],
    ["hotp","I'm hot","hot_person","d","I feel hot"],["coldp","I'm cold","snow","d","I feel cold"],["vomit","throw up","vomit","v","I am going to throw up"],["cough","sneezing","sneeze_cold","d","I keep sneezing"],["little","a little","@little","d","It hurts a little"],["lot","a lot","@lot","d","It hurts a lot"],
    ["medicine","medicine","medicine","n","I need medicine"],["doctor","doctor","doctor_2a","p","I need a doctor"],
    ["nose","nose","sneeze_cold","n","My nose hurts"],["mouthh","mouth","mouth","n","My mouth hurts"],["neckh","neck","neck","n","My neck hurts"],["shoulderh","shoulder","shoulder","n","My shoulder hurts"],["chesth","chest","chest_male","n","My chest hurts"],["kneeh","knee","knee","n","My knee hurts"],["footh","foot","foot","n","My foot hurts"],["fingerh","finger","finger","n","My finger hurts"],["skinh","skin","skin","n","My skin hurts"],["fell","I fell","fall_over","d","I fell over"],["hitme","someone hurt me","kick_person","s","Someone hurt me"],["plasterw","plaster","plaster","n","I need a plaster"],["tissue","tissue","tissues","n","I need a tissue"],["liedown","lie down","lie_on_back","v","I need to lie down"]]},
  {id:"people",name:"People",pic:"family",words:[
    ["mum","Mum","mum_parent","p"],["dad","Dad","dad_parent","p"],["brother","brother","brother","p"],["sister","sister","sister","p"],["grandma","Grandma","grandmother","p"],["grandpa","Grandpa","grandfather","p"],
    ["family","family","family","p"],["friend","friend","talk_3","p"],["teacher","teacher","teacher_2b","p"],["doc2","doctor","doctor_1b","p"],["dentist","dentist","dentist_1b","p"],["police","police","police_1b","p"],["dog","dog","dog","n"],["cat","cat","cat","n"],
    ["aunt","aunt","aunt_maternal","p"],["uncle","uncle","uncle_maternal","p"],["baby","baby","baby","p"],["nurse","nurse","nurse_1a","p"],["visitor","visitor","visitor_1a","p"],["cookp","cook","cook_school_1a","p"],["driver","driver","taxi_driver_1a","p"]]},
  {id:"places",name:"Places",pic:"house",words:[
    ["home","home","house","l"],["school","school","school","l"],["park","playground","play_area","l"],["shop","shop","shop","l"],["outside","outside","outside","l"],["beach","beach","beach","l"],
    ["pool","swimming","swimming_class","l"],["cafe","café","cafe","l"],["garden","garden","back_garden","l"],["car","car","car","n"],["bus","bus","bus","n"],["train","train","train","n"],["bedroom","bed","bed_time","l"],["bathroom","bathroom","bath","l"],
    ["church","church","church","l"],["temple","temple","temple","l"],["toiletp","toilet","toilets","l"],["stairs","stairs","stairs","l"],["lift","lift","lift","l"],["airplane","plane","aeroplane","n"],["boat","boat","boat","n"]]},
  {id:"play",name:"Play",pic:"football",words:[
    ["ball","ball","ball_beach","n"],["football","football","football","n"],["lego","building bricks","lego","n"],["puzzle","puzzle","jigsaw_puzzle","n"],["cars","toy cars","toy_car","n"],["teddy","teddy","teddy_bear","n"],
    ["tv","TV","childrens_tv","n"],["tablet","tablet","touch_screen","n"],["game","video game","computer_game","n"],["music","music","music","n"],["book","book","read_book","n"],["draw","draw","draw","v"],
    ["bubbles","bubbles","bubbles_blow","n"],["swing","swing","swing","n"],["slide","slide","slide","n"],["tramp","trampoline","trampoline_,_to","v"],["swim","swim","swim","v"],["bike","bike","cycle","v"],["dance","dance","dance","v"],["tickle","tickle me","tickle","v"],
    ["doll","doll","doll","n"],["dough","playdough","playdough","n"],["puppet","puppet","puppet","n"],["cards","cards","playing_cards","n"],["balloon","balloon","balloon","n"],["kite","kite","kite","n"],["guitar","guitar","guitar","n"],["drum","drum","drum","n"],["piano","piano","piano","n"],["sand","sand pit","sand_pit","n"],["paintp","paint","paint_1_,_to","v"],["singp","sing","sing","v"],["catchp","catch","catch","v"],["skate","skate","rollerskate","v"]]},
  {id:"things",name:"My things",pic:"school_bag",words:[
    ["blanket","blanket","blanket","n"],["phones","headphones","headphones","n"],["beanbag","beanbag","beanbag","n"],["bag","bag","school_bag","n"],["coat","coat","put_on_coat","n"],["shirt","shirt","shirt","n"],
    ["trousers","trousers","trousers","n"],["socks","socks","socks","n"],["shoes","shoes","trainers","n"],["pyjamas","pyjamas","pyjamas","n"],["pants","pants","pants","n"],["brush","toothbrush","toothbrush","n"],
    ["bathv","bath","bath","n"],["shower","shower","shower_1","v"],["sleep","sleep","sleep_male","v"],["loff","light off","turn_off_light_switch","v","Turn the light off, please"],["lon","light on","turn_on_light_switch","v","Turn the light on, please"],["broken","broken","break_2","d","It is broken"],
    ["glasses","glasses","glasses","n"],["watchn","watch","watch","n"],["hat","cap","cap","n"],["gloves","gloves","gloves","n"],["scarf","scarf","scarf","n"],["jumper","jumper","jumper","n"],["tshirt","T-shirt","t-shirt","n"],["shorts","shorts","shorts","n"],["boots","boots","boots","n"],["slippers","slippers","slippers","n"],["towel","towel","towel","n"],["hairb","hairbrush","hairbrush","n"],["soapt","soap","soap","n"],["keyt","key","key_1","n"],["phonet","phone","iPhone","n"],["remote","remote control","remote_control","n"],["battery","battery","battery_1","n"],["umbrella","umbrella","umbrella","n"],["lamp","lamp","lamp","n"]]},
  {id:"say",name:"Sentences",pic:"communicate",groups:[
   ["Food and drink",[
    ["s-eat","I want something to eat, please.","eat"],
    ["s-drink","I want something to drink, please.","drink_,_to"],
    ["s-more","I want some more, please.","more"],
    ["s-noeat","I don't want to eat this.","disgusted_man"],
    ["s-fulls","I have finished eating.","finish"]]],
   ["How I feel",[
    ["s-unwell","I don't feel well.","@sick"],
    ["s-tired","I am tired. I want to rest.","@tired"],
    ["s-loud","It is too loud for me here.","loud"],
    ["s-scared","I am scared. Please stay with me.","@scared"],
    ["s-hug","I want a hug, please.","hug"],
    ["s-alone","Please give me some time alone.","relax_2"],
    ["s-happy","I am happy today!","@happy"],
    ["s-angry","I am angry. I need to calm down.","@angry"]]],
   ["Things to do",[
    ["s-home","I want to go home.","house"],
    ["s-out","I want to go outside.","outside"],
    ["s-play","Please play with me.","toys"],
    ["s-tv","I want to watch TV, please.","childrens_tv"],
    ["s-tablet","I want my tablet, please.","touch_screen"],
    ["s-read","Please read to me.","read_book"],
    ["s-music","I want to listen to music.","music"],
    ["s-leave","I want to leave now, please.","exit_door"]]],
   ["With people",[
    ["s-hi","Hello! It is nice to see you.","hello"],
    ["s-mum","Where is Mum?","mum_parent"],
    ["s-dad","Where is Dad?","dad_parent"],
    ["s-love","I love you.","heart"],
    ["s-turn","Can I have a turn, please?","share"],
    ["s-show","I want to show you something.","show_me"],
    ["s-thanks","Thank you for helping me.","smile"],
    ["s-notouch","Please don't touch me.","@notouch"]]],
   ["When I am stuck",[
    ["s-understand","I don't understand.","@confused"],
    ["s-again","Please tell me again, slowly.","talk_2"],
    ["s-think","Please wait. I am thinking.","think"],
    ["s-find","I can't find it. Please help me look.","find"],
    ["s-fix","It is broken. Please fix it.","break_2"],
    ["s-next","What is happening next?","calendar"],
    ["s-self","I want to do it by myself.","@me"],
    ["s-long","How long do I have to wait?","clock"],
    ["s-lost","I am lost. Please call my family.","lost"],
    ["s-tell","Something happened. I want to tell you.","talk_3"]]],
   ["At school",[
    ["s-work","I need help with my work.","work_book"],
    ["s-done","I have finished my work.","correct"],
    ["s-breaks","Can I have a break, please?","relax_2"],
    ["s-bag","I need my school bag.","school_bag"]]]]},
  {id:"acts",name:"Actions",pic:"jump",words:[
    ["make","make","make","v"],["put","put","put","v"],["take","take","take","v"],["find","find","find","v"],["bring","bring","bring","v"],["pushv","push","push_2","v"],["pull","pull","pull","v"],["jump","jump","jump","v"],["run","run","run","v"],["walk","walk","walk","v"],["climb","climb","climb_up","v"],["sit","sit","sit","v"],["stand","stand","stand","v"],["catchv","catch","catch","v"],["kick","kick the ball","kick_ball","v"],["build","build","build","v"],["cutv","cut","cut_with_scissors","v"],["cookv","cook","cook_,_to","v"],["read","read","read","v"],["write","write","write","v"],["watchv","watch","watch_,_to","v"],["listen","listen","hear","v"],["talk","talk","talk_1","v"],["think","think","think","v"],["wash","wash","wash_hands","v"],["tidy","tidy up","tidy_up","v"],["turnon","turn on","turn_on","v"],["turnoff","turn off","turn_off","v"],["close","close","close","v"],["carry","carry","carry","v"],["hold","hold","hold","v"],["pour","pour","pour","v"],["stir","stir","stir","v"],["ride","ride","cycle","v"],["drive","drive","drive","v"],["wakeup","wake up","wake_up","v"],["getdressed","get dressed","get_dressed","v"],["undress","get undressed","undress","v"],["fix","fix","mend","v"],["throwv","throw away","put_in_bin","v"],["pray","pray","pray","v"],["rest","rest","rest","v"],["hurts","hurts","plaster","d"]]},
  {id:"desc",name:"Describe",pic:"hat_too_big",words:[
    ["big","big","hat_too_big","d"],["small","small","clothes_small","d"],["long","long","long","d"],["short","short","short_2","d"],["tall","tall","tall","d"],["fast","fast","fast_2","d"],["hot","hot","hot","d"],["cold","cold","food_cold","d"],["wet","wet","wet","d"],["dry","dry","dry","d"],["clean","clean","clean_hands","d"],["dirty","dirty","dirty","d"],["emptyd","empty","empty","d"],["fulld","full","full","d"],["heavy","heavy","heavy","d"],["lightd","light","lightbulb","d"],["hard","hard","hard","d"],["soft","soft","soft","d"],["sharp","sharp","sharp","d"],["same","same","same","d"],["goodd","good","good","d"],["badd","bad","bad","d"],["up","up","up","d"],["down","down","down","d"],["ind","in","in","d"],["out","out","out","d"],["ond","on","on","d"],["offd","off","off","d"],["under","under","under_1","d"],["over","over","over","d"],["behind","behind","behind","d"],["frontd","in front","front","d"],["beside","next to","beside_next_to","d"],["near","near","near","d"],["red","red","red","d"],["blue","blue","blue","d"],["yellow","yellow","yellow","d"],["green","green","green","d"],["orangec","orange","orange","d"],["purple","purple","purple","d"],["pink","pink","pink","d"],["brown","brown","brown","d"],["black","black","black","d"],["white","white","white","d"]]},
  {id:"small",name:"Little words",pic:"@t:the",words:[
    ["g-i","I","I","g"],["g-am","am","@t:am","g"],["g-is","is","@t:is","g"],["g-are","are","@t:are","g"],["g-was","was","@t:was","g"],["g-a","a","@t:a","g"],["g-the","the","@t:the","g"],["g-my","my","@t:my","g"],["g-your","your","@t:your","g"],["g-it","it","@t:it","g"],["g-this","this","@t:this","g"],["g-that","that","@t:that","g"],["g-he","he","@t:he","g"],["g-she","she","@t:she","g"],["g-we","we","@t:we","g"],["g-they","they","@t:they","g"],["g-his","his","@t:his","g"],["g-her","her","@t:her","g"],["g-and","and","@t:and","g"],["g-or","or","@t:or","g"],["g-but","but","@t:but","g"],["g-because","because","@t:because","g"],["g-not","not","@t:not","g"],["g-can","can","@t:can","g"],["g-can't","can't","@t:can't","g"],["g-will","will","@t:will","g"],["g-do","do","@t:do","g"],["g-don't","don't","@t:don't","g"],["g-did","did","@t:did","g"],["g-have","have","@t:have","g"],["g-has","has","@t:has","g"],["g-need","need","@t:need","g"],["g-to","to","@t:to","g"],["g-for","for","@t:for","g"],["g-of","of","@t:of","g"],["g-at","at","@t:at","g"],["g-from","from","@t:from","g"],["g-here","here","@t:here","g"],["g-there","there","@t:there","g"],["g-some","some","@t:some","g"],["g-all","all","@t:all","g"],["g-too","too","@t:too","g"],["g-very","very","@t:very","g"],["g-if","if","@t:if","g"],["g-so","so","@t:so","g"]]},
  {id:"school",name:"School",pic:"school",words:[
    ["pencil","pencil","pencil","n"],["pen","pen","pen","n"],["paper","paper","paper","n"],["crayon","crayon","crayon","n"],["scissors","scissors","scissors","n"],["glue","glue","glue","n"],["workbook","work book","work_book","n"],["table","table","table","n"],["chair","chair","chair","n"],["desk","desk","desk","n"],["board","whiteboard","whiteboard","n"],["computer","computer","computer_1","n"],["lunchbox","lunch box","lunch_box","n"],["lunch","lunch","lunch_1","n"],["breaktime","break time","break_time_1","n"],["circle","circle time","circle_time","n"],["assembly","assembly","assembly","n"],["maths","maths","maths","n"],["reading","reading","read_book","n"],["writing","writing","write","n"],["art","art","art","n"],["musicc","music class","music_class","n"],["pe","PE","PE","n"],["science","science","science","n"],["letter","letter","letter","n"],["count","count","count","v"],["rulesw","rules","zebra_crossing","n"],["teacher2","teacher","teacher_1b","p"]]},
  {id:"time",name:"Time",pic:"clock",words:[
    ["today","today","today","d"],["tomorrow","tomorrow","tomorrow","d"],["yesterday","yesterday","yesterday","d"],["morning","morning","morning","d"],["afternoon","afternoon","afternoon","d"],["night","night","night","d"],["before","before","before","d"],["after","after","after","d"],["first","first","first","d"],["nextt","next","next","d"],["minute","a minute","minute","d"],["hour","an hour","one_hour","d"],["week","week","week","d"],["weekend","weekend","weekend","d"],["birthday","birthday","celebrate_birthday","d"],["xmas","Christmas","Christmas","d"],["party","party","party_celebration","d"],["sun","sunny","sun","d"],["rain","rainy","rain","d"],["cloud","cloudy","cloudy","d"],["snow","snowy","snow","d"],["stormw","storm","thunder_storm","d"],["rainbow","rainbow","rainbow","d"],["moon","moon","Moon","d"],["spring","spring","spring","d"],["summer","summer","summer","d"],["autumn","autumn","autumn","d"],["winter","winter","winter","d"]]},
  {id:"animals",name:"Animals",pic:"dog",words:[
    ["dog2","dog","dog","n"],["cat2","cat","cat","n"],["bird","bird","bird","n"],["rabbit","rabbit","rabbit","n"],["hamster","hamster","hamster","n"],["horse","horse","horse","n"],["cow","cow","cow","n"],["sheep","sheep","sheep","n"],["piglet","piglet","piglet","n"],["hen","hen","chicken_live","n"],["duck","duck","duck","n"],["mouse","mouse","mouse","n"],["lion","lion","lion","n"],["tiger","tiger","tiger","n"],["elephant","elephant","elephant","n"],["giraffe","giraffe","giraffe","n"],["zebra","zebra","zebra","n"],["bear","bear","bear","n"],["snake","snake","snake","n"],["crocodile","crocodile","crocodile","n"],["frog","frog","frog","n"],["turtle","turtle","turtle","n"],["dolphin","dolphin","dolphin","n"],["whale","whale","killer_whale","n"],["penguin","penguin","penguin","n"],["owl","owl","owl","n"],["dinosaur","dinosaur","dinosaur","n"],["butterfly","butterfly","butterfly","n"],["bee","bee","bee_honey","n"],["spider","spider","spider","n"],["ant","ant","ant","n"]]},
  {id:"abc",name:"Keyboard",pic:"@t:abc",words:[]}
];
for (const c of CATS) if (c.groups) c.words = c.groups.flatMap(g => g[1]).map(([id, t, p]) => [id, t, p, "s", t]);
// How a word sounds after "I want". One tap says "I want an apple, please". Not listed: the word itself.
const NP = {apple:"an apple",banana:"a banana",egg:"an egg",biscuit:"a biscuit",sandwich:"a sandwich",grapes:"some grapes",orangef:"an orange",straw:"a strawberry",pear:"a pear",carrot:"a carrot",potato:"a potato",burger:"a burger",hotdog:"a hot dog",pancake:"a pancake",doughnut:"a doughnut",lolly:"an ice lolly",lollipop:"a lollipop",shake:"a milkshake",spoon:"a spoon",fork:"a fork",plate:"a plate",bowl:"a bowl",strawd:"a straw",
ball:"the ball",football:"the football",lego:"the building bricks",puzzle:"a puzzle",cars:"my toy cars",teddy:"my teddy",tv:"to watch TV",tablet:"my tablet",game:"to play a video game",music:"to listen to music",book:"a book",swing:"to go on the swing",slide:"to go on the slide",tramp:"to go on the trampoline",bike:"to ride my bike",doll:"the doll",dough:"the playdough",puppet:"the puppet",balloon:"a balloon",kite:"the kite",guitar:"the guitar",drum:"the drum",piano:"to play the piano",sand:"to play in the sand",catchp:"to play catch",tickle:"you to tickle me",
home:"to go home",school:"to go to school",outside:"to go outside",pool:"to go swimming",bedroom:"to go to bed",park:"to go to the playground",shop:"to go to the shop",beach:"to go to the beach",cafe:"to go to the café",garden:"to go to the garden",bathroom:"to go to the bathroom",church:"to go to church",temple:"to go to the temple",toiletp:"to go to the toilet",stairs:"to use the stairs",lift:"to go in the lift",car:"to go in the car",bus:"to go on the bus",train:"to go on the train",airplane:"to go on a plane",boat:"to go on a boat",
bathv:"a bath",shower:"a shower",pants:"clean pants",soapt:"the soap",keyt:"the key",remote:"the remote control",battery:"a battery",lamp:"the lamp"};
for (const w of ["blanket","phones","beanbag","bag","coat","shirt","trousers","socks","shoes","pyjamas","brush","glasses","watchn","hat","gloves","scarf","jumper","tshirt","shorts","boots","slippers","towel","hairb","phonet","umbrella"]) NP[w] = "my " + CATS.find(c => c.id === "things").words.find(x => x[0] === w)[1];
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
if (typeof module !== "undefined") module.exports = {NP,QUICK,CATS,RULES,DAY};
