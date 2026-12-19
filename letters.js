// 179 original, fictional letters written for this project. Format: name|feeling|letter
// L Love, O Longing, F Friendship, G Gratitude, R Regret, X Grief, H Hope
(function(){
const punjabi = `
Akshita|R|ਉਸ ਦਿਨ ਤੂੰ ਪੁੱਛਿਆ ਸੀ, ‘ਚਾਹ ਪੀਣੀ ਏ?’ I said I had a train to catch. It was the first time in my life I got to the station early. I wish I’d had the chai.
Pandey|L|You fold my dupatta corner to corner while arguing with me. I have started leaving it crumpled, and picking small fights. Please never notice.
Jasleen|O|The Activa you taught me on has been sold. I still slow down at the gurdwara turn, waiting for you to scream “brake, pagal!” No one else has ever trusted my brakes so little.
Arshdeep|F|You owe me 340 rupees from the canteen. I don’t want it. I want an excuse to call you in Brampton. Pick up on Sunday, even if it’s late there.
Mehar|H|You’re only three, and you call every bird a kaan. Masi hopes you stay this sure of yourself, even after someone corrects you. Keep that stubbornness for bigger things.
Navjot|G|When Papa was in PGI you brought parathe wrapped in your school newspaper. You never asked how he was. You just asked if I’d eaten.
Prabhjot|R|I laughed when they mocked your accent. You looked at me, not at them. I have been hearing that silence for nine years.
Simran|L|I memorised your bus timing before your birthday. Priorities.
Sehaj|H|Veere, the visa got refused, not you. Come eat. We’ll fill the form again after Mummy stops crying and starts cooking.
Ravneet|F|We planned a Goa trip in 2017. The group chat is still called Goa Final. I refuse to leave until someone books something.
Guneet|X|Your number is still on the fridge under the gas agency’s. Biji, we changed the cylinder man twice. We are not changing that paper. Some evenings I almost dial it, just to hear it ring.
Manpreet|G|You stayed on the call while I walked home past the dark stretch, talking about your landlord’s goat. I knew what you were doing. I never thanked you for pretending that goat was urgent.
Harleen|R|I said your wedding lehenga was too bright. You looked like the whole of Vaisakhi. I was only jealous that you were leaving.
Amrit|O|Tera patang wala manjha is still in the storeroom. Basant keeps coming. You keep not.
Jaspreet|X|I saved the voice note where you’re just asking me to bring dahi. Twelve seconds. I ration it. I still haven’t bought that dahi.
Gurpreet|G|Sir, you said my handwriting looked like a fight between ants, then stayed after school to fix it. I sign cheques beautifully now.
Kiran|L|Forty years, and you still give me the middle of the parantha. Don’t think I haven’t noticed. I pretend to argue so you will insist.
Anmol|F|I told everyone I beat you at carrom. You were letting me win because my dog had died. Fine. You’re the champion. Come back for a rematch, and this time try.
Tanveer|R|You sent a rishta-meeting photo and asked, “How do I look?” I typed “nice.” I had a whole paragraph.
Harman|H|The mango sapling we planted behind your dad’s shop has four leaves. Don’t laugh. Last year it had two. Come see it before the next monsoon.
Navneet|O|Hostel Maggi tastes wrong in a real kitchen. I think the missing ingredient is you, stealing it from the pan. Bring your own spoon, you never did.
Balwinder|G|Uncle ji, you fixed my cycle chain for six years and never took a rupee. I’m an engineer now. I still can’t do it.
Jasmeet|F|You cut my fringe the night before farewell. It was a crime. I have never trusted anyone so completely since. The photos are terrible and I look at them often.
Rupinder|X|Papa, the tractor started first try today. I turned round to tell you. The tea you left me to make is still too sweet.
Sukhman|H|Little brother, you don’t have to be the strong one because I left. Call me, even just to complain about the Wi-Fi. I miss being interrupted by you.
Inderpal|R|You asked me to come to your play. I came for the last five minutes and said you were brilliant. I hope somebody sat through the whole thing.
Manveer|L|I took the longer road to your tuition centre for a whole year. My legs have never forgiven either of us.
Parneet|G|You whispered the answer to question six. It was wrong. Still, nobody else even tried. Thank you. The teacher glared at you, and you just shrugged.
Lovepreet|O|Melbourne has good coffee and no one who yells my full name from the terrace.
Kamaljit|R|Mum, I snapped when you asked how to forward a photo. You once taught me to tie my shoes forty times.
Ramandeep|F|You keep my secrets badly and my spare key perfectly. I’ve decided that’s enough. Please never let anyone else water my plants.
Satnam|G|The night my scooter died in Kharar, you pushed it two kilometres in chappals. I never got your surname, only your blisters. I still look for you outside that bus stand.
Avneet|H|Didi says the scar won’t fade. Maybe. But yesterday you wore sleeveless and forgot about it till lunch.
Charanjit|X|Nanaji, your radio still catches only one station clearly. We’ve stopped trying to tune it. The static sounds like you clearing your throat.
Damanpreet|L|You said you hate surprises, then cried over a samosa with a candle in it. I’m keeping that information. There will be another one next year, so prepare your face.
Gagandeep|R|I kept your library book and your friendship ended over something sillier. I still have the book.
Harpreet|F|Every time someone says “bas five minutes,” I know they learned nothing from you. You meant ninety.
Ishmeet|H|I’m learning the raag you used to practise. The neighbours are suffering. I’m on week three. You may return and complain any time.
Japji|G|You were six and gave me your Frooti when I lost my job. Best severance package I got. You are eighteen now and will deny this completely.
Karanveer|O|We broke up sensibly. I hate how sensible. I wish one of us had been stupid enough to come back.
Maninder|X|Your kurta still smells faintly of your hair oil. I open the trunk less often, so it lasts.
Nimrat|L|Your mother asked my intentions. I said honourable. I meant I’d like to hear you sneeze for fifty years. She gave me a second ladoo, so I think it went well.
Onkar|R|Dadaji asked me to sit for one more story. The match was on. I don’t even remember who played.
Puneet|F|Remember running from Sharma aunty’s guava tree? She knew. She has sent guavas for your mother every winter since. I have never told her you were the lookout.
Rasleen|H|This year I’m applying to art school. You were the first to say my cows looked like cows. If they reject me, you still have to praise the cows.
Tavleen|O|I passed a shop playing our song and bought a whole bedsheet so I could stay till it ended.
Gurnoor|G|You taught me to say no by saying it for me, loudly, to that auto driver. I can do it myself now. Mostly. The last bit of courage still sounds like your voice.
Jagroop|R|I blamed you for the broken window. You took the scolding without looking at me. I owe you one window.
Yuvraj|F|You cried at my send-off and blamed the tadka. There was no tadka, yaar. Call when you land, and call again when you’re lonely.
Sandeep|X|The team still leaves the left wing to you in practice. Nobody decided it. We just do. Some days someone passes there anyway, to nobody.
Amandeep|L|Tu rotiyan gol nahi bana sakda. I have eaten every map of India with love. Keep making them, even the one shaped like Gujarat.
Deepinder|H|We haven’t spoken since the property fight. The lohri fire is at seven. I’m not saying come. I’m saying there’s gajak.`;
const others = `
Zoya|G|You sat beside me outside the exam hall and peeled an orange in one long strip. I don’t remember a single question from that paper. I remember that you gave me half.
Aanya|H|Beta, you said the new school feels too big. So did your feet in last year’s shoes. Give it one more monsoon.
Ishaan|R|You showed me your poem and I corrected the spelling. That was the last one you showed me.
Kavya|F|I still save window seats for you, then feel silly and put my bag there. Last week a stranger asked for the seat and I almost said no.
Rohan|O|The Pune local goes past your old stop. I look up every time, like a fool with excellent habits.
Aditi|L|You read the ending first. I married you anyway. You still do it, and I still pretend to be shocked.
Dev|X|Appa’s chess board is still mid-game. It was your move, and now it’s nobody’s. I dust around the pieces so nothing shifts.
Naina|G|On the night train you shared your shawl and your thepla, and got off at Surat before I woke. I hope life has been warm to you.
Meera|R|I returned your letters unopened to look strong. I have never wondered so hard about an envelope.
Arjun|H|You failed the driving test thrice. The fourth slot is Tuesday. I’ve moved my meetings and hidden my fear.
Ananya|F|You saw my haircut and said “Interesting.” I have feared that word ever since, and trusted you completely. Say it once more. I’m thinking of bangs.
Vivaan|L|You made me a paper crown from the electricity bill. We paid a late fee. Worth it.
Fatima|G|Your ammi fed me sewaiyan the Eid I couldn’t go home. I still judge every bowl against hers.
Kabir|O|I kept your side of the bookshelf empty. Then a plant moved in. It doesn’t annotate anything. I miss your rude pencil notes in my margins.
Priya|R|You said you were fine and I was relieved, because I was busy. I should have asked twice. I have learnt to ask twice now. I wish you’d been first.
Siddharth|F|We haven’t talked in years, yet I know you’d hate this new biscuit packaging. I bought a packet just to be annoyed on your behalf.
Lakshmi|X|Paati, I made your rasam. Amma ate quietly and then asked for more. We didn’t look at each other.
Rahul|L|I wasn’t interested in cricket. You should know this before our twentieth anniversary. I learnt what a googly was for you, and I’d like credit.
Tara|H|One day you’ll walk past that office without your stomach turning. I’ll buy the kulfi.
Aryan|G|You pretended to need notes so I’d have a reason to leave my room. You never needed those notes. You topped that class.
Ira|O|The sea was loud at Varkala. I said your name into it, just to use it.
Nikhil|R|I left the farewell early so you couldn’t say goodbye. It worked. Horribly.
Sana|F|You are still my emergency contact. Please continue to not be an emergency person. I have not been informed of any change, so don’t try.
Vikram|X|Your helmet is on the hook. I dust it on Sundays. I still cook for your usual arrival time.
Ritu|G|Ma’am, you never made me read aloud until the day I raised my hand. Thank you for waiting all of July.
Farhan|L|You salt my cucumber before I ask. That’s it. That’s the confession. Nobody has managed it since, though one person tried with sugar.
Pooja|R|I didn’t invite you because your gift would be small. You would have danced the most.
Neel|H|Your first pot collapsed. The second is leaning. I already want to drink from the third.
Shreya|O|Ten years of different cities. I still buy two movie tickets in my head. Then I remember, and put my bag on the second seat.
Aditya|F|You told me the spinach was in my teeth before the interview. A lesser man would have let me shine.
Diya|L|You call me at 2 a.m. about ceiling noises. I hope it’s always me you call. It is usually a pigeon. I will still come and check.
Om|X|Baba, the tulsi survived. I talk to it in your scolding voice. It has new leaves this week. I wanted you to know.
Anjali|G|You watched my baby so I could sleep for one hour. You let it be four.
Yash|R|I said your startup idea was silly. It was. But you wanted a friend, not an auditor.
Nandini|F|Our mothers think we’ve lost touch. We just send each other photos of ugly lamps. I found a peacock one with a clock in it. Brace yourself.
Reyansh|H|Chhotu, the stammer doesn’t hide your jokes. They’re worth waiting for.
Mitali|O|Durga Puja came. I saw a yellow sari and walked halfway across the pandal. She turned around, and I had to pretend I wanted prasad.
Tenzin|G|At the Manali bus stand you gave me your gloves. I still have them. I still don’t ski.
Joseph|X|Your Christmas cake recipe says “rum, as needed.” We needed you to say how much.
Sneha|L|I rehearsed “I like you” on the lift mirror. Your neighbour now thinks I like him. Coffee on Saturday would really help clear things up with him.
Kunal|R|I borrowed your interview shirt and returned it with chutney. Then I stopped calling, out of shame. About chutney.
Ayesha|H|The clinic calls on Friday. Whatever they say, we’re getting golgappe after.
Harsh|F|You laughed so hard at my fall that you fell too. Real solidarity. The bruise healed in a week. I still think about it fondly.
Leela|G|Ajji, you kept my report card with no red marks hidden, and the other one hidden better.
Manav|O|You only fixed my headphones once, on a Delhi Metro. I have been untangling them slowly ever since.
Imran|G|You ran after my bus with my tiffin, in one slipper. I was too embarrassed to wave. I’m waving now, fifteen years late.
Devika|H|The balcony chilli you gave up on has one red one. I’m not plucking it until you visit and admit you were wrong.`;
const more = `
jyoti|F|You practised your wedding entry in my hostel corridor with a bedsheet for a lehenga. The real one was lovely. I still prefer the bedsheet, and the girl tripping over it.
deepika|G|At Prayagraj junction my bag tore and you gave me your dupatta to tie it. Your train left first. I still have the dupatta and no way to return it.
Ankit|R|You wanted to fly kites in Aminabad that Sunday. I had coaching. The coaching taught me nothing I remember, and you moved to Pune on Monday.
Saurabh|L|You still bring me Mathura pede and pretend they were on the way. Mathura is not on the way to anywhere we live.
Pratibha|H|Didi, the bank exam is one morning, not your whole life. Amma has made dahi-cheeni. Eat it and go scare that paper.
Alok|X|Bhaiya, Banaras ghats are the same. The chaiwala asked where you were. I ordered two cups so I would not have to answer.
Shubham|F|We bunked maths to eat tikki behind the college. Your father caught us, sat down, and ordered one too. Best man I ever met.
Neha|O|You moved to Canada and I still save gossip from the mohalla for you. The Tiwari wedding alone needs three hours.
Vivek|R|I said Kanpur was too small for your dreams and left. You built yours right there. I was the one who needed a bigger excuse.
Awadhesh|G|Chacha, you sold your scooter for my first semester and told everyone it was giving trouble. It was running perfectly. I checked.
Manju|X|Dadi, the mango pickle went bad this year. Nobody knows how much sun you gave it. We all have different theories and none of yours.
Shalini|L|You argue about the fan speed every night. Last week you travelled and I slept terribly with it exactly how I like.
Abhishek|H|Your shop had two customers today. Yesterday it had one. I’m not good at business, but I can see which way that goes.
Rinki|F|You pierced your own ear in our bathroom and fainted. I have never told anyone. I’m only writing it down.
Gaurav|O|The Gorakhpur house is locked now. I peeped through the gate and our cricket stumps are still drawn on the wall.
Nisha|G|When nobody at the new office ate with me, you moved your tiffin over without asking. You never made it a thing.
Prashant|R|You called the night before your surgery. I said I’d ring back after dinner. You were fine. I still haven’t forgiven the dinner.
Sunita|L|Thirty-one years, and you still pretend the last gulab jamun is too sweet for you.
Akash|H|The army list comes out again in spring. Run in the mornings. I’ll ride the cycle beside you and complain.
Swati|F|Your mehendi advice ruined my palms before Teej. I came back the next year. That is loyalty, or a lack of sense.
Rajeev|X|Papa, your reading glasses are still on the newspaper. Mummy moves them to dust and puts them back exactly.
Kusum|G|Teacher ji, you came to our house in Jhansi to convince Baba to let me study. I am a doctor. He tells people it was his idea.
Utkarsh|R|I laughed at your English at the interview practice. You stopped practising with me, and got better without me.
Garima|O|Every Tuesday I pass the Hanuman temple stall where you’d steal my boondi. Nobody steals it now. It’s too much boondi.
Anurag|F|You drove to Agra at midnight because I was sad, then complained about petrol for six months. Both helped.
Bhavna|H|You don’t have to go back to that house. The spare room has a fan, a key and no questions.
Mohit|L|You iron my shirt badly on important days. I wear it anyway and feel completely prepared.
Komal|R|You asked me to say something at your farewell. I said I don’t do speeches. I had written two pages.
Pankaj|G|You taught me to cross the road at Charbagh by holding my collar. I was nineteen and deeply offended. I’m alive.
Archana|X|Mausi, I still buy bangles one size too big, the way you liked, so they could make more noise.
Sakshi|F|Our fight lasted four days. It was about a hair clip. I have the clip. Come negotiate.
Irfan|G|Your abba stitched my school uniform overnight and refused money. I think of you both whenever a button holds.
Rukhsar|O|The terrace in Aligarh had one patch of shade. I have had large balconies since and missed sharing that patch.
Debjit|H|Your film got rejected again. I watched it twice. The second time I cried at the right place, so keep going.
Ananth|L|You make filter coffee before waking me, as if consciousness were something you’d like to negotiate gently.
Kritika|R|I forwarded your secret to one person. She forwarded it to Lucknow. I never admitted where it started.
Omkar|F|You still call me by the name of the character I forgot my lines as. It was 2009, yaar.
Swapna|G|You noticed I was wearing the same two kurtas and gifted me three, saying they didn’t fit you. They were your size exactly.
Bhaskar|X|Nana, the neem you planted shades the whole courtyard now. We fight over who sits where you did.
Lalita|H|Amma, learning to sign your name at sixty is not late. Yesterday’s L was magnificent.
Hetal|F|You packed thepla for my breakup. No advice, just thepla. It was the only sensible thing anyone did.
Jignesh|R|I borrowed your notes and topped. You failed by two marks. I never once said it was your handwriting that saved me.
Revathi|O|The jasmine seller still asks if my friend is coming back. I keep saying next month, for both of us.
Senthil|G|You waited with me in the rain till my bus came, though yours had passed twice. I pretended not to see.
Anwesha|L|You corrected my Bangla in front of your whole family. I have been making mistakes on purpose ever since.
Chirag|H|The doctor said three more months of physio. You said forever. I’ve written three months on the calendar in red.
Mansi|F|We promised to grow old on the same verandah. Start looking at verandahs. My knees have begun early.
Tushar|R|You invited me to your sister’s wedding in Meerut. I sent an emoji and money. You wanted me to dance.
Payal|X|Your ringtone played in a shop in Bareilly. I stood there holding detergent until it stopped.
Faiz|G|You saved me the corner seat at the library all exam season. You said it was coincidence, every single day for a month.`;
const extra = `
Kavita|G|Didi, you sold your bangles for my coaching fees and said they pinched. I am a teacher now. Every student I scold, I am secretly scolding on your behalf.
Radhika|L|You hum Kishore Kumar while chopping onions and cry anyway. I tell you it’s the onions. I would like to keep believing that for another forty years.
Sunaina|R|I told Papa about your boyfriend to win one argument. I lost the sister instead. Come home. I’ll say it was me who lied.
Tanvi|F|We shared one umbrella on the Mumbai local platform for three years. I’m dry now, and I hate it.
Vaishnavi|G|Ajji, you drew kolam on the doorstep every morning. My flat has no doorstep. I draw it on the lift floor with rice flour and let the neighbours wonder.
Pallavi|O|Pune winters smell like your coffee flask. I walked behind a stranger carrying the same one for two whole lanes.
Rashmi|H|You said you’d never write again after the rejection. Yesterday I found three pages on your desk. I put the paperweight back exactly where it was.
Sharmila|X|Maa, the sewing machine still has your thread in it, half a hem unfinished. We cannot decide who is allowed to finish it.
Madhuri|F|You laughed through my whole badly sung ghazal at the college fest. I have never been so humiliated or so well supported.
Gayatri|R|I skipped your Bharatanatyam arangetram for a cricket final. India lost. So did I. I have watched your video thirty times since.
Ishita|L|You text ‘reached?’ every night without fail. I have started getting nervous on the nights you forget.
Jhanvi|G|You shared your tiffin when I forgot mine, then pretended you hated sabzi. Aloo-gobhi has never tasted so much like friendship.
Bindiya|H|Bhabhi, the shop is yours now in every way but the board. Let me paint your name on it before Diwali.
Charulata|X|Nani, I finally made your luchi. They puffed. I stood alone in the kitchen cheering, and no one answered.
Trisha|F|You called me at 3 a.m. in Kolkata to say the rain smelled like our school. I opened my window. It did.
Poorvi|R|I corrected your Hindi in front of everyone. You never raised your hand again. I would give a lot to hear one wrong word from you now.
Ruchi|O|Whenever the Ganga aarti begins in Haridwar, I look for your yellow dupatta in the crowd. It’s always someone else’s.
Sarika|G|You brought rajma-chawal to the hospital on day four, when everyone had stopped asking what we needed. Thank you for never asking.
Divya|H|You keep saying you’re too old to learn swimming. The pool is ten metres. I will stand in the shallow end, shouting.
Lavanya|L|You hold the idli plate steady while I take the photo. Fifteen years married and I still post it as ‘my favourite person’.
Nalini|F|We swapped saris at your sister’s wedding by mistake. I still wear yours. I take the compliments and tell no one whose it is.
Yamini|X|Thatha, your veena has gathered dust and one stubborn lizard. We named him after you, and now nobody can bear to remove him.
Vinay|R|I laughed at your first pair of glasses. You laughed with me. I have regretted my laughter and admired yours ever since.
Pranav|F|You took the blame for the broken car window and let Papa think it was a cricket ball. He keeps that ball on the shelf, as evidence.
Harish|G|Bhaiya, you said the ticket was extra, but I saw the receipt. Thank you for ironing my first interview shirt on your day off.
Naveen|O|The Hyderabad biryani place has the same table, the same waiter and nobody to complain about the spice with.
Rajat|H|You’ve applied six times. The seventh form is already filled in my handwriting, because you refuse to believe that you can.
Tarun|L|I proposed in a dosa queue. You said yes before the dosa arrived. Best decision either of us has made.
Mukesh|X|Papa, the Murphy radio still plays one station. Chhotu moved the dial once and the whole house shouted until he put it back.
Suraj|G|You carried my bag up four floors in Nainital when my knee gave out, then swore it was light. It was full of books.`;
const read = s => s.trim().split("\n").map(x => x.split("|"));
const a = read(punjabi), b = read(others), c = read(more), d = read(extra), out = [];
for (let i = 0; i < Math.max(a.length, b.length, c.length, d.length); i++) [a[i], b[i], c[i], d[i]].forEach(x => x && out.push({id:"seed-"+x[0].toLowerCase(), name:x[0], feeling:{L:"Love",O:"Longing",F:"Friendship",G:"Gratitude",R:"Regret",X:"Grief",H:"Hope"}[x[1]], message:x[2]}));
window.DDK_LETTERS = out;
window.DDK_PUNJABI = a.length;
})();
