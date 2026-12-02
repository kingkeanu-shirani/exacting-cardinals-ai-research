# Route A3: a strategy without uniqueness -- progress notes

Started 2026-11-30 (fresh start: no notes file existed for this route).

Route statement: obtain (I) [coarse (omega1+1)-iterability of countable hulls pi: M -> V_theta for normal nice trees]
without first proving uniqueness of branches. Lines: (a) selection with invariants, (b) backtracking / long games against
a winning strategy tau for player I, (c) generic absoluteness / universally Baire "right branch", (d) supercompactness pull-back.
Required: prove or refute "omega1-iterability of M by a realizable-branch strategy implies (omega1+1)-iterability";
determine the weakest selection principle that implies (I).

## Log
- [start] Plan: (1) read earlier-round attack "weakest-sufficient-iterability" (allres/), Andretta-Steel (ref_ubh_as/as.txt),
  Martin-Steel style realizability as quoted in the library, Steel sc2019 defs; (2) formalize "realizable-branch strategy",
  "coherent realizability"; (3) work on omega1 -> omega1+1 and on the long-game line.

- [2026-12-02, resumed run] The earlier run left only the plan above. Continuing from it.
  Read so far in this run: allres/wf_33153310-8f8__attack_weakest-sufficient-iterability.json (Round-1 baseline: Thm A, B, C,
  L2, L3, L4, TT, D1; first gap G1 = returns below an ambiguous limit; "omega1-th move" listed as an independent gap),
  notes/goldberg-meets-trees.md, notes/alternating-chains.md, Andretta-Steel (ref_ubh_as/as.txt) sections 1-6.
  KEY PRECEDENT for line (b): Andretta-Steel Theorem 5.1: player I has NO winning strategy in G^+(M) (full iteration game for
  2^aleph0-closed plus-2 normal trees in which I must also play distinct integers; game ends when I runs out of integers), for countable
  M embeddable in some V_eta. A-S say: "Theorem 5.1 must be strengthened to non-continuously coded games: unfortunately our proof
  seems to use continuity in an essential way." With Neeman's determinacy of continuously coded games, II wins G^+(M).
  So line (b) of this route = remove continuity. Working questions:
   (Q-a) omega1-th move: what is provable in ZFC? (see entry 1 below)
   (Q-b) can the hull/collapse trick replace the continuous coding in A-S?
   (Q-c) exact "selection principle" equivalent to (I).

## [entry 1] Literature facts established in this run (all READ in library files, not from memory)
- A-S (ref_ubh_as/as.txt) Thm 5.1: I has no w.s. in G^+(M) (continuously coded full game, 2^aleph0-closed plus-2 normal trees in the
  A-S sense: I declares rho_alpha with E_alpha (rho_alpha+2)-strong, E_alpha applied to least beta with crit <= rho_beta).
  A-S p.31: "G^+(M) is stronger than the full iteration game (for 2^aleph0-closed extenders) of fixed countable length".
  => I has no w.s. in the full game IG(M,alpha) for any fixed countable alpha.
- Neeman (as quoted in Gappo-Mueller, dl/longgames.txt Thm 1.3): if there is an omega1-iterable active premouse with alpha Woodins,
  all games of length omega*alpha on N with <omega^2-Pi^1_1 payoff (in the codes) are determined.
  => (large cardinals) II WINS the full game of every FIXED countable length on every countable hull. In particular Round 1's
  "minimal open instance G1" (length omega*2+1) is settled by A-S 5.1 + determinacy (modulo: I pre-commits bounds rho_beta < lh(E_beta);
  this is the A-S formalism of "plus 2"). The true first gap is uniformity: the game of length omega1 (and then omega1+1).
- Schlutzenberg-Steel "Stationary tower free hom. Suslin scales" (ref2_weakiter_dl/stfree.txt): MS Thm 4.3 for non-plus-2 trees is
  Schlutzenberg's 2012 preprint "Plus 0 iteration trees on countable substructures of V" (their ref [4]). Their Claim 2/Subclaim 2
  shows the standard technique: tree T on V in V[G], equivalent tree T^+ on V[G], MS 5.6 in V[G].
- Steel sc2019 4.29 (Folk): F-UBH in V^{Col(omega,theta)} => V is (theta^+,theta^+)-iterable; 4.30 (Woodin): Woodin delta below all
  crits + F-UBH => UBH for trees T IN V of size < delta in small generic extensions (stationary tower); 4.31 supercompact.

## [entry 2] Sanity principle found while testing "leaf strategies" (keep!)
- "Maximal branch" in MS 4.3 must be read strictly (cofinal, or cofinal in a limit beta < lh T and not continued by T); a tree
  consisting of blocks all of whose limit nodes are leaves and all of whose blocks hang off one node (an omega-fan with
  lambda_n+1 <_T lambda_{n+1}, T-pred(lambda_{n+1}+1) = beta) would have NO maximal branch; MS 4.3 excludes it on hulls. For same crit
  kappa this is wellfoundedness of the Mitchell order: E_{n+1} in Ult(V,E_n) (or in an iterate above lh E_n), lh increasing,
  lh(E_{n+1}) < i_{E_n}(kappa): impossible for omega-closed extenders (least-length-bad-extender argument; tail sequence is in Ult(V,E_0)).
- WRONG IDEA (recorded so nobody repeats it): "A_infty = {mu < delta : mu is <delta-A_infty-strong} is nonempty for Woodin delta".
  False: B-strongness of mu only preserves the slices of B indexed below mu, so the decreasing sequence A_alpha does not stabilise
  at a nonempty set. (It would give an infinite Mitchell-descending chain.)
- I's "pure leaf strategy" (at every limit lambda apply an extender of M_lambda overlapping delta(T|lambda) to an earlier model and never
  return to M_lambda): if I can follow it for omega1 steps the tree has no cofinal branch. So (omega1+1)-iterability via Sigma implies the
  countable-stage statement "the leaf strategy gets stuck against Sigma". Not yet turned into a theorem.

## [entry 3] Plan now
 (P1) Prove carefully: MS 4.3 holds in V[g] for realizability into the GROUND V_theta (small forcing).  (lifting argument via a hull
      of (V_theta[g], V_theta) and ground definability).
 (P2) Use (P1) for an omega1-th move theorem (dichotomy) and for absoluteness of (U)-type statements.
 (P3) Line (b): what does a w.s. tau for I in G(M,omega1) give after collapsing omega1?  Try to get a real theorem
      ("I has no w.s. in the omega1-game" is A-S's open problem; aim for a reduction/equivalence).

## [entry 4] MAIN FINDINGS SO FAR (2026-12-02) -- re-verify before reporting
### 4.1 Circularity of line (b) (READ: Steel, "The length-omega1 open game quantifier propagates scales", June 2006, fetched to
 strategy-without-uniqueness/scalp21.{pdf,txt}): Neeman's theorem = omega1-open-projective determinacy from "for every real x there is
 a countable (omega1+1)-ITERABLE mouse M containing x with a measurable Woodin cardinal". Steel's footnote 1: "It is not known how to
 derive this mouse existence hypothesis from any true large cardinal hypothesis, because it is not known how to prove the required
 iterability." So determinacy of the length-omega1 iteration game is itself only known from an (omega1+1)-iterability hypothesis:
 using it to prove (I) is circular at present. By contrast fixed-countable-length and continuously coded determinacy (Neeman's book)
 only need weak iterability of coarse hulls (MS 4.3), so "II wins G^+(M) and every fixed-length game" IS unconditional from large
 cardinals (A-S 5.1 + Neeman).  [the last sentence: Neeman's book from memory; fixed length statement read in Gappo-Mueller Thm 1.3]

### 4.2 Proposition E (trivial but exact): II wins the plain game G(M,omega1)  <=>  II has a w.s. in G^+(M) whose branch choices do
 not depend on I's integers.  (<=: any countable position p by the induced strategy is, with any co-infinite injective coding e of
 its length, a non-terminal G^+-position consistent with the w.s.)  Also: "II wins G^+ from (p,e)" depends only on p when ran(e) is
 co-infinite (rename the unused integers). So "safe := II wins G^+_p" is closed under I's moves and has safe II-continuations; what
 fails is closure of safety under countable unions of chains. That is exactly where A-S use continuity.

### 4.3 KEY NEW THEOREM (Theorem B). ZFC. V_theta |= ZFC, (M,pi) countable hull, kappa = least measurable (<= all crits in lifted trees).
 R_pi := {(T,b) : T countable normal nice tree on M whose lift piT has wf models, b cofinal, M_b^{piT} wf}  ("copy-wellfounded").
 (H1) [Windszus; Schlutzenberg-Steel 2024, Claim 4 in proof of Lemma 2.3 -- read in ref2_weakiter_dl/stfree.txt] R_pi is
      kappa-homogeneously Suslin (in the codes).  Proof for length omega written out below (4.4); general countable length = same
      with finite supports (A-S section 3).
 THEOREM B: if R_pi is single valued in V (i.e. UBH holds in V for the countable trees piT; in particular under UBH-nn), then
      Sigma_pi = R_pi is an omega1-strategy (MS 5.6 + Steel's successor lemma) and it extends to a strategy for all trees of
      length < kappa:  II wins G(M, omega1+1), indeed G(M,gamma) for all gamma < kappa.  NO Woodin cardinal, NO UBH in V[G].
   Proof: S_R homogeneous tree with p[S_R] = R_pi in V; Martin-Solovay complement. (a) single-valuedness of p[S_R] is the
   wellfoundedness of trees S^2_m in V (search for (T,b,c) with b(m) != c(m) and two fibers): absolute. (b) "every T in D has a
   branch b with (T,b) in p[S_R]" (D = all earlier branches chosen by R_pi): p[S_D] cap p[MS tree of exists-S_R] empty in V, absolute;
   in V[g], |P|<kappa, the weakly homogeneous tree and its MS tree still project to complements. (c) T in V of length omega1 by
   Sigma_pi: in V[g], g Col(omega,omega1)-generic, T is in p[S_D] (each (T|lambda,[0,lambda)_T) is in p[S_R]^V), so there is a unique
   c with (T,c) in p[S_R]^{V[g]}; by homogeneity of the collapse c is in V; M_c^T wf since cof(omega1)>omega. Longer trees: induction,
   using an X closed under gamma-sequences so that fibers (= realizations of the N-side branch model) give wellfoundedness on the V side.
 This settles Round 1's next-lemma 3 ("omega1-th move from UBH-nn") POSITIVELY and removes the Woodin cardinal from the
 4.29/4.30 route for countable hulls.  Steel's "for iterations of uncountable length we need UBH in the collapse extension" is about
 trees on V itself (uncountable in V); for countable hulls the homogeneity system on the hull does the job.
 Also (Theorem W'): UBH for the trees piT is absolute from V to V[g] for ALL T in V[g] on M (|P| < kappa): tower along (T,b) in V[g] is wf
 if M_b^{piT} is wf (factor embedding), so R_pi^{V[g]} subset p[S_R]^{V[g]}, which is single valued.

### 4.4 Proof of (H1) for length omega (checked).  X elementary in V_eta, |X| = 2^aleph0, X^omega subset X, pi in X; rho: N -> V_eta
 inverse collapse; pibar = rho^{-1} o pi: M -> N.  For a finite tree t on M (length n+1): N-side tree pibar t (models N_i^t), V-side
 tree pi t = rho(pibar t) (models V_i^t), copy maps rho_i: N_i^t -> V_i^t.  Z_t = {sigma: N_n^t -> V_eta elementary, sigma o i^{pibar t}_{0,n} = rho}.
 rho_n in i^{pi t}_{0,n}(Z_t) because V_n^t is closed under 2^aleph0-sequences and N_n^t in V_kappa.  mu_t = {A subset Z_t : rho_n in i_{0,n}(A)}:
 kappa-complete.  For m <_T n the map sigma -> sigma o ibar_{m,n} projects mu_{t} to mu_{t|(m+1)} (uses rho_n o ibar_{m,n} = i_{m,n} o rho_m = i_{m,n}(rho_m)).
 For (T,b), b = {n_0<n_1<...}: tower <mu_{T|(n_k+1)}>.  dirlim Ult(V,mu_{T|(n_k+1)}) embeds into M_b^{piT} by [F] -> i_{0,n_k}(F)(rho_{n_k});
 so M_b^{piT} wf => tower wf (ALSO for (T,b) in V[g]).  Conversely in V: tower wf => countably complete => fiber of <Z_{T|(n_k+1)}> =>
 M_b^{pibar T} rho-realizable, so wf => M_b^{piT} wf, because piT, b are in X (X is omega-closed) and a witness of illfoundedness in X
 would collapse to one for M_b^{pibar T}.  Homogeneous tree: S_s = intersection of the non-completeness witnesses A^{(T,b)}_k over all
 (T,b) notin R_pi extending s (2^aleph0 < kappa many).
 NOTE: no single seed can generate a nice extender ultrapower (Hull(ran i u {s}) has at most 2^kappa ordinals below i(kappa));
 the right measures live on REALIZATIONS of the collapsed model, as above.

### 4.5 Dead ends / cautions
 - "coding-invariant canonical strategy for II in G^+ from third periodicity" would prove omega1-iterability outright -> must fail;
   the natural norm on II's winning positions in G^+ is trivial (the integer player controls the time), no invariance statement proved.
 - Hull-reflection alone cannot give absoluteness of two copy-wf branches (the countable hull in V[g] is not in V); homogeneity can,
   but only for trees lifted from a hull that lies in V.
 - omega1-th move under UBH-nn for trees ON V of length omega1 (not lifted from a countable hull): still needs UBH in V[g] (Steel 4.29).

## [entry 5] REFINED, CHECKED PROOFS (supersedes the homogeneity packaging of 4.3; same theorems, simpler proofs)
Additional source read: Steel, "A stationary-tower-free proof of the derived model theorem" (fetched: strategy-without-uniqueness/dm2.txt),
Lemma 1.1 = Windszus' lemma for trees of length omega+1 on a countable hull (W = {T : M_omega^{piT} wf} is pi(mu)-homogeneously Suslin),
proof by: N of size 2^omega, sigma: M->N, psi: N->V_theta, realizations of the N-side model, measures from copy maps. Matches 4.4.

### THEOREM 1 (ZFC; complete proof, uses only MS Thm 5.6 and Steel's successor theorem; NO MS 4.3, no putative trees).
(M,pi) countable hull of V_theta |= ZFC. T normal Steel-nice tree on M of length omega1 such that for every limit beta<omega1,
[0,beta)_T is the ONLY pi-realizable cofinal branch of T|beta. Then T has a cofinal branch (so (U) for (M,pi) => II wins G(M,omega1+1)).
 Step 0 (in V): by induction the lift piT exists with wf models and [0,gamma)_T is wf in piT: successor = Steel; limit gamma:
   MS 5.6 gives a maximal wf branch c of piT|gamma; c is copy-wf hence pi-realizable (tree of attempts inside M_c^{piT}, pull back by
   i_c); if c were cofinal in gamma'<gamma and != [0,gamma')_T we would have two realizable branches at gamma'; so c cofinal, = [0,gamma)_T.
 Step 1 (V[g], g Col(omega,omega1)-generic): the lifted tree (piT)^+ on V[g] is countable, 2^aleph0-closed; MS 5.6 gives a maximal wf branch c.
 Step 2: if c is cofinal in beta<omega1^V and != [0,beta)_T: c is realizable into V_theta^V via pi (attempts tree in M_c^{piT}[g],
   elementarity of i_c^+); "T|beta has a second pi-realizable cofinal branch" is the illfoundedness of a tree of attempts in V: absolute.
   Contradiction. So c is cofinal in omega1^V and realizable into V_theta^V.
 Step 3: reflection. X countable elementary in H_chi, N its collapse, rho, alpha = omega1^N. N |= "Col(omega,alpha) forces: T|alpha has a
   cofinal branch realizable into rho^{-1}(V_theta) via rho^{-1}(pi)". For N-generic h in V: c_h in N[h] is pi-realizable in V (compose with rho),
   so c_h = [0,alpha)_T. Two mutually generic h: [0,alpha)_T in N. Elementarity: T has a cofinal branch.

### THEOREM B (ZFC; local form). 𝒯 normal Steel-nice tree on V of length omega1, all models wf, and for every limit beta<omega1 the
branch [0,beta)_𝒯 is the ONLY cofinal wf branch of 𝒯|beta. Then 𝒯 has a cofinal wf branch.
Corollaries: (i) UBH-nn => V is (omega1+1)-iterable for normal nice trees and every countable hull satisfies (I) [II wins G(M,omega1+1)
by copy-wf branches]; no Woodin cardinal, no UBH in a generic extension. (ii) (global UBH-nn) UBH for a tree 𝒯 in V, |𝒯| < least crit,
persists to V^{Col(omega,|𝒯|)} (Woodin's 4.30 for nice trees without the Woodin cardinal); V is mu_0-iterable (mu_0 least measurable).
 Certificate: Y elementary in V_eta', |Y| = 2^aleph0, Y^omega subset Y, omega1 u {𝒯} subset Y; rho: N -> V_eta'; 𝒮 = rho^{-1}(𝒯) (tree on N).
 For a finite support F of (𝒯|beta)^c : finite trees 𝒯_F (on V), 𝒮_F (on N), last models P_F, Q_F, copy map rho_F: Q_F -> P_F,
 rho_F in P_F (P_F closed under 2^aleph0-sequences).  Z_F = {sigma in V : sigma: Q_F -> V_eta elementary, sigma o i^{𝒮_F}_{0,last} = rho}.
 "c is FIBERED" iff exist finite supports F_0 subset F_1 ... exhausting beta+1 and sigma_n in Z_{F_n} with sigma_{n+1} o J_{F_n,F_{n+1}} = sigma_n.
 (b) [V] fibered => M_c^{𝒮} realizable => wf => M_c^{𝒯} wf (𝒯|beta, c in Y; Y omega-closed).
 (a) [V[g], |P| < least crit] M_c^{𝒯} wf => fibered.  MEASURE-FREE PROOF: w_n := J^{𝒯}_{F_n,infty}(rho_{F_n}) in M_c^{𝒯} is an infinite
     branch (in V[g]) of i_c^+(tree A of attempts to build a fiber); i_c^+(A) is in the wf model M_c^{𝒯}[g]; so it is illfounded there;
     by elementarity of i_c^+ : V[g] -> M_c^{𝒯}[g], A is illfounded in V[g].  (For length omega: F_n = n_k+1, w_k = i_{n_k,c}(rho_{n_k}),
     checked in full: w_k in i_c(Z_{n_k}); w_{k+1} o i^{𝒮}_{n_k,n_{k+1}} = w_k.)  General countable length: finite supports, A-S section 3
     (Def 3.5, Lemmas 3.5, 3.6, 3.7(1): the copy map restricted to a finite-support chunk belongs to the target model).
 Proof of B: Step 1 as in Thm 1 (MS 5.6 in V[g]). Step 2: non-cofinal c at beta is fibered by (a); the tree in V of attempts to build
 (c', fiber) with c' != [0,beta)_𝒯 (supports forced to exhaust beta+1 via a V-enumeration of beta) has a branch in V[g], so in V; (b)
 gives a second wf branch in V: contradiction. So c cofinal, fibered. Step 3: reflect "Col(omega,omega1) forces a cofinal fibered branch":
 in N_X[h], c_h with fiber sigma-bar_n in rho_X^{-1}(Z_{d_n}) (elements of the GROUND N_X); rho_X(sigma-bar_n) in Z_{d_n} is a fiber in V
 for (𝒯|alpha, c_h); (b): c_h is wf for 𝒯|alpha; uniqueness: c_h = [0,alpha)_𝒯; mutual genericity: it is in N_X; elementarity.
 WHY total ground-model realizations: a realization in V[g] of the N-side branch model reflects only to realizability over the
 countable hull rho_X^{-1}(N), which is weaker than copy-wf; fibers of ground-model realizations of finite-support models reflect correctly.

### Abstract form (Theorem S): Sigma an omega1-strategy for M, W a tree in V ("certificates") with (i) for countable Sigma-trees T and
 c in V: (T,c) in p[W] => c = Sigma(T); (ii) Col(omega,omega1) forces every Sigma-tree T in V of V-length omega1 to have a cofinal c with
 (T,c) in p[W]. Then Sigma is an (omega1+1)-strategy. (Thm 1: W = realization attempts; Thm B: W = fibers.)

### Status of dependencies
 - MS Thm 5.6 (countable 2^aleph0-closed trees on V have a maximal wf branch): quoted in A-S p.3 (read). Applied in V and in V[g] to the
   lifted tree (as in Schlutzenberg-Steel 2024, Subclaim 2 -- read).
 - Steel's successor theorem (Wellfoundedness of the Mitchell order, Thm 1.2): cited via A-S Lemma 3.1 and Round-1 L3 / W7.
 - Finite supports: A-S section 3 (read; proofs of 3.5 "left to the reader" there). Needed ONLY for Theorem B at lengths > omega.
