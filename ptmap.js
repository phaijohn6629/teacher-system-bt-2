/* ========================================================================
   🎯 ចំណុចរងក្នុងកម្មវិធីសិក្សា → ទម្រង់លំហាត់ (kd) · ប្រើដោយ practice.html (&p=) និង analysis.js
   គន្លឹះ "ថ្នាក់|មេរៀន" → {លេខចំណុចដូច CUR[g].W (ដូច q.pt ក្នុងធនាគារលំហាត់): {n:ឈ្មោះ, k:"kd …"}}
   ❗ លេខចំណុចនៅទីនេះ មិនដូច PTK ក្នុង exam.js ទេ (មេរៀន ១១ · ១២ · ២១ · ២២ · ៣១) · tests/analysis.js ពិនិត្យថា kd ទាំងពីរស៊ីគ្នា
   មេរៀនដែលគ្មានក្នុងតារាង → តំណបើកទាំងមេរៀន
   ======================================================================== */
(function(){
"use strict";
var T={
 "10|11":{
  1:{n:"សញ្ញាណពហុធា",k:"g10p_mono1 g10p_msim g10p_mmul g10p_mdiv"},
  2:{n:"ប្រមាណវិធីបូក និងដកលើពហុធា",k:"s10_deg b11_1 s10_add s10_sub_11 b11_2 b11_3 g10p_pterm g10p_pord g10p_pmul s10_diff_11 s10_sq s10_cube_11 s10_val3 s10_id s10_ident g10p_cube2 g10p_abc2 g10p_tri2 g10p_cubval g10p_calc"},
  3:{n:"ការដាក់ជាផលគុណកត្តា",k:"s10_fgcd s10_fq1 s10_fsq s10_fq2 s10_fcube g10p_fgcd2 g10p_fq3 g10p_fdc g10p_fgrp g10p_faux g10p_faux2 g10p_f2v2"}
 },
 "10|12":{
  1:{n:"ប្រមាណវិធីចែកពហុធា",k:"s10_mono b12_2 s10_lin_12 g10d_deg g10d_q1 g10d_q2 g10d_findp g10d_findp2 b12_1 s10_rem2 s10_rem3 s10_find s10_fac3 b12_3 s10_two_12 s10_kq s10_mn g10d_gcdm g10d_gcdf g10d_gcdex"},
  2:{n:"ប្រមាណវិធីលើប្រភាគសនិទាន",k:"s10_rdom s10_rsimp s10_rsimp2 g10d_rcd s10_radd g10d_rsame g10d_rsub s10_rdiv g10d_rmul g10d_rdiv2 g10d_rcomp g10d_rcomp2"}
 },
 "10|21":{
  1:{n:"សំណើ/បកាសន៍ និងតម្លៃភាពពិត",k:"s10_count s10_quant s10_exist"},
  2:{n:"ឈ្នាប់តក្កវិទ្យា",k:"b21_1 b21_3 s10_neg s10_or2 s10_and3 s10_dem g10l_dneg g10l_dmand g10l_tt b21_2 s10_contra g10l_conv g10l_imp3 s10_eqv g10l_iff g10l_nsc"},
  3:{n:"ប្រភេទសម្រាយបញ្ជាក់",k:"g10l_pdir g10l_pcp g10l_pcon g10l_pbic g10l_pcex"}
 },
 "10|22":{
  1:{n:"សញ្ញាណសំណុំ (ដ្យាក្រាមវិន · សំណុំទទេ)",k:"set10_pw set10_pwr g10s_emp g10s_inf g10s_eq s10_subs s10_comp_22 g10s_psub g10s_comp b22_2"},
  2:{n:"ប្រមាណវិធីលើសំណុំ",k:"set10_cm set10_ops s10_union s10_inter b22_1 s10_inters s10_diff_22 g10s_disj set10_ie b22_3 s10_only s10_atl set10_3v s10_three"},
  3:{n:"លក្ខណៈនៃប្រមាណវិធីលើសំណុំ",k:"set10_dm g10s_dm2 g10s_dist g10s_assoc"}
 },
 "10|23":{
  1:{n:"ចំនួនពិត",k:"g10n_abs1 abs10_val g10n_sq g10n_cls g10n_zc g10n_cond g10n_abeq abs10_eq"},
  2:{n:"កន្សោមរ៉ាឌីកាល់",k:"g10n_sx g10n_sx2 g10n_cmpr g10n_rt1 g10n_rt2 g10n_exp1 g10n_sqb g10n_rat1 g10n_rat2 s10_mulr s10_conj s10_nest g10n_nm g10n_nest3"},
  3:{n:"ប្រព័ន្ធរបាប់",k:"g10n_nm10 g10n_ex10 g10n_exp4 g10n_b2d g10n_d2b g10n_add2 g10n_sub2"}
 },
 "10|31":{
  1:{n:"ចំនួនកុំផ្លិច",k:"g10q_i g10q_sq g10q_eqc g10q_cadd g10q_cmul g10q_conj g10q_cdiv"},
  2:{n:"សមីការដឺក្រេទី២មានមួយអញ្ញាត",k:"s10_fac s10_root s10_pure b31_1 g10q_pure2 g10q_sqc"},
  3:{n:"រូបមន្តសមីការដឺក្រេទី២ (ឌីសគ្រីមីណង់ · ឫសឌុប)",k:"s10_formula b31_2 s10_nroots s10_m g10q_cr g10q_dp"},
  4:{n:"ទំនាក់ទំនងរវាងឫសនិងមេគុណ",k:"b31_3 s10_build s10_sym g10q_sp g10q_ss g10q_abc0 g10q_fact"},
  5:{n:"អនុវត្តសមីការដឺក្រេទី២មានមួយអញ្ញាត",k:"s10_word g10q_cons g10q_garden g10q_ball"}
 },
 "10|32":{
  1:{n:"សមីការអសនិទាន",k:"b32_1 s10_sq2 s10_sqa b32_3 s10_sqx g10h_neg g10h_fake g10h_sum2 g10h_diff2 g10h_diag"},
  2:{n:"សមីការដឺក្រេលំដាប់ខ្ពស់ងាយ",k:"s10_cube_32 s10_bq s10_xk s10_bi2 b32_2 s10_trin g10h_cx3 g10h_cnt4 g10h_zero"},
  3:{n:"ទ្រឹស្តីបទសំណល់ និងទ្រឹស្តីបទផលគុណកត្តា",k:"g10h_rem g10h_remlin g10h_fk g10h_fk2 g10h_rem2 g10h_remv"},
  4:{n:"ការដោះស្រាយសមីការដឺក្រេលំដាប់ខ្ពស់ដោយប្រើទ្រឹស្តីបទផលគុណកត្តា",k:"s10_ab_32 g10h_deg3 g10h_dbl g10h_x4 g10h_deg4"},
  5:{n:"ការអនុវត្តសមីការដឺក្រេលំដាប់ខ្ពស់",k:"g10h_cpx g10h_box g10h_cub"}
 },
 "10|33":{
  1:{n:"ប្រព័ន្ធសមីការដឺក្រេទី១មានបីអញ្ញាត",k:"b33_1 s10_sub_33 s10_sd s10_ratio s10_det b33_3 s10_age s10_3var s10_param s10_mixs g10sys_pair g10sys_inf g10sys_elim g10sys_none g10sys_apos"},
  2:{n:"ប្រព័ន្ធសមីការដឺក្រេទី១ និងដឺក្រេទី២",k:"b33_2 s10_nl g10sys_sq g10sys_lin2 g10sys_diff g10sys_prodsq g10sys_field g10sys_tri g10sys_tria"}
 },
 "10|34":{
  1:{n:"វិសមភាព",k:"g10i_bound g10i_cnt"},
  2:{n:"វិសមីការដឺក្រេទី១មានមួយអញ្ញាត",k:"b34_1 s10_two_34 s10_int_34 g10i_sgn g10i_cnt1"},
  3:{n:"ប្រព័ន្ធវិសមីការដឺក្រេទី១មានមួយអញ្ញាត",k:"b34_3 s10_sys2 s10_abs g10i_sysint g10i_abseq g10i_abslt g10i_absgt g10i_abscnt"},
  4:{n:"វិសមីការដឺក្រេទី២មានមួយអញ្ញាត",k:"b34_2 s10_sign s10_q2 s10_rq s10_cntq s10_mint g10i_d0 g10i_dneg g10i_frac g10i_cub g10i_mall g10i_mpos"},
  5:{n:"ការបង្ហាញវិសមភាព",k:"g10i_min g10i_cs"},
  6:{n:"មធ្យមនព្វន្ត និងមធ្យមធរណីមាត្រ (AM-GM)",k:"g10i_amgm g10i_amgm2 g10i_pmax g10i_rect"}
 }
};
function get(g,ls,p){var m=T[(+g)+"|"+(+ls)];return(m&&m[+p])||null}
/* → {kd:1,…} | null */
function set(g,ls,p){var o=get(g,ls,p);if(!o)return null;var r={};o.k.split(" ").forEach(function(k){r[k]=1});return r}
window.PTMAP={T:T,get:get,set:set};
})();
