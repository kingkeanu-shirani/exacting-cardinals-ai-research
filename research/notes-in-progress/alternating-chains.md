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

## [entry 3] RESOLUTION of entry 2: totally short chains do not exist (rho-descent). VERIFIED.
Setting/notation: T normal Steel-nice alternating chain on V; M_0=V, M_1=Ult(V,E_0), M_{n+1}=Ult(M_{n-1},E_n) (n>=1),
kappa_n<kappa_{n+1}<lambda_n<=kappa_{n+2}; rho_n := i_{E_n}(lambda_{n-1}) (n>=1). "step n short" :<=> lambda_{n+1} < rho_n.
L1 (agreement, = Claim A; proof rechecked): V_{lambda_{n-1}}^{M_{n-1}} = V_{lambda_{n-1}}^{M_n}; lambda_{n-1} inaccessible in both
   (regular in M_n because P(lambda_{n-1}) cap M_n = P(lambda_{n-1}) cap Ult(M_{n-1},E_{n-1}) subset M_{n-1});
   functions [kappa_n]^k -> V_{lambda_{n-1}} in either model are elements of the common V_{lambda_{n-1}};
   hence [a,f]^{M_{n-1}}_{E_n} = [a,f]^{M_n}_{E_n} for such f, rho_n is the same computed in M_{n-1} or M_n, and
   V_{rho_n}^{M_{n+1}} = V_{rho_n}^{Ult(M_n,E_n)} in M_n. Also: P(lambda_n) cap M_{n+1} subset M_n.
L2 (rho-descent): step n short ==> rho_{n+1} < rho_n.  Proof: rho_{n+1} = i^{M_{n+1}}_{E_{n+1}}(lambda_n) has M_{n+1}-cardinality
   <= lambda_{n+1} * lambda_n^{kappa_{n+1}} = lambda_{n+1} (internal ultrapower of M_{n+1}; lambda_n inaccessible in M_{n+1});
   rho_n is an inaccessible cardinal of M_{n+1} above lambda_{n+1}. So rho_{n+1} < (lambda_{n+1}^+)^{M_{n+1}} <= rho_n.
   Conversely step n long ==> rho_{n+1} > lambda_{n+1} >= rho_n. So rho_{n+1}<rho_n iff step n short.
   COROLLARY: infinitely many steps are long: lambda_{n+1} >= i_{E_n}(lambda_{n-1}) for infinitely many n. (holds for EVERY
   normal Steel-nice alternating chain, no wellfoundedness assumption.)
L3 (internal step): step n short ==> E_{n+1} in Ult(M_n,E_n) subset M_n, and M_{n+2}=Ult(M_n,E_{n+1}) is an internal ultrapower.
L5 (classical): internal omega-iterations of an omega-closed ZFC model by extenders with omega-closed ultrapowers are wellfounded
   (least bad ordinal; tail sequence lies in N_m by omega-closure).
THEOREM 6 (internal branch criterion): if all but finitely many EVEN steps are short then b (even branch) is wellfounded;
   if all but finitely many ODD steps are short then c is wellfounded. (By L2 not both.)
   So for such chains UBH says the other branch is illfounded -- NOT YET PROVED.

## [entry 4] SHIFT LEMMA and minimal-counterexample reflection (Woodin-style definability trick). VERIFIED modulo re-check.
B_n(T) :<=> for all k>=1: lambda_{n+2k} < i_{n,n+2k}(lambda_n)  (image of lambda_n along the branch through M_n stays above
 the lengths of the extenders E_{n+2k} chosen in M_{n+2k}). k=1 says step n+1 is short. Odd steps all short ==> B_0.
SHIFT LEMMA (n=0): if B_0(T) then T* := <E_{j+1}: j<omega> is in M_1 and M_1 |= "T* is a normal Steel-nice alternating chain
 on the universe"; models M*_j = M_{j+1} (j even), = P_{j+1} := Ult(M_1, E_1,E_3,..,E_j) (j odd), P_{2k} agrees with M_{2k}
 below i_{0,2k}(lambda_0) > lambda_{2k}. Even branch of T* = tail of c (limit M_c). Odd branch of T* has limit
 Ult(M_1,E_b), which embeds elementarily into i_b(M_1) subset M_b. So T counterexample ==> M_1 |= T* counterexample,
 with first critical point kappa_1 < lambda_0 < i_{0,1}(kappa_0).
THEOREM B: a counterexample chain whose first critical point is least among all counterexample chains FAILS B_0:
 there is k>=1 with lh(E_{2k}) >= i_{0,2k}(lh(E_0)). (Else M_1 |= "exists counterexample with first crit < i_{0,1}(kappa*)".)
THEOREM D (reduction): UBH for all normal Steel-nice alternating chains follows from UBH for those failing B_0.
General version: B_n(T) ==> M_{n+1} |= "<E_m: m>=n+1> is a counterexample chain" (wellfoundedness of the re-based branch
 uses P(lambda_n) cap M_{n+1} subset M_n and a hull of size lambda_n). kappa_0-minimal counterexamples satisfy:
 for every odd m, B_{m-1}(T) ==> i_{0,m}(kappa_0) <= kappa_m.
DEAD END: a class closed under the single shift must satisfy all B_n, i.e. all steps short: empty by L2.

# ===== RUN 3 (2026-12-02) : resumed from entries 1-4 above =====
## [entry 5] Re-verification of entries 2-4 and a HOLE found in the "dead end"
- Re-checked L1 (agreement), L2 (rho-descent), L3: correct as stated for SHORT steps (lambda_{n+1} < rho_n).
- HOLE: "step n long" (lambda_{n+1} >= rho_n) does NOT obviously imply "E_{n+1} not in M_n". Proved here:
  (i) lambda_{n+1} > rho_n ==> E_{n+1} not in M_n. [Else Ult(M_n,E_{n+1}) contains V_{rho_n+1}^{M_{n+1}}, which contains
      E' := i_{E_n}^{M_{n-1}}(E_{n-1}) (a subset of V_{rho_n}); in M_n, i := i_{E_n}|V_{lambda_{n-1}} is available and
      E_{n-1}|eta = i^{-1}(E'|i(eta)) for eta<lambda_{n-1}, so E_{n-1} in M_n: impossible (E_{n-1} not in Ult(M_{n-1},E_{n-1}),
      which has the same V_{lambda_{n-1}+1} as M_n).]
  (ii) BOUNDARY CASE lambda_{n+1} = rho_n = i_{E_n}(lambda_{n-1}): E_{n+1} in Ult(M_n,E_n) (subset of M_n) is NOT excluded by
      rho-descent. If E_{n+1} in N_n := Ult(M_n,E_n) is Steel-nice in N_n with length rho_n and crit in [lambda_{n-1},lambda_n),
      then (same V_{rho_n}, same functions) E_{n+1} in M_{n+1} and is Steel-nice in M_{n+1}; the step is INTERNAL.
  So define: step n INTERNAL :<=> E_{n+1} in M_n. Short ==> internal ==> lambda_{n+1} <= rho_n.
  A TOTALLY INTERNAL chain (all steps internal) would have both branches = internal linear iterations of V, M_1, hence both
  wellfounded: a counterexample to UBH-nn. Entry 3's "totally short chains do not exist" does not exclude totally internal
  chains with boundary steps. MUST RESOLVE: either prove they do not exist, or construct one (then hunt for the error).
- Mitchell-rank bookkeeping (o = rank in Mitchell order on Steel-nice extenders of a fixed length; G_u := the E_n-representing
  function of E_{n+1}): beta_n := o^{M_n}_{lambda_n}(E_n); boundary internal step gives beta_{n+1} < i_{E_n}^{M_n}(beta_{n-1})
  (NOT the tree map i_{n-1,n+1} = i_{E_n}^{M_{n-1}}), so no immediate descent.
