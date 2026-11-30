# Route B5 (uniqueness of elementary embeddings) -- progress notes

Started: 2026-11-29 (no earlier notes file existed; notes/ dir was empty).
Convention: CONF = delta extendible, lambda > delta exacting. (X, j) exacting pair for (lambda, zeta),
pi: Xbar -> X inverse collapse, e0 = pi, e1 = j o pi : Xbar -> V_zeta.

## Log
- [start] Notes file created. Plan: (1) read B5_uniqueness/uniq.txt (Goldberg, Uniqueness of elementary embeddings),
  (2) isolate hypotheses used, (3) attempt set-sized uniqueness for pi vs j o pi, (4) Ketonen order on U vs j(U).

## 1. Reading done (primary text)
- Read ALL of B5_uniqueness/uniq.txt (Goldberg, Uniqueness of elementary embeddings, arXiv 2103.13961v2).
  Structure of the proof of Thm 4.19 (uniqueness above least extendible):
  (a) Thm 3.7: j0,j1: V -> M factor through N = collapse of H^M(j0[V] u j1[V]); i0,i1: V -> N are "almost ultrapower"
      embeddings. USES: omega-club class of common fixed points to get, for every set A, a set B, |B|=|A|, with i0|B = i1|B.
  (b) Lemma 3.8/Cor 3.9 (eventual SCH): an embedding into an omega-closed inner model is an extender embedding; almost
      ultrapower => ultrapower. USES omega-closure of target and continuity at lambda, lambda^+ for cof-omega strong limit.
  (c) Thm 3.4 (Woodin): DEFINABLE j0,j1: V -> M agree on Ord (least counterexample alpha is definable in V, so every
      embedding into the same target sends it to the same ordinal).
  (d) Lemma 4.16: j0, j1 from extenders in V_theta agree on CD(theta), by (c) + Kunen commuting ultrapowers (Thm 4.15:
      j(i) = i|M when i has crit >= theta).
  (e) Thm 4.14: kappa extendible => HCD(kappa) = HCD; Prop 4.10: HCD(kappa) is a ground by forcing of size < (2^{2^kappa})^+.
  So in Goldberg's proof the FIRST step is agreement on ordinals, and it rests on definability + same target.
  For pi and j o pi (exacting) the embeddings disagree on ordinals below lambda, so all content must sit in a set-sized
  analogue of Thm 3.5.
- Read Osinski (L6) Lemma 5.2 with proof. Exact statement: lambda exacting iff for every alpha<lambda<zeta and EVERY
  X elementary in V_zeta with |X| = lambda, V_lambda u {lambda} subset X, there is elementary j: X -> V_zeta, alpha<crit(j)<lambda,
  j(lambda)=lambda. Proof checked (least counterexample zeta is definable from lambda, alpha; take exacting (Y,j) for a correct
  V_eta, counterexample X in Y, X subset Y since |X| = lambda, k = j|X works since j(X) elementary in V_zeta).

## 2. First observations (proved, elementary)
Standing: lambda exacting, zeta > lambda with V_zeta |= ZFC (or cf(zeta) large), (X,j) exacting pair, |X| = lambda.
(O1) GENERIC POINT EXTENSION. Let U in X be a lambda^+-complete ultrafilter on an ordinal gamma. Then
   B0 = cap(U cap X) in U, B1 = cap j[U cap X] in j(U) are nonempty. For eps in B0, X[eps] = {f(eps): f in X} is elementary in V_zeta
   (Los; iso to Ult(X, U cap X)), and for EVERY beta in B1 the map j_beta: f(eps) |-> j(f)(beta) is a well defined elementary
   embedding X[eps] -> V_zeta extending j. So (X[eps], j_beta) is an exacting pair for every beta in B1.
   Proof: V_zeta |= phi(f(eps)) iff A = {xi: phi(f(xi))} in U (A in X, eps in cap(U cap X)) iff j(A) in j(U) iff beta in j(A)
   iff V_zeta |= phi(j(f)(beta)).
   CONSEQUENCE: exacting embeddings are NOT determined by domain + restriction to V_lambda (nor to any X_0 of size lambda):
   if j(U) is nonprincipal there are j(U)-many different extensions with the same domain X[eps]. Needs only a measurable
   above lambda (consistent by ABGL Cor 5.6 situation). Also trivially: collapse of X[eps] embeds into V_zeta in U-many ways
   with crit > lambda. So set-sized uniqueness "same domain, same target V_zeta" is false for trivial seed reasons;
   the right analogue of Goldberg's "same target M" must restrict the HULL of the two ranges.
(O2) FACTORIZATION. With k = j|V_lambda, E = E_k the (lambda-)extender of k, X'' = {j(f)(a): f in X, a in V_lambda} is elementary in V_zeta,
   contains V_lambda u {lambda} u j[X], and its collapse is M = Ult(Xbar, E). So e1 = j o pi = pi'' o i_E where i_E: Xbar -> Ult(Xbar,E)
   is the extender ultrapower and pi'': M -> V_zeta has crit > lambda. Two "lambda-mice" Xbar, M both embedded in V_zeta with crit>lambda.
   In the ultraexact case k in X, i_E is definable over Xbar, M != Xbar (Kunen in Xbar), X'' cap V_{lambda+1} = X cap V_{lambda+1},
   and j[X cap lambda^+] subset X cap lambda^+.
(O3) P5 restated: if a cofinal a subset lambda of order type < lambda is definable in V_zeta from U (and j-fixed ordinals), U in X,
   then j(U) != U. (Else j(a) = a, contradiction with no fixed points in [crit, lambda).)
(O4) Under delta extendible: the mantle MM is a delta-ground (Usuba: delta-mantle = mantle is a ground; the mantle being a ground
   contains a delta-ground, hence equals it). Then MM |= GA + delta extendible + lambda exacting (LP1 Thm 1.6 + U1), and
   by Goldberg Thm 4.9/4.14 HCD^MM is a ground of MM, so MM |= V = HCD. So CONF => Con(CONF + GA + V = HCD).
   [FROM MEMORY: Usuba's theorem; downward absoluteness of extendibility to a ground by forcing of size < delta. To re-check.]

## 3. Further results and dead ends (session 1, continued)
(O5) OD-INVARIANCE (Osinski-style least counterexample; proof = proof of Osinski L5.2 with an extra OD parameter):
   for every zeta, alpha<lambda, every X elementary in V_zeta of size lambda containing V_lambda u {lambda}, and every p in X that is OD
   (in particular every ordinal), there is exacting j on X, crit(j) > alpha, j(p) = p.
   With (O1): for lambda^+-complete U in X and eps in cap(U cap X) there is exacting j2 on X[eps] with j2(eps)=eps; then
   eps in cap(U cap X) cap cap(j2(U) cap j2[X]).  (U and j2(U) share the seed.)  Does NOT give j2(U)=U (P5 forbids it for singularizing U).
(O6) REFLECTION IDENTITY. S = <S_a : a<lambda> in X partition of S^{lambda^+}_omega into stationary sets, eta_X = X cap lambda^+,
   eta' = sup j[eta_X], cf(eta_X) > omega. Then {a : j(S)_a reflects at eta'} = j[{a : S_a reflects at eta_X}].
   (j|eta_X is continuous at cof omega, j[eta_X] is omega-club in eta'; T_b cap j[eta_X] empty for b not in ran j.)
   With delta strongly compact one can choose X with {a: S_a reflects at eta_X} cofinal in lambda (size < delta). No contradiction.
(O7) STRUCTURE (from ABL Lemma 6.7, read in L1): in the intended model exacting embeddings are tau^{-1} o (j_*|M) o pi with j_* an
   I1 embedding of V_{lambda+1} and M the collapse of X. In general: C_zeta = {collapses of X elementary in V_zeta, size lambda, containing V_lambda u{lambda}};
   lambda exacting iff for M in C_zeta some I3 k has Ult(M,E_k) wellfounded and in C_zeta (this is ABGL Thm 3.4 in other words).
   For plain exacting pairs Ult(V,E_k) is in general ILLFOUNDED (exacting < I2 in consistency strength, ABGL abstract), so there is no
   embedding of the universe around: Goldberg's framework (embeddings of V) is not available. For ultraexact pairs k is I1 (ABGL Thm 3.1).
(O8) Ultraexact => no omega-Jonsson function for lambda is OD from a parameter in V_{lambda+1}; V != HOD_{V_{lambda+1}}.
   Proof via k in X: c' = j(c) = c_{k^+(A0)} in X, H = k[lambda], b in X cap [H]^omega with c'(b) = crit, a = k^{-1}[b], contradiction.
   NOT NEW in substance: immediate from ABGL Thm 3.1(2) (every OD A subset V_{lambda+1} has an embedding of (V_{lambda+1},A)).
(O9) ULTRAEXACT FACTORIZATION: k in X => E = E_k in X, Ult(V_zeta,E) wellfounded, M_E inner model of V_zeta, and
   j = tau o i_E|X where tau = pi'' o pi^{-1}: X cap M_E -> V_zeta is elementary (from the hull in M_E cap V_zeta to V_zeta), tau|H(lambda^+) = id.
   The non-definable part of an ultraexact embedding is an embedding of a hull of the I2-ultrapower back into V.
(O10) INTERNAL GOLDBERG: delta extendible < lambda, (X,j),(X,j') ultraexact, crit > delta, V_zeta |= enough ZFC. If Ult(Xbar,E_k) = Ult(Xbar,E_k')
   (same transitive set) then k = k' (Goldberg Thm 4.19 inside Xbar, both ultrapower maps are definable over Xbar into the same inner model).
(O11) ULTRAPRODUCT (delta strongly compact < lambda): W fine delta-complete on P_delta(V_zeta), i = i_W, choose exacting c_sigma on
   X_sigma = Sk(V_lambda u {lambda} u sigma), crit > delta; Jhat = [c_sigma]_W is M-exacting at i(lambda) with domain containing i[V_zeta];
   J = Jhat o i : V_zeta -> V^M_{i(zeta)} is a TOTAL elementary embedding, J != i|V_zeta on ordinals, crit(J) = delta, J(lambda) = i(lambda) > lambda.
   DEAD END for contradiction: J is "short" (critical sequence leaves V_zeta), Kunen/Goldberg class arguments do not apply; a class version
   would need a tower sending delta to Ord. But it shows total definable set embeddings into omega-closed targets are non-unique (conditional on CONF-like hyp).
(O12) Dead ends: (i) Ketonen order: only o(j(U)) = j(o(U)); (ii) small-completeness U (delta-complete on lambda^+): U cap X is NOT derived
   from j by any seed (a function g: lambda^+ -> delta in ran j not constant mod j(U) kills the intersection); (iii) self-embedding pairs
   j[X] subset X exist in Prikry-type models M_omega[g] (tree absoluteness), so the minimal-hull case cannot be refuted without compactness;
   (iv) (O4) extendibility of delta in HCD / mantle being a delta-ground: could not verify, DROPPED.
PLAN: write final answer with T1 (seed extension, non-uniqueness), T2 (internal Goldberg for ultraexact + factorization), obstruction
   example (V_zeta^{M_omega}, id, i) from I2 above an extendible, and the precise list of where Goldberg's proof breaks.
