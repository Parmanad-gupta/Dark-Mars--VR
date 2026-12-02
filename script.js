const email = "Info.in@teeg.com";
const subject = "KORUM MALL ";
const AUTO_ROTATE_MS = 20000; // 20 seconds

const feedbacks = [
  // 1
  `🚀 Unbelievable Dark Mars VR Experience! 🚀
I tried the Dark Mars VR ride today and it was an absolute blast! 🎮
The multi-sensory effects, dynamic motion, and 3D visuals felt hyper-realistic. 🪐
Every twist, drop, and rumble kept the excitement at peak level. ⚡
Easily one of the most immersive VR attractions I have ever experienced. 🌟

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm hospitality. 🙏
His friendly guidance made the entire mission even more memorable. 😊

Warm Regards,

`,

  // 2
  `🪐 Thrilling Multi-Sensory Mars Adventure! 🪐
Experiencing Dark Mars VR was hands down the best part of my day! 🌟
The synchronized seat motion, surround sound, and crisp visuals were epic. 🎧
Every second felt intense, lifelike, and packed with pure adrenaline. 🔥
Anyone who loves sci-fi or thrill rides must give this a try. 🚀

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his awesome energy and support. 👏
He welcomed us cheerfully and made sure we had an unforgettable ride. 😄

Best Wishes,

`,

  // 3
  `🔥 Must-Try Multi-Sensory VR Attraction! 🔥
Had an unforgettable journey on Dark Mars VR today! 🛸
The multi-sensory effects made exploring the Red Planet feel completely real. 🌍
From launch to landing, the ride kept us thrilled and smiling non-stop. 😁
It delivers top-tier entertainment for solo riders and groups alike. 🎉

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our session smooth and fun. 🙌
Your polite and helpful attitude added a wonderful touch. ✨

Regards,

`,

  // 4
  `⭐ 5-Star Space Thrill on Dark Mars VR! ⭐
Loved every single moment of the Dark Mars VR multi-sensory attraction! 💖
The blend of 3D visuals, seat motion, and sensory effects was mind-blowing. 🤯
It truly felt like stepping straight into a futuristic Mars expedition. 🚀
The energy around the attraction was vibrant, clean, and welcoming. 🌟

Thanks a ton to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the wonderful service. 🙏
He made the whole experience effortless and super enjoyable. 😊

Warm Regards,

`,

  // 5
  `🎉 Super Fun & Immersive Mars Mission! 🎉
I had an extraordinary time riding Dark Mars VR! 🪐
The multi-sensory motion and sharp graphics pulled us right into the action. ⚡
The ride kept me hooked from the very first second until the end. 🎯
It turned an ordinary outing into an unforgettable space adventure. 🌌

A big thank you to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it special. 👏
His positive energy really stood out throughout our turn. 🌟

Cheers,

`,

  // 6
  `🌌 Next-Level Multi-Sensory VR Ride! 🌌
Dark Mars VR delivers an unreal, next-generation virtual space experience! 🚀
The motion, vibrations, and visual depth blended together seamlessly. 💫
It felt exciting, fast-paced, and completely absorbing from start to finish. 🔥
We walked away with huge smiles and awesome memories. 😄

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his friendly guidance. 🙏
He explained everything clearly and kept the vibe super upbeat. 🎉

Warm Regards,

`,

  // 7
  `🤩 Pure Adrenaline on the Red Planet! 🤩
The Dark Mars VR ride gave me an instant rush of excitement! ⚡
The multi-sensory sensations made every turn across Mars feel intense. 🪐
Every second felt energetic, thrilling, and perfectly paced. 🔥
It is a fantastic attraction for friends, couples, and families alike. 👨‍👩‍👧‍👦

Thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for a great ride experience. 👍
His helpful nature made everything comfortable and fun. 😊

Best Wishes,

`,

  // 8
  `👏 Fantastic Crew & Epic VR Ride! 👏
Really enjoyed the Dark Mars VR session today! 🎮
The multi-sensory ride felt smooth, thrilling, and full of excitement. 🚀
The detailed Martian terrain and motion effects made it extra engaging. 🪐
I would happily recommend this ride to every VR and adventure lover. 🌟

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm support. 🙏
His cheerful service made the experience even better. 😊

Regards,

`,

  // 9
  `🎈 Sci-Fi Fun for Everyone! 🎈
Took a spin on Dark Mars VR and loved every second of the journey! 🛸
The multi-sensory effects make the ride super entertaining and vivid. ✨
It brought instant excitement and thrill to our outing. 🔥
Definitely a standout attraction worth experiencing again and again. 🏆

Kudos to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making us feel so welcome. 👏
His enthusiasm made the whole experience truly memorable. 💖

Warm Regards,

`,

  // 10
  `⚡ Unforgettable Mars Expedition! ⚡
Felt like a real astronaut exploring Mars on Dark Mars VR! 👨‍🚀
The thrilling visuals and multi-sensory motion worked together brilliantly. 🪐
It was action-packed from start to finish with zero dull moments. 💥
A super exciting way to experience futuristic VR entertainment. 🚀

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the awesome hospitality. 🙏
Your friendly smile made our visit extra enjoyable. 😊

Cheers,

`,

  // 11
  `😊 Absolute Highlight of Our Outing! 😊
The best part of our day out was definitely Dark Mars VR! 🌟
The multi-sensory ride was fast-paced, immersive, and genuinely thrilling. ⚡
Moving across the Martian landscape felt surprisingly realistic. 🪐
I had a fantastic time and left with great memories. 🎉

Big thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it extra special. 🙏
His helpful guidance made the ride super easy to enjoy. 👍

Warm Regards,

`,

  // 12
  `🚀 Out-of-This-World VR Thrill! 🚀
Dark Mars VR totally exceeded all my expectations! 🤩
The multi-sensory motion and visuals felt deeply immersive and exciting. 🌌
It gave an awesome mix of space adventure and pure fun. 🪐
Easily one of the coolest VR rides I have tried recently. 🏆

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for great service with a smile. 😄
He made sure everything ran smoothly from start to finish. 👏

Best Wishes,

`,

  // 13
  `🔥 Action-Packed & Exciting VR Ride! 🔥
Had a phenomenal time on Dark Mars VR! 🚀
The lively atmosphere and multi-sensory effects made it an absolute joy. 🎉
It felt adventurous, dramatic, and packed with non-stop thrills. ⚡
A great attraction to enjoy high-energy entertainment. 🌟

Thanks ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for such a memorable experience! 🙏
Your warm and polite support was truly appreciated. 💖

Regards,

`,

  // 14
  `🏆 Top-Notch Multi-Sensory Entertainment! 🏆
Loved trying Dark Mars VR today! 🪐
The ride was smooth, intense, and packed with awesome sensory effects. 💫
The virtual journey across Mars felt dynamic and super engaging. 🚀
Definitely a top-tier attraction for all age groups. 😊

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his helpful nature. 🙏
He made the whole session comfortable and fun. 🎉

Warm Regards,

`,

  // 15
  `🎯 Spot-On Space Adventure! 🎯
Dark Mars VR hit the mark for pure excitement and thrill! 🚀
The multi-sensory motion and views kept me hooked the entire time. 🪐
It felt thrilling and immersive from the very first moment. ⚡
A brilliant attraction to experience with friends and family. 🤗

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our ride awesome. 👏
His energy and hospitality made a big difference. 🌟

Cheers,

`,

  // 16
  `💫 Mind-Blowing Virtual Mars Journey! 💫
Riding Dark Mars VR felt like stepping into a real space mission! 🚀
The motion and multi-sensory effects created an incredible escape. 🌌
It was thrilling, smooth, and deeply entertaining. 🔥
Such an awesome treat for anyone who loves immersive tech. 🤖

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great energy. 🙏
He assisted us cheerfully and made us feel right at home. 😊

Warm Regards,

`,

  // 17
  `🙌 High Energy & Incredible Immersion! 🙌
Had an awesome Dark Mars VR session today! ⚡
The multi-sensory ride stayed exciting from launch right to the end. 🚀
The synchronized movement made the Mars terrain feel completely alive. 🪐
I really enjoyed how thrilling and well-maintained the setup felt. 💯

Thanks a ton to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the warm welcome. 🙏
His attentive service made the experience even better. 🌟

Best Wishes,

`,

  // 18
  `🌟 Cosmic Vibes & Multi-Sensory Thrills! 🌟
Such an electrifying and exciting Dark Mars VR ride! ⚡
It really elevated our day and brought non-stop excitement. 🎉
The multi-sensory effects made every moment feel super fresh. 💫
An easy favorite for anyone looking for serious VR fun. 🎮

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the great experience. 👏
His friendly attitude kept the mood lively and fun. 😄

Regards,

`,

  // 19
  `🎊 Pure Excitement on Dark Mars VR! 🎊
Tried Dark Mars VR and loved how thrilling and realistic it felt! 🪐
The multi-sensory ride delivered huge excitement in just a few minutes. ⚡
The visuals and physical effects made the experience feel super real. 🚀
We had an amazing time and will definitely come back for more. 🔄

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it so memorable. 🙏
Your kindness and support made our visit stand out. 💖

Warm Regards,

`,

  // 20
  `💖 Loved Every Second of Dark Mars VR! 💖
Dark Mars VR was super thrilling, immersive, and unforgettable! 🚀
The multi-sensory effects gave an awesome burst of adrenaline. 💥
The whole ride felt dynamic, smooth, and deeply enjoyable. 🪐
Easily one of the best VR experiences around. 🏆

A big thank you to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his wonderful support. 🙏
He made the experience welcoming from beginning to end. 😊

Cheers,

`,

  // 21
  `🛸 Exploring the Mysteries of Mars! 🛸
What an incredible Dark Mars VR ride! 🪐
The multi-sensory motion and visuals made exploring Mars feel awesome. 🌟
It was intense, smooth, and full of sci-fi adventure. 🚀
I loved how immersive and realistic the whole session was. ✨

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for guiding us so well. 🙏
His warm hospitality made the ride even more enjoyable. 😊

Warm Regards,

`,

  // 22
  `🎮 Best VR Attraction We Have Tried! 🎮
Out of all the VR rides we have experienced, Dark Mars VR stood out most! 🏆
The multi-sensory effects and space visuals felt super entertaining. 🌌
It kept the excitement sky-high throughout the entire ride. 🚀
A top choice if you want thrilling, next-gen VR action. 🔥

Huge thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the fantastic service. 🙏
His helpfulness made our turn smooth and memorable. 👍

Best Wishes,

`,

  // 23
  `✨ Pure Sci-Fi Magic in VR! ✨
Journeying across Mars on Dark Mars VR was an absolute thrill! 🪐
The multi-sensory ride felt lively, dramatic, and well worth it. 🎭
Every sudden turn and effect added an awesome sense of adventure. ⚡
It left us amazed and wanting another round immediately. 🤩

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for your polite and energetic attitude. 🙏
Your support made the experience extra special. 🌟

Regards,

`,

  // 24
  `🔥 High-Octane Multi-Sensory Ride! 🔥
Do not miss Dark Mars VR if you love thrilling attractions! 🚀
The ride is super exciting, immersive, and packed with sensory thrills. 💥
It delivers a fantastic mix of sci-fi action and physical motion. 🪐
A brilliant experience to add excitement to your day. 🎉

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it effortless and fun. 👏
His cheerful guidance made everything simple and enjoyable. 😊

Warm Regards,

`,

  // 25
  `🌟 Simply Outstanding VR Attraction! 🌟
Had a blast on Dark Mars VR today! 🎉
The visuals were sharp and the multi-sensory motion felt super engaging. 👀
It gave an unforgettable Mars adventure from start to finish. 🪐
I truly enjoyed every second of the session. 💖

Big thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great hospitality. 🙏
His friendly nature made us feel very welcome. 🤗

Cheers,

`,

  // 26
  `🎢 Better Than a Theme Park Ride! 🎢
The motion on Dark Mars VR was completely unreal! 🤯
The multi-sensory drops and turns across Mars felt super thrilling. 🪐
It kept the adrenaline high and made the ride unforgettable. 🔥
A fantastic attraction for anyone who loves immersive rides. 🚀

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for ensuring we had a great time. 🙏
Your warm service made our visit truly enjoyable. 😊

Warm Regards,

`,

  // 27
  `😄 Big Smiles & Thrills All Around! 😄
My friends and I absolutely loved Dark Mars VR! 👯‍♂️
It was a super fun group experience full of gasps and excitement. 🎉
The multi-sensory effects felt dynamic, crisp, and entertaining. 💫
We all agreed it was the best part of our day out. 🏆

Special appreciation for ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm hospitality. 🙏
He handled everything smoothly with a great attitude. 👍

Best Wishes,

`,

  // 28
  `🪐 Incredible Red Planet Simulation! 🪐
Exploring the dark terrain of Mars on Dark Mars VR felt mind-blowing! 🤯
The multi-sensory ride was deeply immersive and thrilling. 🚀
It offered an action-packed escape with incredible energy. ⚡
I really enjoyed how realistic the whole experience felt. ✨

Thanks a lot to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the smooth coordination. 🙏
His polite support made the session even better. 😊

Regards,

`,

  // 29
  `💥 Super Thrilling Dark Mars VR Ride! 💥
Had a really exciting time on Dark Mars VR! 🚀
The multi-sensory movement and visuals made the ride feel intense. 🪐
It brought instant adrenaline and plenty of smiles. 😄
Definitely worth trying whenever you get the chance. 🌟

Kudos to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his friendly assistance. 👏
His helpful approach made the experience seamless. 👍

Warm Regards,

`,

  // 30
  `🏅 Great Vibes & Epic Space Ride! 🏅
Had a fantastic time on Dark Mars VR today! 🚀
The ride combined multi-sensory motion with gripping Mars visuals. 🪐
The atmosphere felt energetic, welcoming, and super lively. 🎉
It made our entire outing way more exciting. 🔥

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our visit memorable. 🙏
Your warm hospitality was truly appreciated. 💖

Cheers,

`,

  // 31
  `🌪️ Feel Every Motion on Dark Mars VR! 🌪️
Dark Mars VR makes virtual space travel feel super real! 🚀
The multi-sensory effects gave an intense sense of adventure. 🧭
It felt thrilling, responsive, and packed with excitement. ⚡
I walked away genuinely impressed by the ride quality. 👏

Big shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his awesome support. 🙏
His cheerful attitude made the ride extra enjoyable. 😊

Warm Regards,

`,

  // 32
  `🥳 Weekend Highlight on Dark Mars VR! 🥳
Made our weekend extra thrilling with the Dark Mars VR ride! 🎉
The multi-sensory experience was lively and full of great energy. ⚡
Racing through the Martian landscape kept everyone on the edge. 🪐
It easily became our favorite moment of the entire day. 💖

Thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the great service and smile. 🙏
His friendly guidance made everything super smooth. 👍

Best Wishes,

`,

  // 33
  `💎 Awesome First-Time Multi-Sensory VR! 💎
Tried Dark Mars VR for the first time and loved every moment! 🚀
The ride felt thrilling, dramatic, and surprisingly immersive. 🌌
The multi-sensory effects kept us hooked until the very end. 🔥
A great attraction for newcomers and VR fans alike. 🌟

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for explaining everything clearly. 🙏
His warm support made the first ride super comfortable. 😊

Regards,

`,

  // 34
  `🚀 Smooth Launch to Non-Stop Thrills! 🚀
From launch to finish, Dark Mars VR was pure excitement! 🔥
The multi-sensory space ride felt thrilling, lively, and engaging. 🪐
It delivered an awesome rush of adrenaline in a short time. ⚡
I had a wonderful time and loved the overall energy. 🎉

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making the ride super smooth. 🙏
Your polite and helpful nature made a great impression. 🌟

Warm Regards,

`,

  // 35
  `🤩 Total Crowd-Pleaser VR Experience! 🤩
Tried Dark Mars VR and it was 100% worth every second! 💯
The multi-sensory ride felt exciting, crisp, and full of action. 🚀
The dramatic Mars visuals made the journey super entertaining. 🪐
It turned out to be the most thrilling part of our visit. 🎉

Huge thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his welcoming vibe. 🙏
He made the whole experience cheerful and effortless. 😊

Cheers,

`,

  // 36
  `🌌 Unmatched Thrill & Sensory Immersion! 🌌
Loved every second on Dark Mars VR! 💖
The ride was exhilarating, multi-sensory, and packed with fun. 🎉
It brought a massive dose of excitement to our day. ⚡
A super enjoyable attraction for anyone seeking VR thrills. 🚀

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his dedication. 🙏
His friendly service made our session truly special. 🌟

Warm Regards,

`,

  // 37
  `👏 Well-Organized & Super Thrilling! 👏
Dark Mars VR is super entertaining, smooth, and intense! 🚀
The multi-sensory motion and visuals worked together seamlessly. 🪐
It kept me completely engaged and thrilled throughout. 🔥
Definitely a must-experience ride for everyone. 🌟

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for taking such great care of guests. 🙏
His warm hospitality made the visit extra pleasant. 😊

Best Wishes,

`,

  // 38
  `✨ Immersive, Thrilling & Unforgettable! ✨
Had an incredible ride on Dark Mars VR! 🚀
The multi-sensory effects gave great energy and realistic motion. 🪐
It was super exciting from the very first moment of the mission. ⚡
A fantastic VR attraction to try out with friends. 🎉

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his helpfulness. 🙏
His polite support made the ride even better. 👍

Regards,

`,

  // 39
  `🎯 10/10 Would Ride Dark Mars VR Again! 🎯
I would gladly come back again for another Dark Mars VR session! 🔄
The multi-sensory effects and space visuals felt super thrilling. 🌌
It delivered an unforgettable mix of immersion and excitement. 🚀
A standout highlight of our entire outing. 🏆

Thanks a ton to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it unforgettable. 🙏
Your cheerful service really elevated the experience. 😄

Warm Regards,

`,

  // 40
  `🌟 Amazing Hospitality & Epic VR Ride! 🌟
Had an awesome ride on Dark Mars VR today! 🚀
The multi-sensory experience was lively, intense, and super fun. 🔥
The Mars environment and seat motion felt really engaging. 🪐
Such a thrilling addition to our day out. 🎉

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his positive energy. 🙏
He made us feel welcome and well looked after. 😊

Cheers,

`,

  // 41
  `🪐 Real Space Mission Vibes in VR! 🪐
Dark Mars VR felt so thrilling, futuristic, and adventurous! 🚀
Navigating the dark Martian terrain gave an awesome sense of rush. ⚡
The multi-sensory effects were engaging from start to end. 💫
I loved how energetic and immersive the whole ride felt. 🌟

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for such a seamless experience. 🙏
His friendly guidance made everything super easy. 👍

Warm Regards,

`,

  // 42
  `🎉 Packed with Action & Sensory Thrills! 🎉
Had a super thrilling Dark Mars VR ride! 🚀
It was full of excitement, motion, and awesome energy. ⚡
The multi-sensory simulation kept things intense and entertaining. 🪐
A brilliant way to enjoy next-level VR fun. 🎮

Big thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his cheerful assistance. 🙏
His warm attitude made our visit extra special. 💖

Best Wishes,

`,

  // 43
  `💫 Gripping Visuals & Multi-Sensory Motion! 💫
The graphics and sensory effects on Dark Mars VR were awesome! 🎨
The ride felt thrilling, responsive, and seriously fun. 🚀
Every moment of the Mars journey felt dynamic and fresh. 🪐
I truly enjoyed the entire experience from start to finish. 🌟

Kudos to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our session awesome. 👏
Your helpfulness and smile made a big difference. 😊

Regards,

`,

  // 44
  `🔥 Electrifying Multi-Sensory VR Fun! 🔥
Had an electrifying time on Dark Mars VR today! ⚡
The multi-sensory ride gave a great rush of thrill and excitement. 🚀
The virtual space journey felt engaging from start to finish. 🪐
Definitely a highlight of our entire day. 🎉

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the warm hospitality. 🙏
His polite service made the experience memorable. 💖

Warm Regards,

`,

  // 45
  `😊 Heart-Pounding & Joyful VR Ride! 😊
Dark Mars VR gave us non-stop thrills and big smiles! 😄
The multi-sensory ride felt lively, intense, and super entertaining. 🚀
Exploring the Red Planet in VR was an unforgettable rush. 🪐
We left with great memories and high spirits. 🎉

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great guidance. 🙏
His friendly support made everything enjoyable. 👍

Cheers,

`,

  // 46
  `🏆 Top-Quality Multi-Sensory VR! 🏆
Had a fantastic Dark Mars VR experience! 🚀
The ride was immersive, thrilling, and full of awesome energy. ⚡
The multi-sensory effects made it engaging from start to finish. 🪐
A wonderful attraction for anyone who loves exciting rides. 🌟

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his kind support. 🙏
His cheerful attitude made our turn super smooth. 😊

Warm Regards,

`,

  // 47
  `🚀 Cosmic Thrills on Dark Mars VR! 🚀
Ventured across Mars and absolutely loved the Dark Mars VR ride! 🪐
The multi-sensory simulation was exciting and full of action. 💥
It felt thrilling and engaging from beginning to end. 🔥
I would definitely recommend it to all VR enthusiasts. 🎮

Thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it so enjoyable. 🙏
His warm hospitality added so much to the experience. 💖

Best Wishes,

`,

  // 48
  `🎊 Great Thrill for Space & VR Lovers! 🎊
Dark Mars VR is a phenomenal multi-sensory ride! 🚀
It delivers great excitement for both beginners and thrill seekers. ⚡
The synchronized motion and Mars visuals made it really gripping. 🪐
We had a fantastic time trying it out today. 🎉

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for your wonderful service. 🙏
Your helpfulness and energy made it memorable. 🌟

Regards,

`,

  // 49
  `⭐ Truly Memorable VR Experience! ⭐
Our day out became extra memorable thanks to Dark Mars VR! 🎉
The multi-sensory ride was thrilling, smooth, and full of excitement. 🚀
Exploring the dark Martian surface felt vivid and enjoyable. 🪐
It turned out to be the top highlight of our day. 🏆

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm and friendly nature. 👏
He made the whole experience welcoming and fun. 😊

Warm Regards,

`,

  // 50
  `💖 Pure Adrenaline & Space Adventure! 💖
Loved every moment of Dark Mars VR! 🚀
The multi-sensory ride was thrilling, immersive, and full of energy. ⚡
The Mars expedition felt exciting from start to finish. 🪐
It made our visit truly special and unforgettable. 🌟

A heartfelt thank you to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it special. 🙏
His wonderful service and smile stood out the most. 😄

Cheers,

`,
];

let savedIndex = parseInt(localStorage.getItem("dark_mars_vr_index"), 10);
let currentIndex = Number.isNaN(savedIndex)
  ? 0
  : (savedIndex + 1) % feedbacks.length;
localStorage.setItem("dark_mars_vr_index", currentIndex);

function renderQR(index) {
  const qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = "";

  const timerNoteEl = document.getElementById("timer-note");
  if (timerNoteEl) {
    timerNoteEl.innerText = `Auto-changes every ${AUTO_ROTATE_MS / 1000}s`;
  }

  const emailLink =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(feedbacks[index]);

  new QRCode(qrContainer, {
    text: emailLink,
    width: 280,
    height: 280,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M,
  });

  // Number badge in the center of the QR code
  const numBadge = document.createElement("div");
  numBadge.className = "qr-center-number";
  numBadge.innerText = index + 1;
  qrContainer.appendChild(numBadge);
}

renderQR(currentIndex);

setInterval(() => {
  currentIndex = (currentIndex + 1) % feedbacks.length;
  localStorage.setItem("dark_mars_vr_index", currentIndex);
  renderQR(currentIndex);
}, AUTO_ROTATE_MS);