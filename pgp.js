/* ========================================================================
   🧭 ផែនការ និងកំណត់ត្រាគន្លងអាជីពគ្រូបង្រៀន (p23) — សម្រាប់តែ Admin
   - ផ្ទុកតែពេល Admin ចូល (script.js → admMount) · គ្រូ និងប្រធានថ្នាក់មិនទាញឯកសារនេះ
   - ទិន្នន័យ៖ Firestore pgp/{ID Admin}_{ឆ្នាំចាប់ផ្ដើម} = {o,y,r,j,u} · អាន/សរសេរបានតែ Admin ម្ចាស់ (firestore.rules)
   - ❗ repo សាធារណៈ៖ ក្នុងឯកសារនេះមានតែពាក្យក្នុងទម្រង់ទទេ ហាមសរសេរទិន្នន័យផ្ទាល់ខ្លួនក្នុងកូដ
   - Restore ចាស់មិនបញ្ចូល cloud.* ទេ → មាន Export/Import ផ្ទាល់ខ្លួន
   ======================================================================== */
(function(root){
"use strict";
/*@CORE*/
var REFL=[
  ["reflect","1a","១.ក. ចូរសរសេរពីអ្វី(ពេលវេលា)ដែលអ្នកពេញចិត្តបំផុតណាមួយពីកម្មវិធីកាលពីខែកន្លងទៅ ឬពីឆ្នាំមុន?"],
  ["reflect","1b","១.ខ. តើកត្តាអ្វីខ្លះ ដែលធ្វើឲ្យអ្នកពេញចិត្តចំពោះពេលវេលាមួយនោះបំផុត?"],
  ["reflect","2a","២.ក. ចូរសរសេរពីអ្វី(ពេលវេលា)ដែលអ្នកមិនពេញចិត្តបំផុតណាមួយកាលពីខែកន្លងទៅ ឬពីឆ្នាំមុន?"],
  ["reflect","2b","២.ខ. តើអ្វីខ្លះដែលធ្វើឱ្យអ្នកមិនពេញចិត្តសោះ?"],
  ["interest","3a","៣.ក. តើអ្វីដែលធ្វើឲ្យអ្នកចាប់អារម្មណ៍ជាងគេ ចំពោះការងាររបស់អ្នកជាគ្រូបង្រៀន?"],
  ["interest","3b","៣.ខ. តើបំណិនអ្វីខ្លះដែលអ្នកមានរួចជាស្រេច ដែលចាំបាច់ ដើម្បីសម្រេចចំណាប់អារម្មណ៍នេះ?"],
  ["interest","3c","៣.គ. ក្នុងការងាររបស់អ្នក តើអ្វីដែលសំខាន់សម្រាប់អ្នកជាងគេបំផុត?"],
  ["interest","3d","៣.ឃ. តើក្នុងការងាររបស់អ្នកមានឧបសគ្គអ្វីខ្លះ? ដែលរារាំងអ្នកមិនឲ្យអ្នកធ្វើជាគ្រូ ឬអ្នកដឹកនាំល្អបាន។"]
];
var STR_Q="៤. សូមជ្រើសរើសភាពខ្លាំងរបស់អ្នកពីតារាងខាងក្រោម។ (គូសគ្រីស ឬគូសរង្វង់លើពាក្យ)";
/* អត្ថបទណែនាំនៃទម្រង់ផ្លូវការ (ពាក្យក្នុងទម្រង់ទទេ) · NOTE = កំណត់ចំណាំទ្រេតក្រោមសំណួរ · LEAD = ឃ្លាផ្ដើមចម្លើយ */
var INTRO="ផែនការនេះសម្រាប់លោកគ្រូ ឬអ្នកគ្រូ។ ដើម្បីឲ្យលោកគ្រូ អ្នកគ្រូដឹងថា ចំពោះការងាររបស់អ្នក ដែលជាគ្រូបង្រៀន អ្នកពូកែចំណុចណាខ្លះ ចំណុចណាខ្លះដែលអ្នកចង់កែលម្អ ហើយសំខាន់ជាងនេះទៀតគឺ តើត្រូវកែលម្អដោយរបៀបណា។ ដើម្បីពិនិត្យឃើញវិធីដែលអ្នកអាចកែលម្អ និងកែលម្អបានកម្រិតណាក្នុងកំឡុងពេលណាមួយ យើងសូមឲ្យអ្នកកំណត់គោលដៅមួយចំនួនដែលអ្នកចង់សម្រេចឲ្យបាន។ បន្ទាប់មកយើងនឹងឲ្យអ្នកឆ្លុះបញ្ចាំងអំពីគោលដៅទាំងនេះជាទៀងទាត់នៅក្នុងកំណត់ត្រាប្រចាំថ្ងៃអំពីគន្លងអាជីពរបស់អ្នក។ ដើម្បីសម្រេចបាននូវគោលដៅដែលអ្នកបានកំណត់ អ្នកអាចជ្រើសរើសពីក្នុងបញ្ជីគន្លងអាជីពក៏បាន។ នៅក្នុងកំណត់ត្រាប្រចាំថ្ងៃគន្លងអាជីពរបស់អ្នក អ្នកអាចសរសេរអំពីអ្វីៗដែលអ្នកបានរៀន និងវិធីដែលអ្នកអាចប្រើចំណេះដឹងនេះដើម្បីសម្រេចគោលដៅទាំងនោះ។ អ្នកត្រូវបន្តធ្វើតាមគោលដៅរបស់អ្នក ដូចនេះប្រការសំខាន់គឺត្រូវជ្រើសរើសវាឲ្យបានត្រឹមត្រូវ។ បញ្ជីផ្ដល់ប្រាក់ឧបត្ថម្ភតាមភារកិច្ច និងបញ្ជីគន្លងអាជីពផ្ដល់ជម្រើសជាច្រើន។ យើងនឹងចាប់ផ្ដើមដោយប្រើសកម្មភាពដែលជួយអ្នកឲ្យជ្រើសរើសប្រកបដោយភាពវៃឆ្លាតពីជម្រើសទាំងអស់នោះ។";
var NOTE={"1a":"(សម្រាប់គ្រូថ្មី សូមសរសេរពីចំណាប់អារម្មណ៍ដែលចាប់ពេញចិត្តបំផុតនៅក្នុងកម្មវិធី)","2a":"(សម្រាប់គ្រូថ្មី សូមសរសេរពីការងារកន្លងមកនៅសាលាធម្មតា ឬបើទើបតែចេញបង្រៀនមិនទាន់មានបទពិសោធន៍ អាចរំលងសំណួរនេះបាន)"};
var LEAD={"1a":"អ្វី(ពេលវេលា)ដែលខ្ញុំពេញចិត្តបំផុតណាមួយពីកម្មវិធីកាលពីខែកន្លងទៅគឺ","1b":"កត្តាអ្វីខ្លះ ដែលធ្វើឲ្យខ្ញុំពេញចិត្តចំពោះពេលវេលាមួយនោះបំផុតគឺ","2a":"អ្វី(ពេលវេលា)ដែលខ្ញុំមិនពេញចិត្តបំផុតណាមួយកាលពីខែកន្លងទៅ ឬពីឆ្នាំមុនគឺ","3a":"អ្វីដែលធ្វើឲ្យខ្ញុំចាប់អារម្មណ៍ជាងគេ ចំពោះការងាររបស់ខ្ញុំជាគ្រូបង្រៀនគឺ","3b":"បំណិនដែលខ្ញុំមានរួចជាស្រេច ដែលចាំបាច់ ដើម្បីសម្រេចចំណាប់អារម្មណ៍នេះគឺ","3c":"ក្នុងការងាររបស់ខ្ញុំ អ្វីដែលសំខាន់សម្រាប់ខ្ញុំជាងគេបំផុតគឺ","3d":"ក្នុងការងាររបស់ខ្ញុំ ឧបសគ្គដែលរារាំងខ្ញុំមិនឲ្យខ្ញុំធ្វើជាគ្រូ ឬអ្នកដឹកនាំល្អបានគឺ"};
var FEEL_H="ចំណាប់អារម្មណ៍ និងចំណុចខ្លាំង";
var FEEL_P="អ្នកគ្រាន់តែគិតពីពេលដែលអ្នកពេញចិត្តក្នុងការងារ និងពេលដែលអ្នកធុញទ្រាន់នឹងការងារ។ ចំណុចនេះបានប្រាប់អ្នកនូវអ្វីមួយពីទិសដៅដែលអ្នកចង់សម្រេចក្នុងផែនការគន្លងអាជីព។ ឧទាហរណ៍ អ្នកពេញចិត្តបំផុតនៅពេលដែលសិស្សរៀនយល់ដឹងបានច្រើនក្នុងមេរៀនពិសោធន៍វិទ្យាសាស្ត្រ ដែលអ្នកបានរៀបចំសម្រាប់ពួកគេ អ្នកប្រហែលជាចង់រៀនអំពីបទពិសោធន៍ច្រើនទៀតសម្រាប់សកម្មភាពធ្វើនៅក្នុងថ្នាក់ឱ្យកាន់តែប្រសើរឡើង។ បើអ្នកមិនពេញចិត្តទាល់តែសោះ ដូចជាពេលដែលអ្នកបានឃើញសហការីម្នាក់ជួបការលំបាកក្នុងការបង្រៀនសិស្សឱ្យយល់ ប៉ុន្តែអ្នកក៏មិនដឹងវិធីជួយគាត់ដែរ នោះមានន័យថា អ្នកប្រហែលជាចង់រកវិធីជួយគាំទ្រសហការីនោះហើយ។";
var FEEL_NOW="ឥឡូវនេះអ្នកត្រូវគិតអំពីអ្វីដែលអ្នកចង់បានពីការងារបង្រៀនសិស្ស និងគិតពីអ្វីដែលអ្នករំពឹងថានឹងទទួលបានពីគម្រោងសាលារៀនជំនាន់ថ្មី។";
var STR_AFTER=["*ប្រឡោះទទេទុកសម្រាប់អ្នកបំពេញចំណុចខ្លាំង និងចំណាប់អារម្មណ៍ផ្សេងទៀតរបស់អ្នក ក្រៅពីចំណុចដែលមាននៅក្នុងតារាងនេះ។",
  "ចំណាប់អារម្មណ៍ និងចំណុចខ្លាំងរបស់អ្នកនឹងប្រាប់អ្នកពីជម្រើស ដែលសមស្របដើម្បីធ្វើជាគោលដៅអាជីពរបស់អ្នក។ បើអ្នកយល់ថាការឲ្យសិស្សបានរៀនដោយប្រើសម្ភារៈឧបទេសផ្សេងៗគឺជាការចាំបាច់ (ដូចជាប្រើសៀវភៅពីបណ្ណាល័យ ឬបច្ចេកវិជ្ជាព័ត៌មាន......) ជម្រើសដ៏ល្អគឺការសិក្សាបន្ថែមទៀតអំពីការបញ្ជ្រាបចំណុចទាំងនេះ ទៅក្នុងការបង្រៀនរបស់អ្នក។",
  "អ្នកអាចជ្រើសរើសវិធីរៀនរបស់អ្នកព្រមជាមួយចំណុចខ្លាំងរបស់អ្នកបាន។ អ្នកអាចពង្រឹងបន្ថែមលើចំណុចខ្លាំងរបស់អ្នក តាមរយៈការរៀនបន្ថែមអំពីចំណុចខ្លាំងទាំងអស់នោះ ឬអ្នកអាចជ្រើសរើសការសិក្សាអំពីការគ្រប់គ្រង (ឧទាហរណ៍) ពេលដែលវាមិនមែនជាចំណុចខ្លាំងរបស់អ្នក ពីព្រោះអ្នកចង់អភិវឌ្ឍបំណិននេះ។"];
var GOAL_H="គោលដៅ និងគន្លងអាជីព";
var GOAL_P=["ឥឡូវនេះសូមអ្នកនឹករកគោលដៅ៣ដែលអ្នកចង់សម្រេចឲ្យបានក្នុងឆ្នាំនេះ។ អ្នកត្រូវងាកមកគិតអំពីគោលដៅទាំងនេះជាប្រចាំក្នុងឆ្នាំនេះ។ ពេលអ្នកធ្វើអ្វីមួយដែលជួយឲ្យអ្នកសម្រេចគោលដៅនេះបាន អ្នកត្រូវកត់ត្រាវាទុកក្នុងបញ្ជីគន្លងអាជីព។ ដើម្បីសម្រេចបានគោលដៅរបស់អ្នក កម្មវិធីសាលារៀនជំនាន់ថ្មីបានរៀបចំឲ្យអ្នកនូវកម្មវិធីទស្សនកិច្ចសិក្សាចំនួន២ ទស្សនកិច្ចសិក្សាមួយគឺទៅក្រៅប្រទេស និងទស្សនកិច្ចមួយទៀតនៅតាមសាលាក្នុងស្រុក (តាមលទ្ធភាពរបស់គម្រោង) សម្រាប់តែឆ្នាំដំបូង។ គោលដៅរបស់អ្នកច្បាស់ជាជួយអ្នកឲ្យសង្កេត ពិនិត្យ ជាពិសេសក្នុងដំណើរទស្សនកិច្ចទាំងពីរនេះជាពុំខាន។",
  "ការសរសេរគោលដៅ និងផែនការមិនមែនជាកិច្ចការងាយស្រួលធ្វើនោះទេ ដូចនេះអ្នកអាចពិនិត្យមើលសៀវភៅបញ្ជីគន្លងអាជីពជាមុនសិន មុននឹងសម្រេចចិត្តជ្រើសរើស។"];
var LEVEL_NOTE="(០ មានន័យថា គ្មានការកែលម្អពីមុនមកទេ ១០ មានន័យថា គោលដៅនឹងត្រូវបានសម្រេច)។";
var PLAN_H="ផែនការ",SKL_LIST="បញ្ជីសម្រាប់ជ្រើសរើស៖";
var STRAT_P="សូមសរសេរកិច្ចការដែលអ្នកត្រូវធ្វើដើម្បីសម្រេចគោលដៅរបស់អ្នក មុនពេល ក្នុងកំឡុងពេល និងនៅក្រោយពេលទស្សនកិច្ចសិក្សា ឬផែនការយុទ្ធសាស្ត្រត្រូវអនុវត្ត។";
var CLOSE=["គម្រោងសាលារៀនជំនាន់ថ្មីនឹងផ្ដល់លទ្ធភាពឲ្យអ្នកសម្រេចគោលដៅនានាក្នុងរយៈពេលពេញមួយឆ្នាំ។ អ្នកនឹងបានចូលរួមក្នុងវគ្គបំប៉ន កិច្ចប្រជុំ ព្រមទាំងក្នុងបញ្ជីកំណត់ត្រាគន្លងអាជីព ពេលដែលទាក់ទងនឹងគោលដៅរបស់អ្នក។",
  "កំណត់ត្រាគន្លងអាជីពនេះជាតំណាងការរីកចម្រើន ឬវឌ្ឍនភាពផ្នែកវិជ្ជាជីវៈរបស់អ្នក។ ព្យាយាម និងធ្វើបច្ចុប្បន្នភាពកំណត់ត្រានេះរៀងរាល់សប្ដាហ៍ ឬរាល់ខែតាមកាលកំណត់របស់អ្នក។"];
/* លេខសម្គាល់ s01…/k01… ជាអចិន្ត្រៃយ៍៖ ចម្លើយចាស់ភ្ជាប់តាមលេខនេះ · បន្ថែមពាក្យថ្មីត្រូវប្រើលេខថ្មី */
var STR=["ការរៀបចំ","ការងារពិសោធន៍","ជួយគាំទ្រសហការី","ជួយគាំទ្រសិស្ស","ការឆ្លើយសំណួរ","ផលិតសម្ភារឧបទេស","ធ្វើការជាមួយក្រុមប្រឹក្សាកុមារ","បញ្ជ្រាបបច្ចេកវិជ្ជាព័ត៌មានក្នុងមេរៀន","ប្រើសម្ភារៈក្នុងបណ្ណាល័យក្នុងមេរៀន","បំណិនបង្រៀន (ឧ. ពន្យល់ច្បាស់ល្អ)","ឆ្លុះបញ្ចាំងវិជ្ជាជីវៈ","ការគ្រប់គ្រងថ្នាក់","ការចាត់ចែងការងារក្រុម","ការសួរសំណួរ","ផ្សារភ្ជាប់មេរៀនជាមួយបច្ចេកវិជ្ជាព័ត៌មាន/បំណិនជីវិត","ការចាត់ចែងក្លឹបមុខវិជ្ជា","ចំណេះដឹងមូលដ្ឋាន","ធ្វើឱ្យបរិយាកាសក្នុងថ្នាក់ល្អ","ធ្វើឲ្យការរៀនសូត្រសប្បាយរីករាយ","ការគ្រប់គ្រង (ក្លឹបមុខវិជ្ជា)","ទាញប្រយោជន៍ពីបន្ទប់មុខវិជ្ជា","ការរៀនសូត្របែបការសម្របតម្រូវ","ការប្រើពេលវេលាមានប្រសិទ្ធភាព","ធ្វើការដោយប្រើបច្ចេកវិជ្ជាព័ត៌មាន","ការជួយសិស្សដែលមានតម្រូវការពិសេស","ការផលិតកិច្ចការសិស្ស/កសាងធនាគារសំណួរ"];
var SKL_Q="ដើម្បីសម្រេចបានគោលដៅទាំងនេះ ខ្ញុំត្រូវអភិវឌ្ឍបំណិនទាក់ទងនឹង (គូសវង់ជម្រើស៣នៅក្នុងបញ្ជីសម្រាប់ជ្រើសរើស)៖";
var SKL=["ការងារក្រុមប្រឹក្សាកុមារ","ការរៀបចំបន្ទប់ (មុខវិជ្ជា)","ការគ្រប់គ្រងថ្នាក់","ការជួយគាំទ្រដល់សហការីជាគ្រូបង្រៀនដូចគ្នា","តួនាទីរបស់គ្រូបង្រៀន","វិធីសាស្ត្រគរុកោសល្យ និងការបង្រៀន","ក្លឹបសិក្សាតាមមុខវិជ្ជា","ការប្រើប្រាស់បច្ចេកវិជ្ជាព័ត៌មាន","ការបញ្ជ្រាបការប្រើប្រាស់បច្ចេកវិជ្ជាព័ត៌មានទៅក្នុងមេរៀន","ការបញ្ជ្រាបការប្រើប្រាស់បណ្ណាល័យទៅក្នុងមេរៀន","ការបញ្ជ្រាបការប្រើប្រាស់បញ្ជីបំណិនជីវិតទៅក្នុងមេរៀន","ពង្រឹងចំណេះដឹងលើមុខវិជ្ជាឯកទេសឲ្យបានស៊ីជម្រៅ","ការជួយសិស្សត្រូវការជំនួយពិសេស"];
var SKL_SUB="k12",SKL_MAX=3,LOG_MAX=30,SIZE_MAX=180000;
var STRAT=[["before","មុនពេល"],["during","កំឡុងពេល"],["after","ក្រោយពេល"]];
var T_PLAN="ផែនការគន្លងអាជីពគ្រូបង្រៀន",T_LOG="កំណត់ត្រាគន្លងអាជីព",L_LEVEL="កម្រិតសមត្ថភាពបច្ចុប្បន្ន",
  L_ACT="សកម្មភាពនានាសម្រាប់ឈានទៅសម្រេចគោលដៅ",L_NOTE="កំណត់សម្គាល់អំពីសកម្មភាពខាងលើ",L_SEEN="បានឃើញ និងពិនិត្យ",L_AGREE="បានឃើញ និងឯកភាព",L_MAKER="អ្នកធ្វើផែនការគន្លងអាជីព",
  D_HEAD="ជ.ប្រធានក្រុមបច្ចេកទេសគណិតវិទ្យា",D_HEAD_OLD="ប្រធានក្រុមបច្ចេកទេសគណិតវិទ្យា",D_SUB="អនុប្រធាន",D_MGMT="ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី";
var MON=["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"];

function id2(p,i){return p+(i<9?"0":"")+(i+1)}
function gid(i){return"g"+(i+1)}
function h(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kh(n){return String(n).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
function okYear(y){return/^20\d\d$/.test(String(y))}
function yearLabel(y){return kh(+y)+" - "+kh(+y+1)}
function str(v,n){return typeof v==="string"?v.slice(0,n):typeof v==="number"&&isFinite(v)?String(v).slice(0,n):""}
function score(v){if(v===null||v===undefined||v==="")return null;v=Number(v);return isFinite(v)&&v>=0&&v<=10?Math.round(v):null}
function pct(v){v=score(v);return v===null?null:v*10}
function okDate(s){return/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s||"")?s:""}
function okLink(u){u=String(u||"").trim();return u.length<=500&&/^https:\/\/[^\s"'<>`\\]+\.[^\s"'<>`\\]+$/i.test(u)?u:""}
function entry(e){e=e&&typeof e==="object"?e:{};return{date:okDate(e.date),act:str(e.act,3000),note:str(e.note,3000),score:score(e.score),url:str(e.url,500).trim()}}
function entryEmpty(e){return!(e.date||e.act||e.note||e.url||e.score!==null)}
function pick(list,all,max){var out=[];(Array.isArray(list)?list:[]).forEach(function(k){if(all.indexOf(k)>=0&&out.indexOf(k)<0)out.push(k)});return max?out.slice(0,max):out}
var STR_ID=STR.map(function(x,i){return id2("s",i)}),SKL_ID=SKL.map(function(x,i){return id2("k",i)});
/* សម្អាតទិន្នន័យ (Cloud · draft · ឯកសារនាំចូល) ទៅរចនាសម្ព័ន្ធតែមួយ · វាលមិនស្គាល់ត្រូវបោះចោល */
function clean(o){
  o=o&&typeof o==="object"?o:{};
  var i=o.info||{},s=o.sign||{},d={v:1,fv:1,info:{},reflect:{},interest:{},goals:[],log:{},sign:{}};
  d.info={name:str(i.name,200),gender:i.gender==="M"||i.gender==="F"?i.gender:"",age:str(i.age,3).replace(/[^0-9០-៩]/g,""),school:str(i.school,200),subject:str(i.subject,200),phone:str(i.phone,60),email:str(i.email,120)};
  REFL.forEach(function(q){d[q[0]][q[1]]=str((o[q[0]]||{})[q[1]],3000)});
  d.strengths=pick(o.strengths,STR_ID);d.strengthOther=str(o.strengthOther,200);
  d.skills=pick(o.skills,SKL_ID,SKL_MAX);d.skillSubject=str(o.skillSubject,100);
  for(var n=0;n<3;n++){
    var g=(Array.isArray(o.goals)&&o.goals[n])||{},k=gid(n),L=o.log&&o.log[k];
    d.goals.push({id:k,dur:str(g.dur,300),text:str(g.text,3000),score:score(g.score),before:str(g.before,3000),during:str(g.during,3000),after:str(g.after,3000)});
    d.log[k]=(Array.isArray(L)?L:[]).slice(0,LOG_MAX).map(entry);
    if(!d.log[k].length)d.log[k].push(entry());
  }
  /* ឯកសារចាស់ (គ្មាន leftSub)៖ តួនាទីលំនាំដើមចាស់ → ថ្មី · តួនាទីដែលអ្នកប្រើកែ មិនថែមតួនាទីបន្ថែមទេ */
  var oldHead=s.leftSub===undefined&&(s.leftTitle===undefined||s.leftTitle===D_HEAD_OLD||s.leftTitle===D_HEAD);
  d.sign={date:okDate(s.date),logDate:okDate(s.logDate),place:str(s.place,100)||"រាជធានីភ្នំពេញ",
    leftTitle:oldHead?D_HEAD:str(s.leftTitle,200),leftSub:s.leftSub===undefined?(oldHead?D_SUB:""):str(s.leftSub,200),leftName:str(s.leftName,200),
    agreeTitle:s.agreeTitle===undefined?D_MGMT:str(s.agreeTitle,200),
    logTitle:s.logTitle===undefined?D_MGMT:str(s.logTitle,200),logName:str(s.logName,200),showSig:s.showSig===true};
  return d;
}
function blank(info){var d=clean({info:info||{}});d.skillSubject=d.info.subject;return d}
/* ចម្លងសម្រាប់ឆ្នាំថ្មី៖ រក្សាព័ត៌មាន · ឆ្លុះបញ្ចាំង · ភាពខ្លាំង · បំណិន · គោលដៅ និងយុទ្ធសាស្ត្រ · លុបពិន្ទុ · កំណត់ត្រា · តំណភស្តុតាង · កាលបរិច្ឆេទហត្ថលេខា */
function dup(src){
  var d=clean(JSON.parse(JSON.stringify(src)));
  d.goals.forEach(function(g){g.score=null;d.log[g.id]=[entry()]});
  d.sign.date="";d.sign.logDate="";
  return d;
}
/* កម្រិតចុងក្រោយនៃគោលដៅមួយ = ពិន្ទុនៃកំណត់ត្រាដែលមានកាលបរិច្ឆេទថ្មីបំផុត (ស្មើគ្នា/គ្មានកាលបរិច្ឆេទ → ជួរក្រោយ) */
function latest(list){var best=null,bd="";(list||[]).forEach(function(e){if(e.score!==null&&(best===null||e.date>=bd)){best=e.score;bd=e.date}});return best}
/* នាំចូល៖ ឯកសារ Export របស់ផ្ទាំងនេះ ឬ Backup ពេញលេញ (cloud.pgp · យកតែឯកសាររបស់ខ្លួន) */
function parseImport(o,me){
  var out=[],seen={};
  function add(y,data){if(!okYear(y)||seen[y]||!data||typeof data!=="object")return;seen[y]=1;out.push({y:String(y),data:clean(data)})}
  var from="";
  if(o&&o.type==="rean-pgp"&&o.docs&&typeof o.docs==="object"){from=str(o.o,40);Object.keys(o.docs).forEach(function(y){add(y,o.docs[y])})}
  else if(o&&o.cloud&&o.cloud.pgp){Object.keys(o.cloud.pgp).forEach(function(k){var v=o.cloud.pgp[k];if(!v||v.o!==me)return;var j;try{j=JSON.parse(v.j)}catch(e){return}add(v.y,j)})}
  else return null;
  out.sort(function(a,b){return a.y<b.y?-1:1});
  return{list:out,from:from};
}
function exportObj(me,docs,now){return{type:"rean-pgp",v:1,o:me,date:now,docs:docs}}

/* ---------- ឯកសារបោះពុម្ព (opt = {logo, sig, lunar(y,m,d), qr:{url:dataURL}}) ---------- */
var DOTS="................";
function dateTxt(s){var a=okDate(s)?s.split("-").map(Number):null;return a?"ថ្ងៃទី"+kh(a[2])+" ខែ"+MON[a[1]-1]+" ឆ្នាំ"+kh(a[0]):""}
function val(v,dots){return v?"<span class=pgp-v>"+h(v)+"</span>":"<span class=pgp-dots>"+(dots||DOTS)+"</span>"}
function box(v,cls){return"<div class='pgp-box "+(cls||"")+(v?"":" pgp-empty")+"'>"+h(v)+"</div>"}
/* ឡូហ្គោក្រសួង = data URL ដែលផ្ទុកទុកមុន (prepLogo) → មិនពឹងបណ្ដាញពេលបោះពុម្ព */
function logoImg(v){return v&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v)?"<img class=pgp-logo src='"+v+"' alt='ក្រសួងអប់រំ យុវជន និងកីឡា'>":""}
function head(d,y,title,opt,plan){
  var i=d.info,sx=function(k,t){return plan?"<span class='pgp-sex"+(i.gender===k?" on":"")+"'><span class=pgp-tick>"+(i.gender===k?"✓":"")+"</span>"+t+"</span>":"<span class='pgp-pick"+(i.gender===k?" on":"")+"'>"+t+"</span>"};
  var name="<span>ឈ្មោះគ្រូ៖ "+val(i.name)+"</span>",sex="ភេទ៖ "+sx("M","ប្រុស")+(plan?" ":" / ")+sx("F","ស្រី"),age="អាយុ៖ "+val(i.age&&kh(i.age),"......")+" ឆ្នាំ";
  return"<div class=pgp-top>"+logoImg(opt&&opt.logo)+"<div class='pgp-title pgp-mu'>"+title+"</div><div class='pgp-year pgp-mu'>ឆ្នាំសិក្សា "+yearLabel(y)+"</div></div>"+
  "<div class=pgp-info>"+
  (plan?"<div class=pgp-r2>"+name+"<span>"+sex+" &nbsp; "+age+"</span></div>":"<div class=pgp-r3>"+name+"<span>"+sex+"</span><span>"+age+"</span></div>")+
  "<div class=pgp-r2><span>សាលា៖ "+val(i.school)+"</span><span>មុខវិជ្ជាបង្រៀន៖ "+val(i.subject)+"</span></div>"+
  "<div class=pgp-r2><span>ទូរស័ព្ទ៖ "+val(i.phone)+"</span><span>អ៊ីម៉ែល៖ "+val(i.email)+"</span></div></div>";
}
function scale(v){v=score(v);var s="";for(var n=0;n<=10;n++)s+="<span class='pgp-n"+(v===n?" on":"")+"'>"+kh(n)+"</span>";return"<div class=pgp-scale>"+s+"</div>"}
function sigDate(d,iso,opt){
  var a=okDate(iso)?iso.split("-").map(Number):null,lu=a&&opt.lunar?opt.lunar(a[0],a[1],a[2]):"";
  return(lu?"<div class=pgp-lu>"+h(lu)+"</div>":"<div class=pgp-lu>ថ្ងៃ.............. ខែ.............. ឆ្នាំ.............. ព.ស. ..........</div>")+
    "<div>"+h(d.sign.place)+" "+(a?h(dateTxt(iso)):"ថ្ងៃទី......... ខែ............. ឆ្នាំ"+"..........")+"</div>";
}
/* ប្លុកហត្ថលេខា = ក្បាល (តួនាទី) · ចន្លោះចុះហត្ថលេខា · ឈ្មោះ  (name===null = គ្មានជួរឈ្មោះ) · ក្នុង .pgp-two ចន្លោះ និងឈ្មោះទាំងពីរជួរឈររាបស្មើគ្នា */
function line(t,mu){return t?"<div"+(mu?" class=pgp-mu":"")+">"+h(t)+"</div>":""}
function sgBlock(cls,head,img,name){return"<div class='pgp-sg "+cls+"'><div class=pgp-sghd>"+head+"</div><div class=pgp-space>"+img+"</div>"+(name===null?"":"<div class='pgp-nm pgp-mu'>"+(h(name)||"&nbsp;")+"</div>")+"</div>"}
function maker(d,iso,opt){
  var sig=opt.sig&&d.sign.showSig?opt.sig:"";
  return sgBlock("pgp-right",sigDate(d,iso,opt)+line(L_MAKER,true),sig?"<img src='"+h(sig)+"' alt=''>":"",d.info.name);
}
/* ផែនការ៖ ហត្ថលេខាជាកាំជណ្ដើរ ដូចទម្រង់ផ្លូវការ — ស្តាំ (ខ្ពស់) អ្នកធ្វើ · កណ្ដាល អ្នកពិនិត្យ · ឆ្វេង (ទាប) អ្នកឯកភាព
   អ្នកពិនិត្យ និងអ្នកឯកភាព មិនបោះឈ្មោះ */
function planSign(d,opt){
  var s=d.sign;
  return"<div class=pgp-sign><div class=pgp-stair>"+sgBlock("pgp-agree",line(L_AGREE)+line(s.agreeTitle,true),"",null)+
    sgBlock("pgp-review",line(L_SEEN)+line(s.leftTitle,true),"",null)+maker(d,s.date,opt)+"</div></div>";
}
function logSign(d,opt){return"<div class=pgp-sign><div class=pgp-two>"+sgBlock("pgp-left",line(L_SEEN,true)+line(d.sign.logTitle,true),"",d.sign.logName)+maker(d,d.sign.logDate,opt)+"</div></div>"}
/* ធាតុជ្រើសរើស៖ លេខមានរង្វង់ = បានជ្រើស (ដូចទម្រង់ផ្លូវការ) */
function ckItem(i,label,on){return"<div class='pgp-ck"+(on?" on":"")+"'><span class=pgp-num>"+kh(i+1)+".</span><span>"+label+"</span></div>"}
/* តារាងភាពខ្លាំង ៣ ជួរឈរ អានពីលើចុះក្រោម៖ ១–៩ · ១០–១៧ + ប្រឡោះ «*» · ១៨–២៦ */
function strTable(d){
  var c=STR.map(function(t,i){return ckItem(i,h(t),d.strengths.indexOf(STR_ID[i])>=0)});
  c.splice(17,0,"<div class=pgp-blank>*"+(d.strengthOther?" <span class=pgp-v>"+h(d.strengthOther)+"</span>":"...")+"</div>");
  var rows="";for(var r=0;r<9;r++)rows+="<tr><td>"+c[r]+"</td><td>"+c[r+9]+"</td><td>"+c[r+18]+"</td></tr>";
  return"<table class=pgp-st3><tbody>"+rows+"</tbody></table>";
}
function para(t,cls){return"<p class='pgp-p "+(cls||"")+"'>"+t+"</p>"}
/* ចម្លើយ = បញ្ជីចំណុច (មួយបន្ទាត់ = មួយចំណុច) · ទទេ = បន្ទាត់សម្រាប់សរសេរដៃ */
function bullets(v){return String(v||"").split(/\n+/).map(function(x){return x.replace(/^\s*[•●▪*–-]\s*/,"").trim()}).filter(Boolean)}
function ruled(n){var s="";while(n--)s+="<div class=pgp-rule></div>";return s}
function question(d,r){
  var id=r[1],top="<div class=pgp-qt>"+r[2]+"</div>"+(NOTE[id]?"<div class=pgp-qn>"+NOTE[id]+"</div>":"")+(LEAD[id]?"<div>"+LEAD[id]+"</div>":"");
  var li=bullets(d[r[0]][id]).map(function(x){return"<div class=pgp-li>"+h(x)+"</div>"});
  if(!li.length)return["<div class=pgp-q>"+top+ruled(3)+"</div>"];
  return["<div class=pgp-q>"+top+li[0]+"</div>"].concat(li.slice(1));   /* ចំណុចនីមួយៗជាប្លុក → ហូរបន្តទំព័របាន */
}
function goalHead(g,i){return"<div class='pgp-gt pgp-mu pgp-un'>គោលដៅទី"+kh(i+1)+"</div><div class=pgp-dur>"+(g.dur?"<span class='pgp-v pgp-red'>"+h(g.dur)+"</span>":"ក្នុងរយៈពេល ................ ចាប់ពី ................ ដល់ ................ ៖")+"</div>"}
function stratLines(g,i){
  return STRAT.map(function(s,n){
    var li=bullets(g[s[0]]),t="<div class=pgp-st><b>❖ "+s[1]+"៖</b> "+(li.length?li.map(h).join("<br>"):"")+"</div>"+(li.length?"":ruled(1));
    return"<div class=pgp-strat>"+(n?"":"<div class=pgp-sgt>➤ គោលដៅទី"+kh(i+1)+" ៖</div>")+t+"</div>";
  });
}
/* ផែនការ៖ ប្លុកសម្រាប់ចែកសន្លឹក ២ ផ្នែក (យុទ្ធសាស្ត្រចាប់ផ្ដើមសន្លឹកថ្មី ដូចទម្រង់ផ្លូវការ)
   ១. សេចក្ដីផ្ដើម · សំណួរ ១–៤ · គោលដៅ · ផែនការបំណិន   ២. យុទ្ធសាស្ត្រ · សេចក្ដីបញ្ចប់ · tail = ហត្ថលេខា */
function planParts(d,y,opt){
  opt=opt||{};
  var a=[head(d,y,T_PLAN,opt,true),para(INTRO)];
  REFL.forEach(function(r){
    if(r[1]==="3a")a.push("<div><div class='pgp-sh pgp-mu'>"+FEEL_H+"</div>"+para(FEEL_P,"pgp-it")+"</div>",para(FEEL_NOW));
    a=a.concat(question(d,r));
  });
  a.push("<div class=pgp-str><div class=pgp-qt>"+STR_Q+"</div>"+strTable(d)+"</div>");
  a=a.concat(STR_AFTER.map(function(t){return para(t,"pgp-after")}));
  a.push("<div><div class='pgp-sh pgp-mu pgp-after-h'>"+GOAL_H+"</div>"+para(GOAL_P[0],"pgp-after")+"</div>",para(GOAL_P[1],"pgp-after"));
  var goals=d.goals.map(function(g,i){return"<div class=pgp-goal>"+goalHead(g,i)+(g.text?"<div class=pgp-goaltext>"+h(g.text)+"</div>":ruled(2))+"<div class=pgp-level><div>"+L_LEVEL+LEVEL_NOTE+"</div>"+scale(g.score)+"</div></div>"});
  var sk=SKL.map(function(t,i){var k=SKL_ID[i];return ckItem(i,h(t)+(k===SKL_SUB?" <span class=pgp-sub>៖ មុខវិជ្ជា "+val(d.skillSubject,"..........")+"</span>":""),d.skills.indexOf(k)>=0)}).join("");
  a=a.concat(goals);
  a.push("<div class=pgp-skills><div class='pgp-gt pgp-mu pgp-un'>"+PLAN_H+"</div>"+para(SKL_Q)+"<div class=pgp-list><div>"+SKL_LIST+"</div>"+sk+"</div></div>");
  var strat=[para(STRAT_P)];
  d.goals.forEach(function(g,i){strat=strat.concat(stratLines(g,i))});
  strat=strat.concat(CLOSE.map(function(t){return para(t)}));
  return{groups:[a,strat],tail:planSign(d,opt)};
}
function sheets(list,pages,tail){list=pages.list||list;var open=pages.lv?"<div class='pgp-sheet "+pages.lv+"'>":"<div class=pgp-sheet>";return pages.map(function(ids,n){var o=pages.air&&n===pages.length-1?open.slice(0,-1)+" style='--pgp-air:"+pages.air+"mm'>":open;if(pages.room&&n===pages.roomAt)o=roomy(o,pages.room);return o+ids.map(function(i){return list[i]}).join("")+(n===pages.length-1?tail:"")+"</div>"}).join("")}
/* ចន្លោះបន្ថែមលើទំព័រគោលដៅ/ផែនការ (ទំព័រ ៤)៖ free = កន្លែងសល់ · per = កម្ពស់កើនពេល --pgp-air = 1mm (ឯកតាដូចគ្នា)
   → តម្លៃ mm (ខ្ទង់ ០.១ បង្គត់ចុះ · មិនលើស AIR_MAX) ដូច្នេះការចែកទំព័រមិនប្រែ */
var AIR_MAX=3.2;
function airFor(free,per){return free>0&&per>0?Math.floor(Math.min(AIR_MAX,free/per)*10)/10:0}
/* ទំព័រតារាងភាពខ្លាំង៖ room 0–1 = សមាមាត្រចន្លោះបន្ថែម (1 = ក្រឡាបញ្ឈរ 7px · បន្ទាត់ 1.5/1.6) */
function roomy(open,k){
  open=/class='pgp-sheet/.test(open)?open.replace("class='pgp-sheet","class='pgp-sheet pgp-roomy"):open.replace("class=pgp-sheet","class='pgp-sheet pgp-roomy'");
  return open.slice(0,-1)+" style='--pgp-room:"+k+"'>";
}
/* តម្លៃធំបំផុត (0–1 ជំហាន .05) ដែល fits(k) ពិត */
function roomFor(fits){var lo=0,hi=20;while(lo<hi){var m=(lo+hi+1)>>1;if(fits(m/20))lo=m;else hi=m-1}return lo/20}
/* គោលដៅទី១ មិននៅទំព័រតែមួយជាមួយតារាងភាពខ្លាំងទេ → កាត់ទំព័រមុនវា ហើយចែកផ្នែកដែលនៅសល់ឡើងវិញ */
function breakBeforeGoal(pages,list,hs,H){
  var g=-1;for(var i=0;i<list.length;i++)if(/class='?pgp-goal\b/.test(list[i])){g=i;break}
  for(var n=0;n<pages.length;n++){
    var k=pages[n].indexOf(g);
    if(k>0&&pages[n].some(function(j){return list[j].indexOf("pgp-st3")>=0}))
      return pages.slice(0,n).concat([pages[n].slice(0,k)],paginate(H,0,0,hs.slice(g),0).pages.map(function(p){return p.map(function(j){return j+g})}));
  }
  return pages;
}
/* កម្រិតអក្សរនៃសន្លឹកផែនការ ("" = ធម្មតា → តឹងបន្តិច → តឹង) · PLAN_PAGES = ចំនួនទំព័រគោលដៅនៃផ្នែកទាំង ២ (សរុប ៥ ដូចទម្រង់ផ្លូវការ) */
var PLAN_LV=["","pgp-t1","pgp-t2"],PLAN_PAGES=[4,1];
/* យកកម្រិតធំបំផុតដែលល្មមចំនួនទំព័រគោលដៅ · បើមិនល្មម យកកម្រិតដែលសន្សំទំព័របាន (មិនបង្រួមអក្សរដោយឥតប្រយោជន៍) */
function fitLevel(target,run){
  var best=null;
  for(var i=0;i<PLAN_LV.length;i++){
    var p=run(PLAN_LV[i]);p.lv=PLAN_LV[i];
    if(!best||p.length<best.length)best=p;
    if(best.length<=target)break;
  }
  return best;
}
/* L = [[[index…]…] × ២ ផ្នែក] (+ .lv = កម្រិតអក្សរ) ពីការវាស់កម្ពស់ · គ្មាន L → ២ សន្លឹក (browser ចែកទំព័រខ្លួនឯង) */
function planHtml(d,y,opt,L){
  var P=planParts(d,y,opt);
  return"<div class='pgp-doc pgp-plan"+(opt&&opt.tall?" pgp-tall":"")+"'>"+P.groups.map(function(g,n){return sheets(g,L?L[n]:[g.map(function(_,i){return i})],n===1?P.tail:"")}).join("")+"</div>";
}
/* ---------- កំណត់ត្រា៖ ប្លុកសម្រាប់ចែកទំព័រ ---------- */
function entryHtml(e,many,opt){
  var url=okLink(e.url),qr=url&&opt.qr&&opt.qr[url],okqr=qr&&/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(qr);
  var side=url?"<div class=pgp-ev><b>ភស្តុតាង</b>"+(okqr?"<img class=pgp-qr src='"+qr+"' alt='QR'>":"")+"<div class=pgp-url>"+h(okqr&&url.length>110?url.slice(0,108)+"…":url)+"</div></div>":"";   /* តំណវែង៖ QR ផ្ទុកតំណពេញ */
  return"<div class='pgp-entry"+(many?" many":"")+(url?" ev":"")+"'><div class=pgp-eh><span>កាលបរិច្ឆេទ៖ "+val(dateTxt(e.date),"..........................")+"</span>"+
    (many&&e.score!==null?"<span>"+L_LEVEL+"៖ "+kh(e.score)+"/១០ · សម្រេចបាន "+kh(pct(e.score))+"%</span>":"")+"</div>"+
    "<b>"+L_ACT+"</b>"+box(e.act,"pgp-act")+
    "<div class=pgp-nr><div class=pgp-nc><b>"+L_NOTE+"</b>"+box(e.note,"pgp-note")+"</div>"+side+"</div></div>";
}
function logParts(d,y,i,opt){
  opt=opt||{};
  var g=d.goals[i],list=d.log[g.id],v=latest(list),p=pct(v);
  return{
    head:head(d,y,T_LOG,opt)+"<div class=pgp-goal>"+goalHead(g,i)+box(g.text,"pgp-goaltext")+"</div>",
    cont:"<div class=pgp-top><div class='pgp-title pgp-mu'>"+T_LOG+" (ត)</div><div class='pgp-year pgp-mu'>ឆ្នាំសិក្សា "+yearLabel(y)+" · គោលដៅទី"+kh(i+1)+"</div></div>",
    entries:list.map(function(e){return entryHtml(e,list.length>1,opt)}),
    tail:"<div class=pgp-tail><div class=pgp-level><b>"+L_LEVEL+"</b>"+scale(v)+"<div class=pgp-pct><div class=pgp-bar><i style='width:"+(p||0)+"%'></i></div><span>សម្រេចបាន "+(p===null?"......":kh(p))+"%</span></div></div>"+logSign(d,opt)+"</div>"
  };
}
/* ចែកកំណត់ត្រាទៅជាសន្លឹក (កម្ពស់គិតជា px) · សន្លឹកចុងក្រោយត្រូវមានកន្លែងសម្រាប់ tail · ធាតុដែលវែងជាងសន្លឹក នៅតែឯង (browser កាត់បន្ត) */
function paginate(H,hHead,hCont,hs,hTail){
  var pages=[[]],used=hHead;
  hs.forEach(function(x,i){
    if(pages[pages.length-1].length&&used+x>H){pages.push([]);used=hCont}
    pages[pages.length-1].push(i);used+=x;
  });
  var tail=true;
  if(used<=H&&used+hTail>H){   /* ធាតុវែងលើសសន្លឹក → tail ហូរបន្តតាមក្រោយ */
    var last=pages[pages.length-1];
    if(last.length>1){var m=last.pop();pages.push([m])}
    else pages.push([]);
  }
  return{pages:pages,tail:tail};
}
/* បំពេញទំព័រឲ្យពេញ៖ ប្លុកដែលមិនល្មមកន្លែងសល់ ត្រូវកាត់ជា ២ (split(html,កន្លែងសល់) → [[html,h],[html,h]] ឬ null = ផ្លាស់ទាំងមូល)
   លទ្ធផលជាបញ្ជីប្លុកថ្មី ដែល paginate() ចែកសន្លឹកតាមធម្មតា */
function fill(H,list,hs,split){
  var q=list.map(function(x,i){return[x,hs[i]]}),out=[],oh=[],used=0;
  while(q.length){
    var b=q.shift();
    if(used+b[1]>H){
      var p=split?split(b[0],H-used):null;
      if(p){out.push(p[0][0]);oh.push(p[0][1]);q.unshift(p[1]);used=H;continue}
      if(used)used=0;
    }
    out.push(b[0]);oh.push(b[1]);used+=b[1];
  }
  return{list:out,hs:oh};
}
function logGoalHtml(P,pages){
  return pages.map(function(ids,n){return"<div class=pgp-sheet>"+(n?P.cont:P.head)+ids.map(function(i){return P.entries[i]}).join("")+(n===pages.length-1?P.tail:"")+"</div>"}).join("");
}
/*@END*/

/* ======================== ផ្ទាំងកែ (Browser) ======================== */
var S={st:"idle",err:"",cloud:{},y:"",d:null,r:0,dirty:false,saving:false,tab:"plan",pages:null,t:null};
/* ផ្ទៃវាស់សម្រាប់ចែកសន្លឹក (ទទឹង = .pgp-measure ក្នុង style.css · ផែនការ៖ ស៊ុមទទឹងថេរ 167mm → ផ្ទៃវាស់ = ផ្ទៃបោះពុម្ពពិត) ៖ តូចជាងទំព័រទាំង Chrome (175×264mm) និង Safari
   (មិនស្គាល់ @page pgp · ≈168×255mm) → រាល់សន្លឹកនៅសល់កន្លែង ចំនួនទំព័រមិនប្រែ (Safari ធ្លាប់បាត់ទំព័រហត្ថលេខា) */
var PLAN_MM=242,PLAN_TALL_MM=256,LOG_MM=254;   /* កំណត់ត្រា ១ គោលដៅ ត្រូវល្ម ១ ទំព័រ → ទុកកន្លែងសល់តិចជាង */
function el(){return document.getElementById("p23")}
function adm(){return typeof isAdm==="function"&&isAdm()&&!!who&&who.id==="T001"}   /* ផែនការផ្ទាល់ខ្លួន៖ T001 តែប៉ុណ្ណោះ */
function F(){return root.FB}
function me(){return who.id}
function nowY(){return String(typeof syStart==="function"?parseInt(syStart(),10):new Date().getFullYear())}
function dkey(y){return"pgpDraft_"+me()+"_"+y}
/* សេចក្ដីព្រាង (LSG.draft) · OWN = ខ្លឹមសារដែល Tab នេះបានសរសេរ/ស្ដារ */
var OWN={};
function store(){return root.LSG&&root.LSG.draft}
function draftGet(y){try{var o=JSON.parse(store().get(dkey(y)));return o&&o.d?o:null}catch(e){return null}}
function draftSet(){
  clearTimeout(S.t);S.t=null;
  if(!adm()||!S.d||!S.dirty)return;
  var v=JSON.stringify({d:S.d,r:S.r});
  try{store().set(dkey(S.y),v);OWN[S.y]=v}catch(e){}
}
function draftDel(y){try{store().del(dkey(y))}catch(e){}delete OWN[y]}   /* បោះបង់ដោយចេតនា */
function draftDone(y){try{store().delIf(dkey(y),OWN[y])}catch(e){}delete OWN[y]}   /* ក្រោយរក្សាទុក៖ មិនលុបព្រាងរបស់ Tab ផ្សេង */
function draftYears(){var p="pgpDraft_"+me()+"_";try{return store().keys(p).map(function(k){return k.slice(p.length)}).filter(okYear)}catch(e){return[]}}
function years(){var m={},c=+nowY();[S.y,String(c),String(c+1)].concat(Object.keys(S.cloud),draftYears()).forEach(function(y){if(okYear(y))m[y]=1});return Object.keys(m).sort()}
function defaults(){
  var t=(typeof data!=="undefined"&&data||[]).filter(function(x){return x.id===me()})[0];
  if(t&&typeof tinfo==="function")t=tinfo(t);
  return{name:who.name||"",gender:t&&t.g==="ស្រី"?"F":t&&t.g==="ប្រុស"?"M":"",school:typeof inf==="function"?inf().school:"",subject:t&&t.sub||""};
}
function openYear(y){
  draftSet();
  S.y=String(y);var dr=draftGet(S.y),c=S.cloud[S.y];
  if(dr){S.d=clean(dr.d);S.r=dr.r|0;S.dirty=true;OWN[S.y]=store().get(dkey(S.y))}
  else if(c){S.d=clean(c.data);S.r=c.r;S.dirty=false}
  else{S.d=blank(defaults());S.r=0;S.dirty=false}
  paint();
}
function fetchAll(){
  var f=F();
  if(!f||!root.db)return Promise.reject({code:"offline"});
  return f.getDocs(f.query(f.collection(root.db,"pgp"),f.where("o","==",me()))).then(function(sn){
    var m={};sn.forEach(function(d){var v=d.data(),j;if(!v||!okYear(v.y))return;try{j=JSON.parse(v.j)}catch(e){console.error("pgp parse",v.y);return}m[v.y]={r:v.r|0,data:clean(j)}});
    return m;
  });
}
/* saving = បរាជ័យពេលរក្សាទុក (មានសេចក្ដីព្រាង) · «ឯកសារធំពេក» មិនមែនកូតាប្រចាំថ្ងៃ */
function errText(e,saving){
  var c=e&&e.code||"";
  if(/resource-exhausted/.test(c)&&!/too large|exceeds/i.test(String(e.message||"")))return"⏳ Cloud ពេញកូតាប្រចាំថ្ងៃ។ "+(saving?"ការកែរបស់អ្នកនៅរក្សាក្នុងឧបករណ៍នេះ។ សូមចុច «💾 រក្សាទុក» ម្ដងទៀត":"សូមសាកម្ដងទៀត")+"ក្រោយម៉ោង ១៥:០០ (រដូវក្តៅអាមេរិក៖ ១៤:០០)។ (resource-exhausted)";
  if(/permission-denied/.test(c))return"Cloud បដិសេធ (permission-denied)៖ សូម Publish «firestore.rules» ថ្មីក្នុង Firebase Console រួចចុច «↻ ទាញពី Cloud»";
  if(/unavailable|offline|network/.test(c))return"មិនអាចភ្ជាប់ Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត";
  return"កំហុស Cloud៖ "+(c||e&&e.message||e);
}
function load(){
  S.st="loading";paint();
  return fetchAll().then(function(m){S.cloud=m;S.err=""},function(e){console.error("pgp load",e);S.err=errText(e)}).then(function(){
    S.st="ready";var y=S.y||(S.cloud[nowY()]||draftGet(nowY())?nowY():Object.keys(S.cloud).sort().pop()||nowY());
    S.y="";openYear(y);
  });
}
/* ហៅពី show()/refreshView() រាល់ snapshot → មិនគូរឡើងវិញ បើផ្ទាំងបានបង្ហាញរួច */
function render(){
  var b=el();if(!b)return;
  if(!adm()){if(root.PGPL)PGPL.shell();else b.innerHTML="";return}
  if(S.st==="idle")return load();
  if(!b.firstChild)paint();else if(isLeadTab())PGPL.sync();
}
/* ផ្ទាំងក្រុមបច្ចេកទេស (ការដាក់ និងពិនិត្យ · ការប្រឹក្សា) គ្រប់គ្រងដោយ pgplead.js */
function leadTabs(){return root.PGPL?PGPL.tabs:[]}
function isLeadTab(){return leadTabs().some(function(x){return x[0]===S.tab})}
function tabBar(){return"<div class=pgp-tabs role=tablist>"+[["plan","ផែនការ"],["log","កំណត់ត្រា"]].concat(leadTabs()).map(function(x){return"<button type=button role=tab data-tab="+x[0]+" aria-selected="+(S.tab===x[0])+">"+x[1]+"</button>"}).join("")+"</div>"}

/* ---------- HTML ផ្ទាំងកែ ---------- */
function inp(k,v,ph,max,type){return"<input data-k='"+k+"' value='"+h(v)+"'"+(ph?" placeholder='"+h(ph)+"'":"")+" maxlength="+(max||200)+(type?" type="+type:"")+">"}
function area(k,v,rows){return"<textarea data-k='"+k+"' rows="+(rows||3)+" maxlength=3000>"+h(v)+"</textarea>"}
function fld(label,html){return"<label class=pgp-f><span>"+label+"</span>"+html+"</label>"}
function dateF(label,k,v){return fld(label,"<input type=date data-k='"+k+"' value='"+h(v)+"'>")}
function scaleE(k,v){var s="";for(var n=0;n<=10;n++)s+="<button type=button data-sc='"+k+"' data-v="+n+" class='"+(v===n?"on":"")+"' aria-pressed="+(v===n)+">"+kh(n)+"</button>";return"<div class=pgp-escale>"+s+"<span>"+(v===null?"—":"សម្រេចបាន "+kh(pct(v))+"%")+"</span></div>"}
function ckE(attr,ids,names,on){return"<div class=pgp-ecks>"+ids.map(function(k,i){return"<label><input type=checkbox "+attr+"="+k+(on.indexOf(k)>=0?" checked":"")+"><span>"+kh(i+1)+". "+h(names[i])+"</span></label>"}).join("")+"</div>"}
function infoE(){
  var i=S.d.info;
  return"<section class=pgp-card><h3>ព័ត៌មានផ្ទាល់ខ្លួន</h3><div class=pgp-grid>"+fld("ឈ្មោះគ្រូ",inp("info.name",i.name))+
    fld("ភេទ","<select data-k='info.gender'><option value=''>—</option><option value=M"+(i.gender==="M"?" selected":"")+">ប្រុស</option><option value=F"+(i.gender==="F"?" selected":"")+">ស្រី</option></select>")+
    fld("អាយុ (ឆ្នាំ)",inp("info.age",i.age,"",3))+fld("សាលា",inp("info.school",i.school))+fld("មុខវិជ្ជាបង្រៀន",inp("info.subject",i.subject))+
    fld("ទូរស័ព្ទ",inp("info.phone",i.phone,"",60,"tel"))+fld("អ៊ីម៉ែល",inp("info.email",i.email,"",120,"email"))+"</div></section>";
}
function planE(){
  var d=S.d,s=d.sign;
  return"<section class=pgp-card><h3>ឆ្លុះបញ្ចាំង និងចំណាប់អារម្មណ៍ (១–៣)</h3><p class=note>មួយបន្ទាត់ = មួយចំណុច (•) ពេលបោះពុម្ព · ឃ្លាផ្ដើមចម្លើយមានក្នុងទម្រង់ស្រាប់</p>"+REFL.map(function(r){return fld(r[2],area(r[0]+"."+r[1],d[r[0]][r[1]]))}).join("")+"</section>"+
    "<section class=pgp-card><h3>"+STR_Q+"</h3>"+ckE("data-str",STR_ID,STR,d.strengths)+fld("ភាពខ្លាំងផ្សេងទៀត",inp("strengthOther",d.strengthOther))+"</section>"+
    d.goals.map(function(g,i){var p="goals."+i+".";return"<section class=pgp-card><h3>គោលដៅទី"+kh(i+1)+"</h3>"+fld("រយៈពេល",inp(p+"dur",g.dur,"ក្នុងរយៈពេល ... ចាប់ពី... ដល់...",300))+fld("គោលដៅ",area(p+"text",g.text))+
      "<div class=pgp-f><span>"+L_LEVEL+"</span>"+scaleE(p+"score",g.score)+"</div>"+STRAT.map(function(x){return fld(x[1],area(p+x[0],g[x[0]]))}).join("")+"</section>"}).join("")+
    "<section class=pgp-card><h3>"+SKL_Q+"</h3><p class=note id=pgpSkN>បានជ្រើស "+kh(d.skills.length)+"/៣</p>"+ckE("data-skl",SKL_ID,SKL,d.skills)+fld("មុខវិជ្ជា (លេខ ១២)",inp("skillSubject",d.skillSubject,"គណិតវិទ្យា",100))+"</section>"+
    "<section class=pgp-card><h3>ហត្ថលេខា (ផែនការ)</h3><div class=pgp-grid>"+fld(L_SEEN+" · តួនាទី",inp("sign.leftTitle",s.leftTitle))+fld(L_AGREE+" · តួនាទី",inp("sign.agreeTitle",s.agreeTitle))+
      fld("ទីកន្លែង",inp("sign.place",s.place,"",100))+dateF("កាលបរិច្ឆេទ (ទទេ = ចន្លោះសរសេរដៃ)","sign.date",s.date)+"</div>"+sigChk()+"</section>";
}
function sigChk(){return"<label class=pgp-chk><input type=checkbox data-sig"+(S.d.sign.showSig?" checked":"")+"> ដាក់រូបហត្ថលេខារបស់ខ្ញុំ (ពី ⚙️ ការកំណត់ · Timesheet)</label>"}
function linkNote(u){return!u?"":okLink(u)?"<small class=pgp-ok>✅ នឹងបោះពុម្ពជា QR</small>":"<small class=pgp-bad>⚠️ ត្រូវជាតំណ https://… (មិនបោះពុម្ពទេ)</small>"}
function logE(){
  var d=S.d,s=d.sign;
  return d.goals.map(function(g,i){var L=d.log[g.id];
    return"<section class=pgp-card><h3>គោលដៅទី"+kh(i+1)+"</h3><p class=pgp-goalp>"+(g.text?h(g.text):"<i>មិនទាន់សរសេរគោលដៅ (ផ្ទាំង «ផែនការ»)</i>")+"</p><p class=note data-fit="+i+"></p>"+
      L.map(function(e,n){var p="log."+g.id+"."+n+".";return"<div class=pgp-eed><div class=pgp-eeh><b>កំណត់ត្រាទី"+kh(n+1)+"</b>"+(L.length>1?"<button type=button class=danger data-del='"+g.id+":"+n+"'>🗑️</button>":"")+"</div>"+
        dateF("កាលបរិច្ឆេទ",p+"date",e.date)+fld(L_ACT,area(p+"act",e.act,4))+fld(L_NOTE,area(p+"note",e.note,3))+"<div class=pgp-f><span>"+L_LEVEL+"</span>"+scaleE(p+"score",e.score)+"</div>"+
        fld("តំណភស្តុតាង (https · មិនចាំបាច់)",inp(p+"url",e.url,"https://…",500,"url"))+"<div data-ln='"+p+"url'>"+linkNote(e.url)+"</div></div>"}).join("")+
      "<button type=button data-add="+g.id+(L.length>=LOG_MAX?" disabled":"")+">＋ បន្ថែមកំណត់ត្រា</button></section>"}).join("")+
    "<section class=pgp-card><h3>ហត្ថលេខា (កំណត់ត្រា)</h3><div class=pgp-grid>"+fld(L_SEEN+" · តួនាទី",inp("sign.logTitle",s.logTitle))+fld("ឈ្មោះ",inp("sign.logName",s.logName))+dateF("កាលបរិច្ឆេទ (ទទេ = ចន្លោះសរសេរដៃ)","sign.logDate",s.logDate)+"</div>"+sigChk()+"</section>";
}
function status(){return S.saving?"⏳ កំពុងរក្សាទុក…":S.dirty?"● មិនទាន់រក្សាទុក":S.r?"✅ បានរក្សាទុកក្នុង Cloud":"ថ្មី (មិនទាន់មានក្នុង Cloud)"}
function paintStatus(){var e=document.getElementById("pgpSt");if(e){e.textContent=status();e.className="pgp-status"+(S.dirty?" dirty":"")}var b=document.getElementById("pgpSave");if(b)b.disabled=S.saving}
function paint(){
  var b=el();if(!b||!adm())return;
  if(S.st!=="ready"){b.innerHTML="<div class=pgp-ui><p class=note>⏳ កំពុងផ្ទុក…</p></div>";return}
  var y=window.scrollY,title="<div class=pgp-ui><h2>🧭 ផែនការ និងកំណត់ត្រាគន្លងអាជីពគ្រូបង្រៀន</h2>";
  if(isLeadTab()){b.innerHTML=title+tabBar()+"<div></div></div>";PGPL.mount(b.firstChild.lastChild,S.tab);window.scrollTo(0,y);return}
  b.innerHTML=title+"<p class=note>🛡️ ឯកជនសម្រាប់ Admin · រក្សាទុកក្នុង Cloud របស់អ្នកតែប៉ុណ្ណោះ</p>"+
    (S.err?"<div class=pgp-err role=alert>⚠️ "+h(S.err)+"</div>":"")+
    "<div class=pgp-tools><label>ឆ្នាំសិក្សា <select data-year>"+years().map(function(v){return"<option value="+v+(v===S.y?" selected":"")+">"+yearLabel(v)+(S.cloud[v]?" ✓":"")+"</option>"}).join("")+"</select></label>"+
    "<button type=button class=primary id=pgpSave data-a=save>💾 រក្សាទុក</button><button type=button data-a=dup>📄 ចម្លងសម្រាប់ឆ្នាំថ្មី</button>"+
    "<button type=button data-a=prPlan>🖨️ ផែនការ</button><button type=button data-a=prLog>🖨️ កំណត់ត្រា</button>"+
    "<span id=pgpSt></span></div>"+
    "<div class=pgp-tools><button type=button data-a=reload>↻ ទាញពី Cloud</button><button type=button data-a=exp>⬇️ Export</button><button type=button data-a=imp>⬆️ Import</button><button type=button class=danger data-a=del>🗑️ លុបឆ្នាំនេះ</button><input type=file accept='.json,application/json' data-file hidden></div>"+
    tabBar()+
    infoE()+(S.tab==="plan"?planE():logE())+"</div>";
  window.scrollTo(0,y);
  paintStatus();
  if(S.tab==="log")fit();
}
function setPath(path,v){var a=path.split("."),o=S.d;for(var i=0;i<a.length-1;i++)o=o[a[i]];o[a[a.length-1]]=v}
function touch(){
  S.dirty=true;paintStatus();
  clearTimeout(S.t);S.t=setTimeout(draftSet,400);
}
var fitT=null;
function fitSoon(){clearTimeout(fitT);fitT=setTimeout(function(){if(S.tab==="log")fit()},700)}
/* វាស់ភ្លាម ហើយវាស់ម្ដងទៀតពេល QR រួច (QR ធ្វើឱ្យប្លុកខ្ពស់ជាង) */
function fit(){fitNotes();var w=prepQR();if(w)w.then(function(){if(S.tab==="log"&&el().querySelector("[data-fit]"))fitNotes()})}

/* ---------- បោះពុម្ព ---------- */
function qrCache(){return S.qr||(S.qr={})}
function logUrls(){var u=[];S.d.goals.forEach(function(g){S.d.log[g.id].forEach(function(e){var x=okLink(e.url);if(x&&u.indexOf(x)<0)u.push(x)})});return u}
function prepQR(){
  var m=qrCache(),need=logUrls().filter(function(u){return!(u in m)});
  if(!need.length||typeof lpQData!=="function")return null;
  return Promise.all(need.map(function(u){
    return Promise.race([lpQData(u),new Promise(function(ok){setTimeout(function(){ok("")},6000)})]).then(function(q){
      if(q)m[u]=q;else if(typeof lpQC!=="undefined")delete lpQC[u];
    });
  }));
}
/* ផ្ទុក និង decode ឡូហ្គោទុកមុន · បរាជ័យ/យឺត → អាចព្យាយាមម្ដងទៀត */
var LOGO_URL="logo-moeys.jpg",logoData="",logoP=null;
function prepLogo(){
  if(logoData)return null;
  if(logoP)return logoP;
  var load=fetch(LOGO_URL).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.blob()}).then(function(b){
    return new Promise(function(ok,no){var f=new FileReader();f.onload=function(){ok(String(f.result).replace(/^data:[^;,]*/,"data:image/jpeg"))};f.onerror=no;f.readAsDataURL(b)});
  }).then(function(u){return new Promise(function(ok,no){var im=new Image();im.onload=function(){logoData=u;S.logo=im;ok()};im.onerror=no;im.src=u})});
  return logoP=Promise.race([load,new Promise(function(ok){setTimeout(ok,8000)})]).catch(function(e){console.error("pgp logo",e)}).then(function(){logoP=null});
}
function popt(){
  var sig=root.SCHX?safeSrc(SCHX.getSig(me())):"";
  return{logo:logoData,sig:sig,qr:qrCache(),lunar:root.KhCal?function(y,m,d){return KhCal.fmt(y,m,d)}:null};
}
/* វាស់កម្ពស់ក្នុងប្រអប់ក្រៅអេក្រង់ (ទទឹងផ្ទៃសរសេរ A4) រួចចែកសន្លឹក */
/* Chrome/Edge ស្គាល់ @page pgp (ផ្ទៃ 264mm) → ស៊ុមខ្ពស់ពេញទំព័រ · Safari/ផ្សេងៗ (≈255mm) → ស៊ុម 250mm */
function tallPage(){return/Chrome\//.test((root.navigator||{}).userAgent||"")}
/* កាត់ប្លុកអត្ថបទ ត្រង់ព្រំដែនពាក្យ ឲ្យផ្នែកទី១ ល្មមកន្លែងសល់ (rem) · ផ្នែកនីមួយៗយ៉ាងតិច ២ បន្ទាត់ · ក្បាលសំណួរ/ចំណងជើង មិនកាត់ */
var CUT_IN=".pgp-p,.pgp-li,.pgp-st",NO_CUT=".pgp-top,.pgp-st3,.pgp-goal,.pgp-skills,.pgp-sign";
function splitter(cls,lv){
  return function(html,rem){
    var w=document.createElement("div");
    w.className="pgp-measure pgp-mplan";
    w.innerHTML="<div class='pgp-doc "+cls+"'><div class='"+lv+"'><div class=pgp-m></div></div></div>";
    document.body.appendChild(w);
    var m=w.querySelector(".pgp-m");
    try{
      m.innerHTML=typeof khSeg==="function"?khSeg(html):html;
      if(m.querySelector(NO_CUT))return null;
      var src=m.innerHTML,texts=function(){var tw=document.createTreeWalker(m,4),a=[],n;while((n=tw.nextNode()))a.push(n);return a};
      var cuts=[];
      texts().forEach(function(n,i){
        if(!n.parentNode.closest(CUT_IN)||n.parentNode.tagName==="B")return;
        var v=n.nodeValue;if(i)cuts.push([i,0]);
        for(var k=1;k<v.length;k++)if(/[ \u200B]/.test(v.charAt(k-1)))cuts.push([i,k]);
      });
      /* part(c,first) = HTML ផ្នែកមុន/ក្រោយចំណុចកាត់ + កម្ពស់ + ចំនួនបន្ទាត់នៃធាតុដែលត្រូវកាត់ */
      var part=function(c,first){
        m.innerHTML=src;
        var n=texts()[c[0]],host=n.parentNode.closest(CUT_IN),r=document.createRange();
        if(first){r.setStart(n,c[1]);r.setEnd(m,m.childNodes.length)}else{r.setStart(m,0);r.setEnd(n,c[1])}
        r.deleteContents();
        if(!first)host.classList.add("pgp-cont");
        var lh=parseFloat(getComputedStyle(host).lineHeight)||20;
        return{html:m.innerHTML,h:m.getBoundingClientRect().height,lines:Math.round(host.getBoundingClientRect().height/lh),lh:lh};
      };
      for(var guard=0;guard<4;guard++){
        var lo=0,hi=cuts.length-1,best=-1;
        while(lo<=hi){var mid=(lo+hi)>>1;if(part(cuts[mid],true).h<=rem){best=mid;lo=mid+1}else hi=mid-1}
        if(best<0)return null;
        var A=part(cuts[best],true),B=part(cuts[best],false);
        if(A.lines<2)return null;
        if(B.lines>=2)return[[A.html,A.h],[B.html,B.h]];
        rem=A.h-A.lh/2;   /* ផ្នែកក្រោយសល់តែ ១ បន្ទាត់ → បន្ថយផ្នែកមុន ១ បន្ទាត់ */
      }
      return null;
    }finally{w.remove()}
  };
}
function measure(list,mm,cls,lv,air,room){
  var w=document.createElement("div");
  w.className="pgp-measure"+(cls?" pgp-mplan":"");
  var seg=function(x){var s=typeof khSeg==="function"?khSeg(x):x;return"<div class=pgp-m>"+s+"</div>"};
  w.innerHTML="<div class='pgp-doc "+(cls||"")+"'><div class='"+(lv||"")+(room?" pgp-roomy":"")+"'"+(air?" style='--pgp-air:"+air+"mm'":room?" style='--pgp-room:"+room+"'":"")+">"+list.map(seg).join("")+"<div class=pgp-mm style='height:"+mm+"mm'></div></div></div>";
  document.body.appendChild(w);
  var hs=[].map.call(w.querySelectorAll(".pgp-m"),function(x){return x.getBoundingClientRect().height});
  var H=w.querySelector(".pgp-mm").getBoundingClientRect().height;w.remove();
  return{hs:hs,H:H-18};
}
function layoutGoal(i,opt){
  var P=logParts(S.d,S.y,i,opt),M=measure([P.head,P.cont,P.tail].concat(P.entries),LOG_MM);
  return{parts:P,pages:paginate(M.H,M.hs[0],M.hs[1],M.hs.slice(3),M.hs[2]).pages};
}
function layoutPlan(opt){
  var P=planParts(S.d,S.y,opt),tall=tallPage(),mm=tall?PLAN_TALL_MM:PLAN_MM,doc="pgp-plan"+(tall?" pgp-tall":"");
  var L=P.groups.map(function(g,n){
    var tail=n===1;
    return fitLevel(PLAN_PAGES[n],function(lv){
      var M=measure(tail?g.concat(P.tail):g,mm,doc,lv);
      var F=fill(M.H,g,tail?M.hs.slice(0,-1):M.hs,splitter(doc,lv));
      var pages=paginate(M.H,0,0,F.hs,tail?M.hs[M.hs.length-1]:0).pages;
      if(!tail)pages=breakBeforeGoal(pages,F.list,F.hs,M.H);
      pages.list=F.list;pages.hs=F.hs;pages.H=M.H;return pages;
    });
  });
  spread(L[0],mm,doc);
  widen(L[0],mm,doc);
  return L;
}
/* ពង្រីកចន្លោះលើសន្លឹកចុងក្រោយនៃផ្នែកទី១ (គោលដៅ · មាត្រ ០–១០ · ផែនការ) ពីកន្លែងដែលនៅសល់ */
function spread(p,mm,doc){
  var ids=p[p.length-1],list=ids.map(function(i){return p.list[i]});
  if(!/class='?pgp-(goal|skills)\b/.test(list.join("")))return;
  var sum=function(a){return a.reduce(function(s,x){return s+x},0)},used=sum(ids.map(function(i){return p.hs[i]}));
  var air=airFor(p.H-used,sum(measure(list,mm,doc,p.lv,1).hs)-used);
  if(air)p.air=air;
}
function fitNotes(){
  if(!S.d)return;var opt=popt();
  [].forEach.call(el().querySelectorAll("[data-fit]"),function(p){
    var n=layoutGoal(+p.dataset.fit,opt).pages.length;
    p.textContent=n>1?"⚠️ គោលដៅនេះនឹងបោះពុម្ព "+kh(n)+" ទំព័រ (ទំព័របន្តមានសញ្ញា «(ត)»)":"📄 ល្មម ១ ទំព័រ A4";
  });
}
function logHtml(){var opt=popt();return"<div class='pgp-doc pgp-log'>"+S.d.goals.map(function(g,i){var L=layoutGoal(i,opt);return logGoalHtml(L.parts,L.pages)}).join("")+"</div>"}
/* ពង្រីកតារាងភាពខ្លាំង និងកថាខណ្ឌក្រោមវា ឲ្យពេញកន្លែងសល់ (មិនរុញប្លុកណាទៅទំព័របន្ទាប់) */
function widen(p,mm,doc){
  p.forEach(function(ids,n){
    var list=ids.map(function(i){return p.list[i]});
    if(list.join("").indexOf("pgp-st3")<0)return;
    var k=roomFor(function(k){return measure([list.join("")],mm,doc,p.lv,0,k).hs[0]<=p.H});   /* វាស់ជាប្លុកតែមួយ ឲ្យ margin រួមគ្នាដូចលើសន្លឹកពិត */
    if(k){p.room=k;p.roomAt=n}
  });
}
function print(kind){
  draftSet();
  var go=function(){
    if(!logoData&&!confirm("⚠️ មិនអាចផ្ទុកឡូហ្គោក្រសួងបានទេ (សូមពិនិត្យអ៊ីនធឺណិត)\n\nOK = បោះពុម្ពដោយគ្មានឡូហ្គោ"))return;
    var o=popt();o.tall=tallPage();realPrint(kind==="plan"?planHtml(S.d,S.y,o,layoutPlan(o)):logHtml());
  };
  var w=[prepLogo(),kind==="log"?prepQR():null].filter(Boolean);
  if(w.length)notify("⏳ កំពុងរៀបចំឯកសារបោះពុម្ព…");
  if(document.fonts&&!(typeof FONTS_READY!=="undefined"&&FONTS_READY)&&root.SCHX)w.push(SCHX.fontsOk());
  if(w.length)Promise.all(w).then(go);else go();   /* Safari៖ បើ print មិនបើក សូមចុចម្ដងទៀត (រួចរាល់ហើយ) */
}

/* ---------- Cloud ---------- */
function write(y,d,base,force){
  var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});
  var j=JSON.stringify(d);
  if(j.length>SIZE_MAX)return Promise.reject({code:"too-large",message:"ទិន្នន័យធំពេក សូមកាត់អត្ថបទ ឬកំណត់ត្រាខ្លះ"});
  var ref=f.doc(root.db,"pgp",me()+"_"+y);
  return f.runTransaction(root.db,function(tx){
    return tx.get(ref).then(function(sn){
      var cur=sn.exists()?sn.data().r|0:0;
      if(!force&&cur!==base)throw{pgpConflict:true,r:cur};
      var doc={r:cur+1,j:j,u:new Date().toISOString()};
      if(sn.exists())tx.update(ref,doc);else{doc.o=me();doc.y=y;tx.set(ref,doc)}
      return cur+1;
    });
  }).then(function(r){S.cloud[y]={r:r,data:clean(JSON.parse(j))};return r});
}
function save(force){
  if(S.saving||!S.d)return;
  var y=S.y,sent=JSON.stringify(S.d),base=S.r,c=S.cloud[y];
  if(!force&&c&&c.r===base&&JSON.stringify(clean(S.d))===JSON.stringify(clean(c.data))){   /* ដូចកំណែក្នុង Cloud → មិនសរសេរ */
    S.dirty=false;S.err="";draftDone(y);notify("គ្មានការកែប្រែ · មិនចាំបាច់រក្សាទុក");saved(y);return}
  S.saving=true;paintStatus();
  write(y,S.d,base,force).then(function(r){
    S.saving=false;S.err="";
    if(S.y===y){S.r=r;if(JSON.stringify(S.d)===sent){S.dirty=false;draftDone(y)}else draftSet()}
    else{var dr=draftGet(y);if(dr&&JSON.stringify(dr.d)===sent)draftDel(y)}
    notify("✅ បានរក្សាទុកក្នុង Cloud");saved(y);
  },function(e){
    S.saving=false;paintStatus();draftSet();
    if(e&&e.pgpConflict){
      if(confirm("ឆ្នាំនេះត្រូវបានរក្សាទុកពីឧបករណ៍ ឬ Tab ផ្សេង។\n\nOK = សរសេរជាន់ដោយទិន្នន័យលើអេក្រង់\nCancel = កុំរក្សាទុក (អត្ថបទរបស់អ្នកនៅដដែល · ចុច «↻ ទាញពី Cloud» ដើម្បីមើលកំណែថ្មី)"))save(true);
      return;
    }
    console.error("pgp save",e&&e.code);alert("មិនបានរក្សាទុកទេ (សេចក្ដីព្រាងនៅដដែល)\n\n"+(e&&e.code==="too-large"?e.message:errText(e,true)));
  });
}
/* ក្រោយរក្សាទុក៖ កែតែស្ថានភាព (មិនគូរផ្ទាំងឡើងវិញ → មិនបាត់ cursor) */
function saved(y){
  var b=el(),o=b.querySelector("[data-year] option[value='"+y+"']"),er=b.querySelector(".pgp-err");
  if(o&&o.textContent.indexOf("✓")<0)o.textContent+=" ✓";
  if(er)er.remove();paintStatus();
}
function duplicate(){
  var src=S.d,t=prompt("ចម្លងទៅឆ្នាំសិក្សាណា? (វាយឆ្នាំចាប់ផ្ដើម)",String(+S.y+1));
  if(t===null)return;
  t=t.trim().replace(/[០-៩]/g,function(c){return"០១២៣៤៥៦៧៨៩".indexOf(c)});
  if(!okYear(t)||t===S.y){alert("សូមវាយឆ្នាំ ៤ ខ្ទង់ ដែលខុសពីឆ្នាំបច្ចុប្បន្ន (ឧ. 2027)");return}
  if(S.cloud[t]||draftGet(t)){alert("ឆ្នាំ "+yearLabel(t)+" មានទិន្នន័យរួចហើយ · មិនសរសេរជាន់ទេ");return}
  var d=dup(src);
  write(t,d,0,false).then(function(){notify("✅ បានចម្លងទៅឆ្នាំ "+yearLabel(t));openYear(t)},function(e){
    if(e&&e.pgpConflict){alert("ឆ្នាំ "+yearLabel(t)+" មានក្នុង Cloud រួចហើយ · មិនសរសេរជាន់ទេ · សូមចុច «↻ ទាញពី Cloud»");return}
    alert("មិនអាចចម្លងបានទេ\n\n"+errText(e));
  });
}
function reload(){
  if(S.dirty&&!confirm("បោះបង់ការកែដែលមិនទាន់រក្សាទុកនៃឆ្នាំ "+yearLabel(S.y)+" ហើយទាញពី Cloud?"))return;
  clearTimeout(S.t);draftDel(S.y);S.dirty=false;S.d=null;load();
}
function removeYear(){
  var y=S.y;
  if(!confirm("លុបផែនការ និងកំណត់ត្រាឆ្នាំ "+yearLabel(y)+" ជាអចិន្ត្រៃយ៍?\n\nសូម ⬇️ Export ជាមុន"))return;
  var f=F(),p=S.cloud[y]?f.deleteDoc(f.doc(root.db,"pgp",me()+"_"+y)):Promise.resolve();
  p.then(function(){delete S.cloud[y];clearTimeout(S.t);draftDel(y);S.dirty=false;S.d=null;S.y="";openYear(Object.keys(S.cloud).sort().pop()||nowY());notify("🗑️ បានលុប")},function(e){alert("មិនអាចលុបបានទេ\n\n"+errText(e))});
}
function doExport(){
  draftSet();
  var docs={};Object.keys(S.cloud).forEach(function(y){docs[y]=S.cloud[y].data});
  draftYears().forEach(function(y){var d=draftGet(y);if(d)docs[y]=clean(d.d)});
  if(S.dirty)docs[S.y]=S.d;
  if(!Object.keys(docs).length)docs[S.y]=S.d;
  var d=new Date(),z=function(x){return("0"+x).slice(-2)};
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(exportObj(me(),docs,d.toISOString()),null,2)],{type:"application/json"}));
  a.download="rean-pgp-backup-"+d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())+".json";document.body.appendChild(a);a.click();a.remove();
  notify("⬇️ Export "+kh(Object.keys(docs).length)+" ឆ្នាំ · ឯកសារនេះមានទិន្នន័យផ្ទាល់ខ្លួន សូមរក្សាទុកឱ្យមានសុវត្ថិភាព");
}
function doImport(file){
  var rd=new FileReader();
  rd.onload=function(){
    var r=null;try{r=parseImport(JSON.parse(rd.result),me())}catch(e){}
    if(!r){alert("ឯកសារមិនត្រឹមត្រូវ (ត្រូវជាឯកសារ Export ផ្ទាំងនេះ ឬ Backup ពេញលេញ)");return}
    if(!r.list.length){alert("រកមិនឃើញផែនការរបស់ "+me()+" ក្នុងឯកសារនេះទេ");return}
    var msg="នាំចូល "+kh(r.list.length)+" ឆ្នាំ៖\n"+r.list.map(function(x){return"• "+yearLabel(x.y)+(S.cloud[x.y]||draftGet(x.y)?" (⚠️ សរសេរជាន់ទិន្នន័យដែលមាន)":" (ថ្មី)")}).join("\n")+
      (r.from&&r.from!==me()?"\n\n⚠️ ឯកសារនេះ Export ពីគណនី "+r.from:"")+"\n\nបន្ត?";
    if(!confirm(msg))return;
    var done=0;
    r.list.reduce(function(p,x){return p.then(function(){return write(x.y,x.data,0,true).then(function(){done++;draftDel(x.y)})})},Promise.resolve()).then(function(){
      clearTimeout(S.t);S.dirty=false;S.d=null;S.y="";openYear(r.list[r.list.length-1].y);notify("✅ បាននាំចូល "+kh(done)+" ឆ្នាំ");
    },function(e){alert("នាំចូលបាន "+kh(done)+"/"+kh(r.list.length)+" ឆ្នាំ\n\n"+errText(e))});
  };
  rd.readAsText(file);
}

/* ---------- ព្រឹត្តិការណ៍ ---------- */
function onInput(e){
  var t=e.target,k=t.dataset&&t.dataset.k;if(!k||!S.d)return;
  setPath(k,t.value);touch();
  if(/\.url$/.test(k)){var n=el().querySelector("[data-ln='"+k+"']");if(n)n.innerHTML=linkNote(t.value)}
  if(/^(log|goals|info)\./.test(k))fitSoon();
}
function onChange(e){
  var t=e.target,d=S.d;if(!d)return;
  if(t.hasAttribute("data-year")){openYear(t.value);return}
  if(t.hasAttribute("data-file")){if(t.files[0])doImport(t.files[0]);t.value="";return}
  if(t.dataset.k)return onInput(e);
  if(t.dataset.str){d.strengths=STR_ID.filter(function(k){return k===t.dataset.str?t.checked:d.strengths.indexOf(k)>=0});touch();return}
  if(t.dataset.skl){
    if(t.checked&&d.skills.length>=SKL_MAX){t.checked=false;notify("ជ្រើសបានត្រឹមតែ ៣ ប៉ុណ្ណោះ · សូមដកមួយចេញជាមុន");return}
    d.skills=SKL_ID.filter(function(k){return k===t.dataset.skl?t.checked:d.skills.indexOf(k)>=0});
    var n=document.getElementById("pgpSkN");if(n)n.textContent="បានជ្រើស "+kh(d.skills.length)+"/៣";touch();return}
  if(t.hasAttribute("data-sig")){d.sign.showSig=t.checked;touch();fitSoon()}
}
function onClick(e){
  var b=e.target.closest("button");if(!b||!el().contains(b)||!S.d)return;
  var x=b.dataset;
  if(x.tab){S.tab=x.tab;paint();return}
  if(x.sc){var v=+x.v,a=x.sc.split("."),o=S.d;for(var i=0;i<a.length-1;i++)o=o[a[i]];o[a[a.length-1]]=o[a[a.length-1]]===v?null:v;touch();paint();return}
  if(x.add){if(S.d.log[x.add].length<LOG_MAX){S.d.log[x.add].push(entry());touch();paint()}return}
  if(x.del){var p=x.del.split(":"),L=S.d.log[p[0]];if(!entryEmpty(L[+p[1]])&&!confirm("លុបកំណត់ត្រានេះ?"))return;L.splice(+p[1],1);if(!L.length)L.push(entry());touch();paint();return}
  switch(x.a){
    case"save":save();break;
    case"dup":duplicate();break;
    case"prPlan":print("plan");break;
    case"prLog":print("log");break;
    case"reload":reload();break;
    case"exp":doExport();break;
    case"imp":el().querySelector("[data-file]").click();break;
    case"del":removeYear();break;
  }
}
if(root.document&&el()){
  var lw=prepLogo();if(lw)lw.then(function(){if(logoData&&S.d&&S.tab==="log")fitSoon()});
  el().addEventListener("input",onInput);el().addEventListener("change",onChange);el().addEventListener("click",onClick);
  document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&S.t)draftSet()});
  window.addEventListener("beforeunload",function(e){if(S.dirty&&adm()){draftSet();e.preventDefault();e.returnValue=""}});
}
root.renderPgp=render;
/* ចាកចេញ (script.js pgpLogoutOk) */
function discard(){clearTimeout(S.t);S.t=null;S.dirty=false;S.d=null}
root.PGP={dirty:function(){return !!S.dirty},discard:discard,_state:S,_logHtml:logHtml,_print:print};
})(typeof window!=="undefined"?window:this);
