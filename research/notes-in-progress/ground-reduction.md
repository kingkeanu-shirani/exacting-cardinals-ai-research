# Route B8: reduction to canonical grounds -- progress notes

(Started fresh 2026-11-29; notes dir was empty, so no earlier notes for this route existed.
 Existing downloads from an earlier interrupted run: B8_grounds/goldberg_usuba.txt, B8_grounds/usuba_ext.txt,
 B5_uniqueness/uniq.txt.)

## Log
- [start] Plan: (1) read LP1 Thm 1.6, Goldberg notes Thm 3.7/3.8, uniq.txt Prop 4.11/Thm 4.14/4.15, usuba_ext, goldberg_usuba.
  (2) determine what survives in N=HCD and the mantle. (3) aim for a theorem "Con(CONF) -> Con(CONF + Phi)" or "CONF + Phi inconsistent".

## Sources read so far (primary text)
- L5 CoverExact.txt (all). L3 LP1: Thm 1.6 statement+proof (sec.5), Lemma 2.11, Prop 2.16-2.18, Thm 2.19-2.22, Lemma 4.1.
- B5_uniqueness/uniq.txt (Goldberg, Uniqueness of elementary embeddings): sec 3 (Thm 3.4,3.5,3.7), sec 4.1-4.2 (Prop 4.1-4.2, Thm 4.3,
  Lemma 4.4, Thm 4.5 Kunen, Cor 4.6, Prop 4.7, Thm 4.8-4.14, Lemma 4.16, Thm 4.19), sec 5.2 (Thm 5.8, Cor 5.10-5.11, Thm 5.12-5.20 Weak UA).
- B8_grounds/usuba_ext.txt (Usuba, Extendible cardinals and the mantle) all; B8_grounds/goldberg_usuba.txt (Goldberg, Usuba's extendible cardinal) all.

## Verified facts (from the primary texts) -- setting CONF: delta extendible < lambda exacting, N = HCD(delta) = HCD
F1 (uniq Thm 4.3, 4.9, 4.10, 4.13, 4.14) N |= ZFC; N is a ground of V by a poset of size <= 2^{2^delta}; N has the delta-cover and
   delta-approximation properties; N is a weak extender model for the supercompactness of delta (so delta is supercompact in N);
   every U in UF_delta(Ord) has U cap N in N. Prop 4.7: if V_delta subseteq CD(delta)_x then V = HCD(delta)_x.
F2 (LP1 Thm 1.6(1)(a), proof read: stationary tower; statement is "if P in H(lambda) forces lambda exacting and cf(lambda)=omega then lambda exacting")
   + U1 (re-verified by me: argument with normal cofinal c, j(c) agreeing on a club of rho gives fixed points of j below lambda)
   ==> lambda is exacting in N and cf^N(lambda)=omega. Same for every ground W of V by a poset in H(lambda) that is definable from a parameter in V_lambda.
F3 (Usuba) mantle M = delta-mantle is a ground. (Goldberg-Usuba Prop 2.2) delta is extendible OVER a ground W iff W is a delta-ground.
   Goldberg's Thm 3.1 model: V[G], G for Easton product of Add(lambda_eta^+,1), eta<delta: delta extendible in V[G], V not a delta-ground.
   So the restriction of extendibility embeddings does NOT witness extendibility of delta in N or in the mantle when these are not delta-grounds.
F4 (uniq Thm 5.8-5.16) Weak UA + extendible kappa ==> every kappa-complete ultrafilter on an ordinal is OD ==> HCD = HOD ==> V generic ext of HOD.
   Hence CONF + Weak UA is inconsistent (given R4/R12(d)); this is in the literature implicitly.

## Dead ends / observations
D1 HCD(delta) is NOT idempotent in general: W |= GA + V=HOD + delta supercompact, c Cohen real over W, h generic for the homogeneous
   coding forcing R_c (GCH pattern at aleph_{n+1} iff n in c). Then HCD(delta)^{W[c][h]} = W[c] but HCD(delta)^{W[c]} = W. So "N |= V = HCD(delta)" can fail;
   criterion: HCD(delta)^N = N iff V_delta^N subseteq CD(delta)^N (Prop 4.7 in N).
D2 In W[g0], g0 subseteq delta Cohen over W (delta indestructible supercompact, W = HOD^{W[g0]}), V = HCD(delta) holds although g0 is not OD:
   by the delta-approximation property of HCD(delta), HCD(delta) = V iff V_delta subseteq HCD(delta).
D3 Could not prove delta extendible (or even measurable) in the mantle; Kunen-style resurrection (Add(delta,1) = Suslin tree * branch) shows
   non-small forcing can create large cardinals at delta in general, so no soft argument. Left as gap.
D4 Could not decide whether V_lambda |= "delta is extendible" (lambda, kappa_0 need not be Sigma_2-correct).

## RESUMED 2026-12-02 (new run; earlier run was interrupted after D4)
- [resume] Read the notes above. Plan for this run: (a) re-verify F1-F4 in the primary texts; (b) attack the central open point
  left by D3/D4: is delta (or some cardinal below lambda) EXTENDIBLE in N = HCD and in the mantle M?
  First idea to test (R-idea 1): for a parameter-free definable inner model W with the delta-approximation property (or W = intersection
  of delta-grounds), an extendibility embedding i: V_alpha -> V_beta restricts to i|W_alpha, and (i|W_alpha) cap a = i(f) o f^{-1} for
  a in W of W-size < delta, f in W a bijection mu -> dom(a); so i|W_alpha in W by delta-approximation. The delicate point is whether
  i(W cap V_alpha) = W cap V_beta (correctness of the TARGET beta; plain extendibility does not give beta in C^(2)).

## Run of 2026-12-02: results so far (all re-derived this run; sources re-read: usuba_ext.txt (all), goldberg_usuba.txt (all),
##   uniq.txt sec. 4.1-4.2 (all), gop.txt sec. 1-3.1, LP1 Thm 1.6 statement+proof, ABGL Prop 3.9 + Lemma 4.3)

G1 (re-verified F1/F2). N = HCD = HCD(delta) is a ground by a poset of size < (2^{2^delta})^+ (uniq Prop 4.10), has delta-approx+cover and is a
   weak extender model for delta supercompact (uniq Thm 4.13), HCD(delta)=HCD (Thm 4.14). LP1 Thm 1.6(1) reads: "if 1 forces_P 'lambda exacting',
   P in H(lambda), then (a) cf(lambda)=omega => lambda exacting, (b) cf>omega => every club has an exacting". Apply in the ground to P|p.
   U1 argument re-checked (two normal cofinal functions rho->lambda in W agree on a club; agreement point is a fixed point of j). So lambda is
   exacting in every ground W of V by a poset in H(lambda)^W that is definable from a parameter in V_lambda, and cf^W(lambda)=omega.

G2 (mantle bound, proved here from Usuba + Bukovsky). delta extendible, X = set of delta-grounds (|X| <= 2^{2^delta}), kappa' = (2^{2^delta})^+,
   rho = kappa'^+. DOVETAIL LEMMA: for f: alpha -> Ord build F_i (i<kappa'), F_i in W_{r_i} (each r in X cofinally often), increasing,
   |F_i(xi)|<kappa'; F = union. For a in W_r with |a|<kappa', F cap a = F_i cap a for all large i (kappa' regular), so F in W_r by
   kappa'-approximation. Hence the mantle M (= delta-mantle, Usuba) has rho-global covering. Bukovsky: M[A] is a rho-c.c. extension of M with
   algebra of size <= (nu^{<rho})^M for A subset nu. A rho-c.c. forcing adding no new subset of rho is trivial (tree-of-antichains argument:
   rho-c.c. + <=rho-distributive => atomic). So V = M[A] for A coding P(rho)^V: M is a ground by a rho-c.c. poset of size <= 2^rho < beth_omega(delta).
   => lambda exacting in M, cf^M(lambda)=omega (one extendible below lambda suffices).

G3 (known: Goldberg 'Usuba's extendible cardinal' proof of Prop 2.4; small-forcing absoluteness + delta-approximation). For i: V_{alpha+1}->V_{beta+1}
   extendibility embedding (alpha inaccessible) and a delta-ground W: i(W_alpha)=W_beta and i|W_alpha in W [ (i|W_alpha) cap a = i(f) o f^{-1} ].
   Hence i|M_alpha in M (M = intersection of delta-grounds). COROLLARY: delta is measurable in the mantle (derived normal measure is in M).
   (This corrects D3: measurability IS provable.) i(M_alpha) is a transitive P subset M_beta, possibly P != M_beta.

G4 TRANSFER THEOREM (two extendibles). If delta_0 < delta_1 < lambda, both extendible, lambda exacting: M is a delta_1-ground (G2), so
   delta_1 is extendible in M, lambda exacting in M, M |= GA, hence M |= V = HCD(delta_1) = HCD (uniq Thm 4.9, 4.14 inside M).
   Same for N = HCD (= HCD(delta_0), forcing of size <= 2^{2^{delta_0}} < delta_1). So Con(two extendibles below an exacting) =>
   Con(CONF + GA + V=HCD). Since the choiceless source (ABL Thm 6.5) gives lambda ultraexacting LIMIT of extendibles, refuting CONF+GA+V=HCD
   still refutes the choiceless hypotheses.

G5 STRUCTURE AT THE LEAST EXTENDIBLE (proved here). (a) for inaccessible beta above the least C^(2) cardinal above delta: HCD(delta)^{V_beta} = N_beta
   (uniqueness lemma: both have delta-approx/cover in V_beta and the same P(delta)). (b) for i: V_{alpha+1}->V_{beta+1}: P := i(N_alpha) =
   HCD(i(delta))^{V_beta} subset N_beta, i|N_alpha in N, P cap V_alpha = N_alpha (i|theta in P by stationary splitting, as in uniq Thm 4.14).
   (c) P = N_beta iff HCD^{V_{i(delta)}} = N_{i(delta)} iff V_{i(delta)} |= 'HCD = HCD(delta)'; and N is a delta-ground iff HCD(kappa)=HCD for
   some kappa<delta ... (to be written carefully). In the non-stabilizing case EVERY extendibility embedding has i(N_alpha) != N_beta.

G6 OBSTRUCTION (new, modulo GOP Thm 3.1). In the Goldberg-Osinski-Poveda model V[G] (delta least extendible, P = Easton product of
   NR_alpha * CS_alpha * Code_alpha): for every alpha, every delta-complete ultrafilter U on an ordinal is generated by U cap V_alpha^* where
   V_alpha^* = V[G_{!=alpha}][G_{0,alpha}] (Levy-Solovay, |R_alpha| < delta), and R_alpha = (CS_alpha*Code_alpha) is cone homogeneous over V_alpha^*;
   so every set of ordinals definable from U and ordinals lies in V_alpha^*. Hence HCD^{V[G]} subset intersection of the V_alpha^*, so the
   non-reflecting stationary sets S_alpha (which are in HOD subset HCD) stay stationary in HCD. So in HCD delta is the least strongly compact,
   NOT extendible; HCD is not a delta-ground. => "delta extendible => delta extendible in HCD" is NOT a ZFC theorem (relative to an extendible).
   (My first idea 'the lift generic H can code G so HCD=V[G]' was WRONG: tail conditions lie in M_U subset V and H is mutually generic with G.)

D5 Dead end: correctness of the target. Plain extendibility never gives i: V_alpha -> V_beta with alpha, beta in C^(2) (that is C^(2)-extendibility).
D6 Dead end: CONF => two extendibles below an exacting. Could not derive; exacting cardinals of V_lambda are either bounded below every
   critical point or unbounded in lambda, no way to decide.
D7 Class forcing GA over CONF with one extendible: exactness is preserved by OD cone-homogeneous forcing not changing V_{lambda+1}
   (ABGL Lemma 4.3 argument via the OD characterization, LP1 Thm 2.9); but a homogeneous GA-forcing preserving extendibles was not constructed.

## 2026-12-02, second batch (after reading Reitz's thesis ch.2 = arXiv math/0609064, downloaded to B8_ground_reduction_dl2/hrw.txt)

G2' (sharper mantle bound). Only delta many delta-grounds (indices r in V_delta). Dovetail with kappa' = delta: successor step uses
   nu-bar(xi) := sup of a cover of |F_i(xi)| to keep |F_{i+1}(xi)| < delta. Result: M has delta^+-GLOBAL covering, so (Bukovsky + 'a rho-c.c.
   forcing adding no subset of rho is trivial') V is a delta^+-c.c. extension of M by a poset of size <= 2^{delta^+}.
G3' In M (ONE extendible delta in V): delta is measurable; nu := (delta^+)^V is delta-strongly compact (apply i to the global covering statement,
   cover i"gamma by sigma in P = i(M_alpha) subset M of order type < i(nu); derived ultrafilter is in M). Supercompactness / delta-cover of M: OPEN.
G4' For G4 the size bound is not needed: 'exists r good with W_r inside all delta_0-grounds' is Sigma_3 in X_0 in V_{delta_1}; reflect to V_{delta_1}.

G7 (Theorem R). ZFC+GA+'exists extendible' |- HOD Hypothesis  ==>  ZFC+'two extendibles' |- HOD Hypothesis.
   (M |= GA + delta_1 extendible; V = M[G], |P| < delta_1; R9 = invariance of the side under forcing of size < delta_1.)

G8 (Theorem 'closed class forcing'). delta extendible in V; P a nontrivial definable class (or set) forcing, V[G] |= ZFC, V[G]_delta = V_delta,
   P <=gamma-strategically closed for every gamma<delta. Then V[G] has NO proper delta-ground: if V[G] = W[h], Q in W_delta, then (s,Q,h) is
   good in V_delta, hence in V (Pi_2, delta in C^(2)^V), giving a ground W' of V with W'[h] = V, W'_delta = W_delta; W' subset V[G] = W'[h][G]
   has gamma^+-approx/cover by Hamkins' lemma (Reitz Lemma 27.1), W has it by small forcing, same P(gamma^+): W = W', so V[G] = V. Contradiction.
   (a) If delta is still extendible in V[G], Usuba gives mantle(V[G]) = delta-mantle(V[G]) = V[G]: V[G] |= GA.
   (b) If V does not satisfy GA (then V has a proper delta-ground W_0 = W_s, s in V_delta), delta is NOT extendible in V[G]: otherwise
       V_delta = V[G]_delta is Sigma_3-elementary in V[G], s good in V[G], contradiction with 'no proper delta-ground'.
   Consequence: 'force GCH above lambda / force GA by class forcing above lambda' is impossible over a model of CONF + not-GA while keeping the
   extendible. This KILLED my heuristic counterexample for the mantle (W = V[G_0][K]): extendibility dies in V[G][K]. So whether the least
   extendible is extendible in the mantle is OPEN (I have neither proof nor counterexample).

G9 Corrected D7: preserving exactness is easy for OD cone-homogeneous forcing not changing V_{lambda+1} (ABGL Lemma 4.3-type argument), but by G8
   such forcing kills the extendible unless V |= GA (and probably always).

G10 (small). With delta extendible: V = HOD_y for a set y  iff  for some kappa, y: every kappa-complete ultrafilter on an ordinal is OD_y
   iff HCD subset HOD_y. In CONF all fail; so for every y there is eta_y with UF_delta(eta) not subset OD_y for eta >= eta_y.
G11 (small). lambda exacting and a limit of cardinals exacting in V_lambda  =>  V_lambda |= ZFC + (omega many extendibles below exacting cardinals);
   so the mantle of V_lambda is a set model of CONF + GA + V=HCD. (E_lambda = {lambda'<lambda : V_lambda |= lambda' exacting} is either
   contained in every critical point or unbounded in lambda.)

STATUS: final answer = partial progress. Proven: G1, G2', G3', G4/G4', G5, G6 (modulo GOP Thm 3.1), G7 (modulo R9), G8, G10, G11.
Open: (1) CONF with exactly one extendible below lambda => CONF in HCD or mantle?  (2) least extendible extendible in the mantle?
      (3) is delta supercompact in the mantle?  (4) refute CONF + GA + V = HCD.

## 2026-12-02 final check before reporting
- Re-verified line by line: Lemma A (exactness to small grounds), T1 (two extendibles => mantle |= CONF+GA+V=HCD; uses only Usuba Thm 1.3,
  Fact 2.2, Sigma_3-correctness of delta_1, small-forcing absoluteness of extendibility, LP1 1.6, U1), Theorem R (needs R9), Lemma B (needs
  Bukovsky, cited from memory; NOT needed for T1), T2 (equivalences (i) N delta-ground, (ii) HCD(kappa)=HCD some kappa<delta, (iii) i(N_alpha)=N_beta,
  (iv) HCD^{V_{i(delta)}} = N_{i(delta)}, (v) V_delta set-generic over HCD^{V_delta}), T3 (GOP model; stationarity of S_alpha in
  V[G_{!=alpha}][G_{0,alpha}] by the omega-chain argument since P_{!=alpha} has a dense sigma-closed subset), T4 (closed class forcing).
- T1 and Lemma A also work for ultraexacting (LP1 Thm 1.6(2)).
- Reported status: partial_progress. Nothing here refutes CONF.
