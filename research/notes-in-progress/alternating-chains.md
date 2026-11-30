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

## [entry 1] Sources read so far
- sc2019.txt Def 2.33 (nice: lh(E) < lambda(E)=i_E(crit), lh(E) inaccessible non-measurable, V_lh(E) subset Ult), 2.34 (normal),
  sect 4.3 (Lemma 4.25, Claims 4.26/4.27, Woodin 4.30/4.31, discussion of N-S and Woodin stack examples).
- cbh.txt (Neeman-Steel) fully. Key: Prop 2.6 (countably closed F: wellfoundedness of a branch of T on V_delta same over V and Ult(V,F)).
- uniq.txt Thm 3.4 (Woodin: least alpha with j0(alpha) != j1(alpha) is definable => contradiction), Thm 3.5.
- allres/..attack_ubh-uniqueness.json (Round 1 S1..S12).

## [entry 2] IDEA UNDER TEST (potentially decisive; MUST be re-verified, treat with suspicion)
"Short chains are internal". Notation rho_n := i_{E_n}(lambda_{n-1}) (n>=1).
Claim A. In a normal Steel-nice alternating chain, V_{rho_n}^{M_{n+1}} = i_{E_n}^{M_n}(V_{lambda_{n-1}}^{M_n}) is an ELEMENT of M_n.
 Proof: M_{n+1} = Ult(M_{n-1},E_n), crit kappa_n < lambda_{n-1}, V_{lambda_{n-1}}^{M_{n-1}} = V_{lambda_{n-1}}^{M_n},
 lambda_{n-1} regular in both M_{n-1} and M_n, so the functions [kappa_n]^k -> V_{lambda_{n-1}} in M_{n-1} and in M_n are the
 same (all are elements of the common V_{lambda_{n-1}}); so i_{E_n}^{M_{n-1}}(V_{lambda_{n-1}}) and i_{E_n}^{M_n}(V_{lambda_{n-1}})
 are isomorphic transitive sets, hence equal; the latter is computed inside M_n because E_n in M_n.
Claim B. If lambda_{n+1}+2 <= rho_n then E_{n+1} in M_n, so M_{n+2} = Ult(M_n,E_{n+1}) is an INTERNAL ultrapower of M_n.
Claim C. If this holds for all n>=1 ("short chain") then both branches are internal linear omega-iterations of V by
 extenders with omega-closed ultrapowers, hence wellfounded (classical least-bad-ordinal argument; tail sequence is in M_n
 by omega-closure).
 ==> a short normal Steel-nice alternating chain would REFUTE nice-UBH. Since Steel proves nice-UBH in mouse-pair models
 with Woodin cardinals (sc2019 Thm 7.18?), either short chains provably do not exist (find the obstruction!), or there is an
 error in A-C, or the mice result has hypotheses excluding this. CHECK NEXT.
