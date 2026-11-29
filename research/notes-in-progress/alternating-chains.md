# Route A5: alternating-chain case of UBH (first gap Q7) -- progress notes

Started 2026-11-29 (run 2 of this route). No notes file existed. partial/alternating-chains.txt from an
earlier interrupted run contains only a list of tool calls (reads of sc2019.txt at offsets 1755, 6620, 6975,
12940, 14225; cbh.txt; st.txt; uniq.txt) and no mathematics. So: fresh start.

Setting: T normal Steel-nice alternating chain on V, extenders E_n in M_n, crit kappa_n, lh lambda_n,
kappa_n < kappa_{n+1} < lambda_n <= kappa_{n+2}, delta = sup lambda_n; M_0 = M_1 = V (E_0 applied to V=M_0,
E_1 in M_1 = Ult(V,E_0) applied to M_0 = V, M_2 = Ult(M_0,E_1), M_{n+1} = Ult(M_{n-1}, E_n)).
Even branch b = {0,2,4,...}, odd branch c = {0,1,3,5,...}. Assume both M_b, M_c wellfounded.

## Log
- [start] Plan: (1) read Steel sc2019 (nice, Claim 4.27, UBH discussion), Neeman-Steel cbh, Sargsyan-Trang Lemma 4.3,
  earlier-round attack files on ubh-uniqueness / closure-strengthening / far-side-structure (allres/).
  (2) Work out exact closure and branch-type combinatorics for alternating chains.
  (3) Try: zipper/common-part argument with omega-closure of V; realizations; generic absoluteness.
