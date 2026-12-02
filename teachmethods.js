/* ===== 🧰 ឃ្លាំងវិធីសាស្ត្របង្រៀន (Teaching Methods Playbook) · ផ្ទាំង p22 =====
   Vanilla JS · ទិន្នន័យ `TMLIB.list` ងាយបន្ថែមវិធីថ្មី (ចម្លង object មួយ) · SVG គូរដោយកូដ (គ្មានរូបភាព · គ្មាន emoji ក្នុង SVG)
   ផ្នែក SVG: `svg:"jigsaw"|"cafe"|"e5"|"flip"|"induct"|"inquiry"` · គ្រប់ជំហាន `phases[i]` ត្រូវនឹង <g data-ph=i> */
(function(){
"use strict";
var CATS=[["all","ទាំងអស់"],["group","ការងារក្រុម"],["explore","ការរុករក"],["modern","ការបង្រៀនប្រពៃណីទំនើប"]];
var CATN={group:"ការងារក្រុម",explore:"ការរុករក",modern:"ប្រពៃណីទំនើប"};

/* ---------- ទិន្នន័យវិធីសាស្ត្រ ---------- */
var LIST=[
{id:"jigsaw",n:"Jigsaw",kh:"វិធីសាស្ត្រផ្គុំរូប / ក្រុមជំនាញ",cat:"group",ico:"🧩",svg:"jigsaw",
 sum:"សិស្សម្នាក់ៗក្លាយជា «អ្នកជំនាញ» លើផ្នែកមួយនៃមេរៀន រួចត្រឡប់ទៅបង្រៀនមិត្តក្នុងក្រុមដើម។",
 goal:"ឱ្យសិស្សគ្រប់រូបទទួលខុសត្រូវលើការរៀនរបស់ខ្លួន និងរបស់មិត្ត · រៀនមេរៀនវែងបានលឿនដោយចែកផ្នែក · ហ្វឹកហាត់ការពន្យល់ជាភាសាគណិតវិទ្យា។",
 dur:"45–90 នាទី (សមស្របមេរៀនមាន 3–4 ផ្នែករង)",
 phases:[
  {t:"ក្រុមដើម",d:"ចែកសិស្សជាក្រុម 4 នាក់ (ក្រុមដើម / Home group)។ ចែកលេខ ឬពណ៌ឱ្យសមាជិកម្នាក់ៗ ទទួលផ្នែកមេរៀនផ្សេងគ្នា (1, 2, 3, 4)។ ពន្យល់ច្បាប់ និងពេលវេលា។"},
  {t:"ក្រុមជំនាញ",d:"សិស្សដែលមានលេខដូចគ្នាពីគ្រប់ក្រុមមកជួបគ្នា (ក្រុមជំនាញ / Expert group) 8–12 នាទី៖ អានឯកសារ ដោះស្រាយលំហាត់គំរូ ហើយរៀបចំរបៀបបង្រៀនផ្នែករបស់ខ្លួន។"},
  {t:"ត្រឡប់ក្រុមដើម",d:"អ្នកជំនាញត្រឡប់ទៅក្រុមដើម ហើយបង្រៀនផ្នែករបស់ខ្លួនម្នាក់ម្ដង (ម្នាក់ 5 នាទី)។ មិត្តចុះកំណត់ត្រា និងសួរសំណួរ។ គ្រូដើរតាមដាន។"},
  {t:"វាយតម្លៃ",d:"សិស្សធ្វើតេស្តខ្លីបុគ្គល ឬដោះស្រាយលំហាត់រួមដែលត្រូវការគ្រប់ផ្នែក។ គ្រូសង្ខេប ហើយកែការយល់ច្រឡំ។"}],
 math:[
  {g:"7",t:"ប្រមាណវិធីលើចំនួនទាំងមូល",d:"4 ផ្នែក៖ បូក · ដក · គុណ · ចែក ជាមួយសញ្ញា។ ក្រុមជំនាញផ្នែកនីមួយៗរៀបច្បាប់សញ្ញា និងឧទាហរណ៍។"},
  {g:"9",t:"រូបមន្តសមីការដឺក្រេទី 2",d:"4 ផ្នែក៖ ដាក់កត្តា · បំពេញការេ · រូបមន្ត Δ · វិធីជ្រើសរើសវិធីដោះស្រាយ។"},
  {g:"12",t:"ក្បួនដេរីវេ",d:"4 ផ្នែក៖ ផលបូក · ផលគុណ · ផលចែក · អនុគមន៍ភ្ជាប់ (chain rule) ជាមួយលំហាត់គំរូផ្ទាល់ខ្លួន។"}],
 caution:["ផ្នែកនីមួយៗត្រូវមានទំហំ និងកម្រិតពិបាកប្រហាក់ប្រហែលគ្នា។","សិស្សខ្សោយអាចបរាជ័យពេលបង្រៀន៖ ផ្ដល់ក្រដាសគន្លឹះ និងលំហាត់គំរូដែលមានចម្លើយ។","ក្រុម 4 នាក់ ចែកមិនស្មើ → ដាក់អ្នកជំនាញ 2 នាក់ក្នុងផ្នែកតែមួយ ក្នុងក្រុមដើម។","គ្រូត្រូវកំណត់ម៉ោងច្បាស់ ដើម្បីកុំឱ្យក្រុមជំនាញយឺត។"]},

{id:"cafe",n:"World Café",kh:"ហាងកាហ្វេពិភពលោក",cat:"group",ico:"☕",svg:"cafe",
 sum:"សិស្សពិភាក្សាសំណួរសំខាន់ៗតាមតុ ហើយផ្លាស់តុជាជុំៗ ដើម្បីបន្ថែមគំនិត និងភ្ជាប់ការយល់ដឹងរបស់ថ្នាក់ទាំងមូល។",
 goal:"ប្រមូលគំនិតច្រើនជ្រុងពីសិស្សគ្រប់រូប · បង្កើតបរិយាកាសសន្ទនាសុវត្ថិភាព · ភ្ជាប់គំនិតរវាងក្រុម និងសង្ខេបជាសន្និដ្ឋានរួម។",
 dur:"40–60 នាទី (3 ជុំ × 8–10 នាទី + សង្ខេប)",
 phases:[
  {t:"ជុំទី 1 · ពិភាក្សា",d:"រៀបតុ 3–5 ដោយមានក្រដាសធំ និងប៊ិច។ តុនីមួយៗមានសំណួរ ឬបញ្ហាមួយ។ ជ្រើសអ្នកផ្ទុកតុ (Host) 1 នាក់ដែលនៅតុនេះរហូត។ សមាជិកពិភាក្សា និងកត់ត្រាលើក្រដាស 8–10 នាទី។"},
  {t:"ជុំទី 2 · ផ្លាស់តុ",d:"សមាជិកផ្លាស់ទៅតុថ្មី (ឱ្យចែកខ្ញែកគ្នា)។ អ្នកផ្ទុកតុសង្ខេបអ្វីដែលតុនេះបានពិភាក្សាក្នុងជុំមុន រួចក្រុមថ្មីបន្ថែម ឬសួរបញ្ជាក់។"},
  {t:"ជុំទី 3 · ផ្លាស់តុម្ដងទៀត",d:"ផ្លាស់តុម្ដងទៀត។ ចំណុចនេះនឹងមានគំនិតពីតុច្រើនបន្ទុំគ្នា ហើយសិស្សចាប់ផ្ដើមស្វែងរកលំនាំរួម និងភាពផ្ទុយគ្នា។"},
  {t:"ត្រឡប់តុដើម · ចែករំលែក",d:"សមាជិកត្រឡប់តុដើម អានកំណត់ត្រាដែលគេបន្ថែម រួចតំណាងតុរាយការណ៍សន្និដ្ឋានមួយ (1 នាទី)។ គ្រូសង្ខេបលើក្តារ ហើយភ្ជាប់ទៅមេរៀន។"}],
 math:[
  {g:"8",t:"ឆ្លងកាត់សមីការ និងវិសមីការ",d:"តុ 1 សមីការដឺក្រេទី 1 · តុ 2 ក្នុងជីវិតពិត · តុ 3 កំហុសញឹកញាប់ · តុ 4 វិធីផ្ទៀងផ្ទាត់ចម្លើយ។"},
  {g:"10",t:"អនុគមន៍ និងក្រាប",d:"សំណួរតាមតុ៖ «អនុគមន៍ដឺក្រេទី 2 មានអត្ថន័យអ្វីក្នុងជីវិតពិត?» តុនីមួយៗលើកឧទាហរណ៍ផ្សេងគ្នា។"},
  {g:"11",t:"ស្ថិតិ · ការវិភាគទិន្នន័យ",d:"តុនីមួយៗវិភាគសំណុំទិន្នន័យផ្សេងគ្នា (កម្ពស់ ពិន្ទុ តម្លៃទំនិញ) ហើយចែករំលែកការបកស្រាយ។"}],
 caution:["សំណួរត្រូវបើកចំហ មិនមានចម្លើយតែមួយ (ឧ. «ហេតុអ្វី…?» «តើអាចធ្វើដូចម្ដេច…?»)។","តុមានសិស្សលើសពី 5 នាក់ → ខ្លះមិនចូលរួម។","អ្នកផ្ទុកតុត្រូវដឹងថាត្រូវសង្ខេប មិនមែនអធិប្បាយរបស់ខ្លួនឯង។","សម្រាប់ថ្នាក់ធំ ប្រើតុតិចជាង និងជុំខ្លីជាង ព្រោះរៀបចំលំបាក។"]},

{id:"e5",n:"5E Model",kh:"គំរូ 5E (Engage · Explore · Explain · Elaborate · Evaluate)",cat:"explore",ico:"🔬",svg:"e5",
 sum:"វដ្តមេរៀន 5 ដំណាក់កាល ដែលសិស្សចាប់អារម្មណ៍ រុករក ពន្យល់ ពង្រីក និងវាយតម្លៃដោយខ្លួនឯង។",
 goal:"ឱ្យសិស្សសាងសង់ចំណេះដឹងពីបទពិសោធន៍ជាក់ស្ដែង មុនពេលគ្រូផ្ដល់និយមន័យ ឬរូបមន្ត។",
 dur:"45–90 នាទី (ចែកតាមដំណាក់កាល 5–10–10–10–10)",
 phases:[
  {t:"Engage · ទាក់ទាញ",d:"បង្ហាញបញ្ហា រូបភាព ឬសំណួរគួរឱ្យឆ្ងល់ ដើម្បីភ្ជាប់ទៅចំណេះដឹងចាស់ និងបង្កើតអារម្មណ៍ចង់ដឹង (5–7 នាទី)។"},
  {t:"Explore · រុករក",d:"សិស្សធ្វើសកម្មភាពជាក្រុម (វាស់ គូរ គណនា បង្កើតគំរូ) ដោយគ្មានការពន្យល់ពីគ្រូមុន។ គ្រូដើរសួរសំណួរណែនាំ។"},
  {t:"Explain · ពន្យល់",d:"សិស្សបង្ហាញអ្វីដែលរកឃើញ ហើយគ្រូណែនាំពាក្យបច្ចេកទេស និយមន័យ រូបមន្ត ពីលទ្ធផលរបស់សិស្ស។"},
  {t:"Elaborate · ពង្រីក",d:"ដាក់សិស្សអនុវត្តគំនិតទៅក្នុងបរិបទថ្មី ឬបញ្ហាពិបាកជាងមុន ដើម្បីបង្កើនជំនាញ និងការភ្ជាប់គ្នា។"},
  {t:"Evaluate · វាយតម្លៃ",d:"វាយតម្លៃទាំងបុគ្គល និងក្រុមក្នុងអំឡុងមេរៀន (សំណួរខ្លី Exit ticket ការសង្កេត) ហើយឆ្លុះបញ្ចាំងអំពីការរៀន។"}],
 math:[
  {g:"7",t:"ផ្ទៃក្រឡាចតុកោណ",d:"Engage៖ ក្រឡាផ្ទាំងបន្ទប់ · Explore៖ រាប់ក្រឡាតាមទំហំផ្សេងគ្នា · Explain៖ រូបមន្ត ក×ទ · Elaborate៖ ផ្ទៃរាងអក្សរ L · Evaluate៖ Exit ticket។"},
  {g:"9",t:"ទ្រឹស្ដីបទពីតាហ្គរ",d:"Explore៖ គូរត្រីកោណកែងលើក្រដាសក្រឡា វាស់ជ្រុង ហើយគណនា a²+b² និង c² រកលំនាំ។"},
  {g:"12",t:"ដែនកំណត់នៃអនុគមន៍",d:"Explore៖ តារាងតម្លៃ f(x) ពេល x ខិតជិត a រកអ្វីដែលតម្លៃខិតទៅ · Explain៖ និយមន័យលីមីត។"}],
 caution:["កុំរំលងដំណាក់កាល Explore ដោយពន្យល់ភ្លាម ព្រោះបាត់គោលដៅ។","ចំណាយពេលច្រើន → ជ្រើសតែមេរៀនគោលគំនិតថ្មី មិនមែនលំហាត់ហ្វឹកហាត់។","រៀបចំសម្ភារៈ និងសំណួរណែនាំមុន ដើម្បីកុំឱ្យ Explore វង្វេង។","Evaluate មិនមែនបញ្ចប់មេរៀនតែប៉ុណ្ណោះ វាកើតឡើងគ្រប់ដំណាក់កាល។"]},

{id:"flip",n:"Flipped Classroom",kh:"ថ្នាក់រៀនត្រឡប់",cat:"modern",ico:"🔄",svg:"flip",
 sum:"សិស្សរៀនខ្លឹមសារថ្មីនៅផ្ទះ (វីដេអូ/ឯកសារ) ហើយប្រើពេលក្នុងថ្នាក់សម្រាប់ដោះស្រាយលំហាត់ និងជួយគ្នា។",
 goal:"ប្រើពេលថ្នាក់ឱ្យមានតម្លៃជាងមុន៖ ហ្វឹកហាត់ជាមួយការណែនាំរបស់គ្រូ · សិស្សរៀនតាមល្បឿនខ្លួន · គ្រូជួយសិស្សដែលត្រូវការច្រើន។",
 dur:"មុនថ្នាក់ 10–15 នាទី · ក្នុងថ្នាក់ 45 នាទី",
 phases:[
  {t:"មុនថ្នាក់ · រៀនខ្លួនឯង",d:"ផ្ញើវីដេអូខ្លី (5–10 នាទី) ឬមេរៀនសង្ខេបក្នុង Rean Math Prime ជាមួយសំណួរ 2–3 ឱ្យសិស្សកត់សំណួរមិនយល់។"},
  {t:"ចូលថ្នាក់ · ពិនិត្យការយល់",d:"សំណួរខ្លី (Quiz 3 នាទី) ឬសួរផ្ទាល់ ដើម្បីដឹងថាសិស្សយល់កម្រិតណា។ ឆ្លើយសំណួរដែលសិស្សកត់មក។"},
  {t:"សកម្មភាពអនុវត្ត",d:"សិស្សដោះស្រាយលំហាត់ជាក្រុម ឬបុគ្គល ដោយគ្រូដើរណែនាំ។ ចែកលំហាត់តាមកម្រិត (មូលដ្ឋាន · ពង្រឹង · ប្រឈម)។"},
  {t:"ក្រោយថ្នាក់ · ឆ្លុះបញ្ចាំង",d:"សិស្សសរសេរអ្វីដែលបានរៀន និងសំណួរនៅសល់ ហើយធ្វើលំហាត់បន្ថែមតាមកម្រិតរបស់ខ្លួន។"}],
 math:[
  {g:"8",t:"ការដាក់កត្តាជាផលគុណ",d:"វីដេអូ 8 នាទីអំពីរូបមន្ត a²−b² · ក្នុងថ្នាក់ដោះស្រាយលំហាត់ 6 កម្រិត និងឆែកជាគូ។"},
  {g:"10",t:"វិសមីការដឺក្រេទី 2",d:"សិស្សមើលមេរៀនសង្ខេបក្នុង hub មុនថ្នាក់ ហើយក្នុងថ្នាក់ធ្វើក្រាប និងតារាងសញ្ញា។"},
  {g:"12",t:"អាំងតេក្រាល",d:"មុនថ្នាក់៖ វីដេអូ «ផ្ទៃក្រោមខ្សែកោង» · ក្នុងថ្នាក់៖ បញ្ហាផ្ទៃរវាងខ្សែកោងពីរ។"}],
 caution:["សិស្សមួយចំនួនគ្មានអ៊ីនធឺណិត ឬទូរស័ព្ទ → ផ្ដល់ឯកសារបោះពុម្ព ឬពេលមើលនៅសាលា។","វីដេអូវែងពេក (>10 នាទី) សិស្សមិនមើល → ខ្លី និងមានសំណួរគន្លឹះ។","បើសិស្សមិនរៀនមុន ពេលថ្នាក់ត្រូវមានផែនការបម្រុង (មើលវីដេអូ 5 នាទីដំបូង)។","តាមដានអ្នកដែលមិនបានរៀនមុន ដោយមិនផ្ដន្ទាទោស។"]},

{id:"induct",n:"Inductive Learning",kh:"ការរៀនតាមបែបអនុមានរួម",cat:"explore",ico:"🔍",svg:"induct",
 sum:"សិស្សសង្កេតឧទាហរណ៍ជាក់ស្ដែងច្រើន ស្វែងរកលំនាំ ហើយសន្និដ្ឋានច្បាប់ ឬរូបមន្តដោយខ្លួនឯង។",
 goal:"ឱ្យសិស្សយល់ «ហេតុអ្វី» រូបមន្តពិត មិនមែនទន្ទេញ · បណ្ដុះការគិតវិភាគ និងការសន្និដ្ឋានពីទិន្នន័យ។",
 dur:"20–40 នាទី (ល្អសម្រាប់ចូលមេរៀនថ្មីមួយចំណុច)",
 phases:[
  {t:"ឧទាហរណ៍ច្រើន",d:"ផ្ដល់ឧទាហរណ៍ជាក់លាក់ 3–5 ដែលគ្រប់ពាក្យ ឬលេខផ្សេងគ្នា ប៉ុន្តែមានរចនាសម្ព័ន្ធដូចគ្នា។ សិស្សគណនា ឬសង្កេតដោយខ្លួនឯង។"},
  {t:"សង្កេតលំនាំ",d:"សួរ «តើមានអ្វីដូចគ្នា?» «តើអ្វីផ្លាស់ប្ដូរ?» ឱ្យសិស្សពិភាក្សាគូ រួចចែករំលែកការសង្កេត។"},
  {t:"សន្និដ្ឋានច្បាប់",d:"សិស្សសរសេរច្បាប់ ឬរូបមន្តជាពាក្យរបស់ខ្លួនមុន រួចគ្រូជួយបំលែងទៅជាសញ្ញាគណិតវិទ្យាត្រឹមត្រូវ។"},
  {t:"ពិនិត្យ · អនុវត្ត",d:"សាកល្បងច្បាប់ជាមួយឧទាហរណ៍ថ្មី និងករណីពិសេស ហើយដោះស្រាយលំហាត់ដើម្បីបញ្ជាក់។"}],
 math:[
  {g:"7",t:"ច្បាប់សញ្ញានៃផលគុណ",d:"គណនា (+2)×(+3), (−2)×(+3), (−2)×(−3)… រកច្បាប់សញ្ញាដោយខ្លួនឯង។"},
  {g:"8",t:"ស្វ័យគុណ",d:"គណនា 2³×2⁴, 3²×3⁵… ហើយសន្និដ្ឋានថា aᵐ × aⁿ = aᵐ⁺ⁿ។"},
  {g:"9",t:"ផលបូកមុំក្នុងពហុកោណ",d:"វាស់មុំត្រីកោណ ចតុកោណ ប្រាំកោណ… រកលំនាំ (n−2)×180°។"}],
 caution:["ឧទាហរណ៍តិចពេល អាចនាំឱ្យសន្និដ្ឋានខុស → រួមបញ្ចូលករណីផ្ទុយ ឬពិសេស។","អនុមាន ≠ ភស្តុតាង៖ ត្រូវប្រាប់សិស្សថាច្បាប់ត្រូវបញ្ជាក់ដោយភស្តុតាង (ជាពិសេសថ្នាក់ទី 10–12)។","ជ្រើសឧទាហរណ៍ដែលគណនាបានលឿន ដើម្បីកុំឱ្យសិស្សអស់កម្លាំងមុនឃើញលំនាំ។","គ្រូកុំប្រាប់ច្បាប់មុន ព្រោះបាត់ប្រយោជន៍វិធីសាស្ត្រនេះ។"]},

{id:"inquiry",n:"Inquiry-Based Learning",kh:"ការរៀនតាមបែបស៊ើបអង្កេត",cat:"explore",ico:"❓",svg:"inquiry",
 sum:"សិស្សចាប់ផ្ដើមពីសំណួរ ឬបញ្ហាបើកចំហ ស្វែងរកទិន្នន័យ សាកល្បងសម្មតិកម្ម និងសន្និដ្ឋានជាមួយភស្តុតាង។",
 goal:"បណ្ដុះការសួរសំណួរ ការរៀបចំផែនការស៊ើបអង្កេត និងការគិតរិះគន់ · ឱ្យសិស្សទទួលខុសត្រូវលើដំណើរការរៀន។",
 dur:"60–90 នាទី ឬគម្រោងច្រើនថ្ងៃ",
 phases:[
  {t:"សំណួរ",d:"បង្ហាញបញ្ហាបើកចំហ ឬឱ្យសិស្សសួរសំណួររបស់ខ្លួន។ ជ្រើសសំណួរមួយដែលអាចស៊ើបអង្កេតបានក្នុងពេលកំណត់។"},
  {t:"សម្មតិកម្ម",d:"សិស្សព្យាករណ៍ចម្លើយ និងផែនការ៖ ត្រូវការទិន្នន័យអ្វី? ប្រើវិធីអ្វី? កត់ត្រាជាមុន។"},
  {t:"ស៊ើបអង្កេត",d:"ប្រមូល និងវិភាគទិន្នន័យ (វាស់ ក្រាប តារាង ពិសោធន៍ Excel/GeoGebra)។ គ្រូតាមដាន និងសួរសំណួរចង្អុលមិនផ្ដល់ចម្លើយ។"},
  {t:"សន្និដ្ឋាន",d:"ប្រៀបធៀបលទ្ធផលជាមួយសម្មតិកម្ម រៀបចំហេតុផលដោយភស្តុតាង ហើយរៀបចំរបៀបបង្ហាញ។"},
  {t:"ចែករំលែក · ឆ្លុះបញ្ចាំង",d:"ក្រុមបង្ហាញលទ្ធផល ហើយថ្នាក់រិះគន់ដោយគោរព។ ឆ្លុះបញ្ចាំងអំពីសំណួរថ្មីដែលកើតឡើង។"}],
 math:[
  {g:"7",t:"ស្ថិតិសាមញ្ញ",d:"«តើសិស្សថ្នាក់យើងដើរមកសាលាប្រើពេលប៉ុន្មាន?» ប្រមូលទិន្នន័យ គណនាមធ្យម និងបង្ហាញក្រាប។"},
  {g:"9",t:"ប្រូបាប៊ីលីតេ",d:"ធ្វើពិសោធន៍បោះកាក់/គ្រាប់ឡុកឡាក់ 100 ដង ហើយប្រៀបធៀបប្រេកង់ជាមួយប្រូបាប៊ីលីតេទ្រឹស្ដី។"},
  {g:"11",t:"ស្វែងរកទំនាក់ទំនង",d:"ប្រមូលទិន្នន័យកម្ពស់ និងប្រវែងជំហាន រកខ្សែបន្ទាត់ត្រូវគ្នា ហើយសាកល្បងព្យាករណ៍។"}],
 caution:["សំណួរធំពេក ឬតូចពេក → បែងចែកជាសំណួររង និងកំណត់ពេលច្បាស់។","សិស្សអាចវង្វេង៖ ត្រូវមានចំណុចត្រួតពិនិត្យ (checkpoint) ក្នុងដំណើរការ។","ចំណាយពេលច្រើន → ប្រើជាមួយមេរៀនសំខាន់ មិនមែនគ្រប់មេរៀន។","វាយតម្លៃដំណើរការ មិនត្រឹមតែចម្លើយចុងក្រោយ (rubric ងាយ)។"]}
];

/* ---------- ជំនួយ SVG ---------- */
var COL=["#2563eb","#16a34a","#d97706","#dc2626"];
function T(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"middle")+'" font-size="'+(o.f||12)+'"'+(o.b?' font-weight="700"':'')+' fill="'+(o.c||"#1e293b")+'">'+esc(s)+'</text>'}
function DOT(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#fff" stroke-width="1.5"/>'}
function AR(x1,y1,x2,y2,c){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||"#64748b")+'" stroke-width="2" marker-end="url(#tmA)"/>'}
function G(i,inner){return '<g class="ph" data-ph="'+i+'">'+inner+'</g>'}
function NUM(x,y,i){return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="#1e3a8a"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">'+(i+1)+'</text>'}
/* ស៊ុមផ្ទាំង 4 ក្នុង viewBox 640×250 */
function PX(i){return 12+i*158}
function PANEL(i,title,sub,inner,arrow){
  var x=PX(i);
  return G(i,'<rect class="pf" x="'+x+'" y="14" width="140" height="170" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>'+inner+NUM(x+14,204,i)+T(x+26,208,title,{a:"start",b:1,f:12})+T(x+70,230,sub,{f:10,c:"#475569"})+(arrow?AR(x+142,100,x+156,100):""));
}
function WRAP(inner,label){
  return '<svg class="tm-svg" viewBox="0 0 640 250" role="img" aria-label="'+esc(label)+'" font-family="\'Khmer OS Battambang\',\'Battambang\',serif" xmlns="http://www.w3.org/2000/svg"><defs><marker id="tmA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#64748b"/></marker></defs><rect width="640" height="250" rx="12" fill="#f8fafc"/>'+inner+'</svg>';
}
function sq(cx,cy,gap,r,cols){var o="",p=[[-1,-1],[1,-1],[-1,1],[1,1]];for(var k=0;k<4;k++)o+=DOT(cx+p[k][0]*gap,cy+p[k][1]*gap,r,cols[k]);return o}

var SV={
jigsaw:function(){
  var o="",i,k,x;
  o+=PANEL(0,"ក្រុមដើម","4 នាក់ · ម្នាក់ម្ដងប្រធានបទ",sq(PX(0)+70,99,24,13,COL)+T(PX(0)+70,102,"ក្រុម",{f:10,c:"#334155"}),1);
  var cl="";for(k=0;k<4;k++){var cx=PX(1)+38+(k%2)*64,cy=58+Math.floor(k/2)*66;cl+='<circle cx="'+cx+'" cy="'+cy+'" r="27" fill="none" stroke="'+COL[k]+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+sq(cx,cy,8,6,[COL[k],COL[k],COL[k],COL[k]])}
  o+=PANEL(1,"ក្រុមជំនាញ","ពណ៌ដូចគ្នា ជួបគ្នារៀន",cl,1);
  var h=sq(PX(2)+70,99,24,13,COL);for(k=0;k<4;k++){var a=[[-1,-1],[1,-1],[-1,1],[1,1]][k];h+=AR(PX(2)+70+a[0]*34,99+a[1]*34,PX(2)+70+a[0]*10,99+a[1]*10,COL[k])}
  o+=PANEL(2,"ត្រឡប់ក្រុមដើម","ម្នាក់ម្ដងបង្រៀនមិត្ត",h,1);
  var px=PX(3)+45,q='<rect x="'+px+'" y="40" width="50" height="110" rx="4" fill="#fff" stroke="#64748b" stroke-width="1.5"/>';
  for(k=0;k<3;k++)q+='<line x1="'+(px+8)+'" y1="'+(62+k*28)+'" x2="'+(px+34)+'" y2="'+(62+k*28)+'" stroke="#94a3b8" stroke-width="2"/><polyline points="'+(px+38)+','+(62+k*28)+' '+(px+42)+','+(66+k*28)+' '+(px+47)+','+(56+k*28)+'" fill="none" stroke="#16a34a" stroke-width="2.5"/>';
  o+=PANEL(3,"វាយតម្លៃ","តេស្តខ្លីបុគ្គល",q,0);
  return o;
},
cafe:function(){
  var o="",r,t,k,pos=[[70,60],[34,130],[106,130]];
  var pat=[[[0,0],[1,1],[2,2]],[[1,2],[2,0],[0,1]],[[2,0],[0,1],[1,2]],[[0,0],[1,1],[2,2]]];
  var ttl=["ជុំទី 1 · ពិភាក្សា","ជុំទី 2 · ផ្លាស់តុ","ជុំទី 3 · ផ្លាស់តុ","ត្រឡប់តុដើម"],sub=["តុនីមួយៗមានសំណួរ","អ្នកផ្ទុកតុនៅដដែល","ភ្ជាប់គំនិតពីតុច្រើន","សង្ខេប · ចែករំលែក"];
  for(r=0;r<4;r++){
    var s="";
    for(t=0;t<3;t++){
      var cx=PX(r)+pos[t][0],cy=pos[t][1]+10;
      s+='<circle cx="'+cx+'" cy="'+cy+'" r="21" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="'+(cx-5)+'" y="'+(cy-5)+'" width="10" height="10" fill="#1e293b"/>';
      for(k=0;k<2;k++)s+=DOT(cx+(k?15:-15),cy-26+(k?0:0)+(k?4:4),6,COL[pat[r][t][k]]);
    }
    if(r===3)s+=T(PX(r)+70,172,"តំណាងរាយការណ៍",{f:10,c:"#475569"});
    else s+=T(PX(r)+70,172,"ការ៉េ = អ្នកផ្ទុកតុ",{f:10,c:"#475569"});
    o+=PANEL(r,ttl[r],sub[r],s,r<3);
  }
  return o;
},
e5:function(){
  var o="",names=[["Engage","ទាក់ទាញ"],["Explore","រុករក"],["Explain","ពន្យល់"],["Elaborate","ពង្រីក"],["Evaluate","វាយតម្លៃ"]];
  var cx=320,cy=128,R=76,p=[],i;
  for(i=0;i<5;i++){var a=(-90+72*i)*Math.PI/180;p.push([cx+R*1.9*Math.cos(a),cy+R*Math.sin(a)])}
  o+='<g>'+T(cx,cy-2,"សិស្ស",{b:1,f:15,c:"#1e3a8a"})+T(cx,cy+16,"ជាចំណុចកណ្ដាល",{f:11,c:"#475569"})+'</g>';
  for(i=0;i<5;i++){
    var A=p[i],B=p[(i+1)%5],dx=B[0]-A[0],dy=B[1]-A[1],d=Math.sqrt(dx*dx+dy*dy),u=[dx/d,dy/d],r=27;
    o+=G(i,AR(A[0]+u[0]*r,A[1]+u[1]*r,B[0]-u[0]*(r+4),B[1]-u[1]*(r+4))+'<circle class="pf" cx="'+A[0]+'" cy="'+A[1]+'" r="24" fill="'+["#2563eb","#16a34a","#d97706","#9333ea","#dc2626"][i]+'" stroke="#fff" stroke-width="2"/><text x="'+A[0]+'" y="'+(A[1]+7)+'" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">E</text>'+(i===1?T(A[0]+32,A[1]+4,names[i][0]+" · "+names[i][1],{f:11,b:1,a:"start"}):i===4?T(A[0]-32,A[1]+4,names[i][0]+" · "+names[i][1],{f:11,b:1,a:"end"}):T(A[0],A[1]+(i===0?-31:41),names[i][0]+" · "+names[i][1],{f:11,b:1})));
  }
  return o;
},
flip:function(){
  var o="",t=["មើលវីដេអូ / ឯកសារ","សំណួរពិនិត្យការយល់","ដោះស្រាយលំហាត់","ឆ្លុះបញ្ចាំង"],sb=["ខ្លី 5–10 នាទី","ឆ្លើយសំណួរសិស្ស","ក្រុម · គ្រូណែនាំ","លំហាត់បន្ថែម"],i;
  o+='<rect x="12" y="12" width="156" height="22" rx="11" fill="#fef3c7"/>'+T(90,28,"ក្រៅថ្នាក់ (ផ្ទះ)",{f:11,b:1,c:"#92400e"});
  o+='<rect x="170" y="12" width="300" height="22" rx="11" fill="#dbeafe"/>'+T(320,28,"ក្នុងថ្នាក់",{f:11,b:1,c:"#1e3a8a"});
  o+='<rect x="472" y="12" width="156" height="22" rx="11" fill="#fef3c7"/>'+T(550,28,"ក្រៅថ្នាក់",{f:11,b:1,c:"#92400e"});
  for(i=0;i<4;i++){
    var x=12+i*158,home=(i===0||i===3);
    o+=G(i,'<rect class="pf" x="'+x+'" y="52" width="140" height="120" rx="10" fill="#fff" stroke="'+(home?"#f59e0b":"#3b82f6")+'" stroke-width="2"/>'+
      (i===0?'<rect x="'+(x+48)+'" y="68" width="44" height="30" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/><polygon points="'+(x+64)+',76 '+(x+64)+',90 '+(x+78)+',83" fill="#d97706"/>':'')+
      (i===1?'<text x="'+(x+70)+'" y="92" text-anchor="middle" font-size="30" font-weight="700" fill="#3b82f6">?</text>':'')+
      (i===2?DOT(x+48,82,9,COL[0])+DOT(x+70,82,9,COL[1])+DOT(x+92,82,9,COL[2])+'<line x1="'+(x+48)+'" y1="96" x2="'+(x+92)+'" y2="96" stroke="#94a3b8" stroke-width="2"/>':'')+
      (i===3?'<path d="M'+(x+50)+' 92 L'+(x+62)+' 78 L'+(x+72)+' 88 L'+(x+92)+' 68" fill="none" stroke="#16a34a" stroke-width="3"/>':'')+
      T(x+70,126,t[i],{f:11,b:1})+T(x+70,146,sb[i],{f:10,c:"#475569"})+NUM(x+70,164,i).replace(/cy="164"/,'cy="164"'));
    if(i<3)o+=G(i,AR(x+142,112,x+156,112));
  }
  o+=T(320,210,"សិស្សរៀនខ្លឹមសារថ្មីមុន ក្នុងថ្នាក់ប្រើពេលសម្រាប់អនុវត្ត និងជួយគ្នា",{f:12,c:"#334155"});
  return o;
},
induct:function(){
  var o="",ex=["1 + 3 = 4","1 + 3 + 5 = 9","1 + 3 + 5 + 7 = 16"],rs=["4 = 2²","9 = 3²","16 = 4²"],k,x;
  var a="",b="",c="",d="";
  for(k=0;k<3;k++){
    x=PX(0)+14;a+='<rect x="'+x+'" y="'+(34+k*40)+'" width="112" height="30" rx="6" fill="#eff6ff" stroke="#93c5fd"/>'+T(x+56,54+k*40,ex[k],{f:11});
    x=PX(1)+14;b+='<rect x="'+x+'" y="'+(34+k*40)+'" width="112" height="30" rx="6" fill="#fef9c3" stroke="#facc15"/>'+T(x+56,54+k*40,rs[k],{f:12,b:1,c:"#92400e"});
  }
  b+='<circle cx="'+(PX(1)+112)+'" cy="150" r="14" fill="none" stroke="#d97706" stroke-width="2.5"/><line x1="'+(PX(1)+122)+'" y1="160" x2="'+(PX(1)+132)+'" y2="170" stroke="#d97706" stroke-width="3"/>';
  c='<rect x="'+(PX(2)+10)+'" y="64" width="120" height="70" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>'+T(PX(2)+70,92,"1+3+…+(2n−1)",{f:11,b:1})+T(PX(2)+70,116,"= n²",{f:18,b:1,c:"#166534"});
  d=T(PX(3)+70,80,"n = 5",{f:13,b:1})+T(PX(3)+70,104,"1+3+5+7+9 = 25",{f:11})+'<polyline points="'+(PX(3)+52)+',140 '+(PX(3)+66)+',156 '+(PX(3)+92)+',122" fill="none" stroke="#16a34a" stroke-width="5"/>';
  o+=PANEL(0,"ឧទាហរណ៍ច្រើន","ជាក់លាក់ ច្រើនករណី",a,1);
  o+=PANEL(1,"សង្កេតលំនាំ","អ្វីដូចគ្នា? អ្វីប្ដូរ?",b,1);
  o+=PANEL(2,"សន្និដ្ឋានច្បាប់","សរសេរជាសញ្ញាគណិត",c,1);
  o+=PANEL(3,"ពិនិត្យ · អនុវត្ត","សាកករណីថ្មី",d,0);
  return o;
},
inquiry:function(){
  var o="",t=["សំណួរ","សម្មតិកម្ម","ស៊ើបអង្កេត","សន្និដ្ឋាន","ចែករំលែក"],sb=["បញ្ហាបើកចំហ","ព្យាករណ៍ · ផែនការ","ទិន្នន័យ · ពិសោធន៍","ហេតុផល · ភស្តុតាង","បង្ហាញ · ឆ្លុះបញ្ចាំង"],i,sym;
  for(i=0;i<5;i++){
    var x=12+i*125,cx=x+51;
    sym=[T(cx,92,"?",{f:32,b:1,c:"#2563eb"}),T(cx,92,"A → B",{f:15,b:1,c:"#d97706"}),'<path d="M'+(cx-24)+' 98 L'+(cx-10)+' 78 L'+(cx+4)+' 88 L'+(cx+24)+' 66" fill="none" stroke="#16a34a" stroke-width="3"/>',T(cx,96,"∴",{f:40,b:1,c:"#9333ea"}),'<rect x="'+(cx-22)+'" y="68" width="44" height="28" rx="4" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/><polygon points="'+(cx-6)+',96 '+(cx+6)+',96 '+(cx-12)+',108" fill="#3b82f6"/>'][i];
    o+=G(i,'<rect class="pf" x="'+x+'" y="44" width="102" height="120" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>'+sym+T(cx,128,t[i],{f:12,b:1})+T(cx,146,sb[i],{f:9.5,c:"#475569"})+NUM(cx,34,i)+(i<4?AR(x+104,100,x+121,100):""));
  }
  o+=G(4,'<path d="M'+(12+4*125+51)+' 168 C'+(12+4*125+51)+' 236 63 236 63 168" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#tmA)"/>'+T(320,198,"សំណួរថ្មីកើតឡើង → ចាប់ផ្ដើមវដ្តម្ដងទៀត",{f:11,c:"#334155"}));
  return o;
}
};
function svgOf(m){return WRAP(SV[m.svg](),"ផែនទីដំណើរការ "+m.n)}

/* ---------- មើលចលនាជំហាន ---------- */
var TIMER=null,CUR=null,PL=false;
function stopAnim(){if(TIMER){clearInterval(TIMER);TIMER=null}PL=false;var b=document.getElementById("tmPlay");if(b)b.textContent="▶ មើលចលនាជំហាន"}
function hl(i){
  var root=document.getElementById("tmModal");if(!root)return;
  var sv=root.querySelector(".tm-svg");
  if(sv){sv.classList.toggle("hl",i>=0);[].forEach.call(sv.querySelectorAll(".ph"),function(g){g.classList.toggle("on",+g.getAttribute("data-ph")===i)})}
  [].forEach.call(root.querySelectorAll(".tm-steps li"),function(li,k){li.classList.toggle("on",k===i)});
  var li=root.querySelector(".tm-steps li.on");if(li&&li.scrollIntoView&&i>=0&&PL)li.scrollIntoView({block:"nearest",behavior:"smooth"});
}
function play(){
  var m=CUR;if(!m)return;
  if(PL){stopAnim();hl(-1);return}
  var i=0,n=m.phases.length;PL=true;
  var b=document.getElementById("tmPlay");if(b)b.textContent="⏸ ឈប់";
  hl(0);
  TIMER=setInterval(function(){i++;if(i>=n){stopAnim();hl(-1);return}hl(i)},1800);
}

/* ---------- Modal ---------- */
function stepsHtml(m){return '<ol class="tm-steps">'+m.phases.map(function(p,i){return '<li data-i="'+i+'" tabindex="0"><b>'+esc(p.t)+'</b><span>'+esc(p.d)+'</span></li>'}).join("")+'</ol>'}
function mathHtml(m){return m.math.map(function(x){return '<div class="tm-ex"><span class="tm-g">ថ្នាក់ទី '+esc(x.g)+'</span><div><b>'+esc(x.t)+'</b><p>'+esc(x.d)+'</p></div></div>'}).join("")}
function cautionHtml(m){return '<ul class="tm-ct">'+m.caution.map(function(c){return '<li>'+esc(c)+'</li>'}).join("")+'</ul>'}
function openM(id){
  var m=LIST.filter(function(x){return x.id===id})[0];if(!m)return;
  CUR=m;stopAnim();
  var el=document.getElementById("tmModal");
  if(!el){el=document.createElement("div");el.id="tmModal";el.className="tm-modal";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.hidden=true;document.body.appendChild(el);
    el.addEventListener("click",function(e){
      if(e.target===el||e.target.closest(".tm-x"))return closeM();
      if(e.target.closest("#tmPlay"))return play();
      if(e.target.closest("#tmPrint"))return printM();
      var li=e.target.closest(".tm-steps li");if(li){stopAnim();hl(+li.dataset.i)}
    });
    el.addEventListener("keydown",function(e){var li=e.target.closest&&e.target.closest(".tm-steps li");if(li&&(e.key==="Enter"||e.key===" ")){e.preventDefault();stopAnim();hl(+li.dataset.i)}});
  }
  el.setAttribute("aria-label",m.n);
  el.innerHTML='<div class="tm-box"><div class="tm-mh"><div><h3>'+esc(m.n)+'</h3><span>'+esc(m.kh)+'</span></div><button type="button" class="tm-x" aria-label="បិទ">✕</button></div>'+
    '<div class="tm-mb"><section class="tm-sec"><h4>ផែនទីដំណើរការ (Visual Flow Map)</h4><div class="tm-svgw">'+svgOf(m)+'</div>'+
    '<div class="tm-ctl"><button type="button" id="tmPlay" class="primary">▶ មើលចលនាជំហាន</button><button type="button" id="tmPrint">🖨️ បោះពុម្ព / រក្សាទុក PDF</button><small>ចុចលើជំហាននីមួយៗ ដើម្បី Highlight លើផែនទី</small></div></section>'+
    '<div class="tm-cols"><section class="tm-sec"><h4>គោលបំណង</h4><p>'+esc(m.goal)+'</p><h4>រយៈពេលសមស្រប</h4><p>'+esc(m.dur)+'</p><h4>ចំណុចគួរប្រុងប្រយ័ត្ន</h4>'+cautionHtml(m)+'</section>'+
    '<section class="tm-sec"><h4>ជំហានអនុវត្តជាក់ស្ដែង</h4>'+stepsHtml(m)+'</section></div>'+
    '<section class="tm-sec"><h4>ឧទាហរណ៍ក្នុងមេរៀនគណិតវិទ្យា (ថ្នាក់ទី 7–12)</h4><div class="tm-exs">'+mathHtml(m)+'</div></section></div></div>';
  el.hidden=false;document.body.classList.add("tm-lock");
  el._from=document.activeElement;
  var x=el.querySelector(".tm-x");if(x)x.focus();
}
function closeM(){
  stopAnim();var el=document.getElementById("tmModal");if(!el)return;
  el.hidden=true;document.body.classList.remove("tm-lock");CUR=null;
  if(el._from&&el._from.focus)try{el._from.focus()}catch(e){}
}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var el=document.getElementById("tmModal");if(el&&!el.hidden)closeM()}});

/* ---------- បោះពុម្ព / PDF (ឆ្លងកាត់ outChoose ដូចឯកសារផ្សេង) ---------- */
function printHtml(m){
  return '<div class="pg tm-pr"><h1>'+esc(m.n)+'</h1><p class="tm-pk">'+esc(m.kh)+'</p>'+
    '<div class="tm-pb"><b>គោលបំណង៖</b> '+esc(m.goal)+'</div><div class="tm-pb"><b>រយៈពេលសមស្រប៖</b> '+esc(m.dur)+'</div>'+
    '<h2>ផែនទីដំណើរការ</h2><div class="tm-pv">'+svgOf(m)+'</div>'+
    '<h2>ជំហានអនុវត្តជាក់ស្ដែង</h2><ol>'+m.phases.map(function(p){return '<li><b>'+esc(p.t)+'</b> — '+esc(p.d)+'</li>'}).join("")+'</ol>'+
    '<h2>ឧទាហរណ៍ក្នុងមេរៀនគណិតវិទ្យា</h2><ul>'+m.math.map(function(x){return '<li><b>ថ្នាក់ទី '+esc(x.g)+' · '+esc(x.t)+'</b> — '+esc(x.d)+'</li>'}).join("")+'</ul>'+
    '<h2>ចំណុចគួរប្រុងប្រយ័ត្ន</h2><ul>'+m.caution.map(function(c){return '<li>'+esc(c)+'</li>'}).join("")+'</ul>'+
    '<p class="tm-ft">ឃ្លាំងវិធីសាស្ត្របង្រៀន · Rean Math Prime</p></div>';
}
function printM(){if(CUR&&window.doPrint)doPrint(printHtml(CUR))}

/* ---------- បញ្ជី កាត ស្វែងរក តម្រង ---------- */
var Q="",CF="all";
function cardHtml(m){
  return '<button type="button" class="tm-card" data-id="'+esc(m.id)+'" data-cat="'+m.cat+'" aria-label="'+esc(m.n+" · "+m.kh)+'"><span class="tm-ci" aria-hidden="true">'+m.ico+'</span><span class="tm-cb"><b>'+esc(m.n)+'</b><em>'+esc(m.kh)+'</em><span class="tm-cs">'+esc(m.sum)+'</span>'+
    '<span class="tm-chips"><i class="c-'+m.cat+'">'+esc(CATN[m.cat])+'</i><i>'+m.phases.length+' ជំហាន</i></span></span></button>';
}
function norm(s){return String(s).toLowerCase()}
function paint(){
  var g=document.getElementById("tmGrid");if(!g)return;
  var q=norm(Q).trim();
  var arr=LIST.filter(function(m){
    if(CF!=="all"&&m.cat!==CF)return false;
    if(!q)return true;
    return norm([m.n,m.kh,m.sum,m.goal,m.id,CATN[m.cat]].join(" ")+" "+m.math.map(function(x){return x.t}).join(" ")).indexOf(q)>=0;
  });
  var h=arr.length?arr.map(cardHtml).join(""):'<p class="tm-empty">រកមិនឃើញវិធីសាស្ត្រដែលត្រូវនឹងពាក្យស្វែងរកទេ។</p>';
  if(g._h!==h){g._h=h;g.innerHTML=h}
  var c=document.getElementById("tmCnt");if(c)c.textContent=arr.length+" / "+LIST.length;
  [].forEach.call(document.querySelectorAll("#tmChips button"),function(b){b.setAttribute("aria-pressed",String(b.dataset.c===CF))});
}
/* idempotent៖ refreshView() ហៅច្រើនដង → មិនបង្កើតឡើងវិញ */
window.renderTm=function(){
  var s=document.getElementById("p22");if(!s||s.dataset.tm)return;
  s.dataset.tm="1";
  s.innerHTML='<div class="tm-hero"><h2>🧰 ឃ្លាំងវិធីសាស្ត្របង្រៀន</h2><p>Teaching Methods Playbook · ជ្រើសវិធីសាស្ត្រ ដើម្បីមើលផែនទីដំណើរការ ជំហាន និងឧទាហរណ៍គណិតវិទ្យា</p></div>'+
    '<div class="tm-bar"><input type="search" id="tmQ" placeholder="ស្វែងរកវិធីសាស្ត្រ (Jigsaw, 5E, ក្រុម, ស៊ើបអង្កេត…)" aria-label="ស្វែងរកវិធីសាស្ត្របង្រៀន" autocomplete="off"><span id="tmCnt" class="tm-cnt"></span></div>'+
    '<div class="tm-chips-bar" id="tmChips" role="group" aria-label="តម្រងតាមប្រភេទ">'+CATS.map(function(c){return '<button type="button" data-c="'+c[0]+'" aria-pressed="'+(c[0]==="all")+'">'+esc(c[1])+'</button>'}).join("")+'</div>'+
    '<div class="tm-grid" id="tmGrid"></div>';
  document.getElementById("tmQ").addEventListener("input",function(e){Q=e.target.value;paint()});
  document.getElementById("tmChips").addEventListener("click",function(e){var b=e.target.closest("button[data-c]");if(b){CF=b.dataset.c;paint()}});
  document.getElementById("tmGrid").addEventListener("click",function(e){var c=e.target.closest(".tm-card");if(c)openM(c.dataset.id)});
  paint();
};
window.TMLIB={list:LIST,svg:SV,printHtml:printHtml};   /* ❗ កុំប្រើឈ្មោះ TM៖ ជាបញ្ជីម៉ោងបង្រៀនក្នុង script.js */
})();
