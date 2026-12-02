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

# SESSION 2 (resumed 2026-12-02)
- [resume] Earlier session was interrupted at the PLAN stage (before final answer). Re-reading uniq.txt and re-verifying O1-O12
  before use. Goal of this session: turn T1/T2/obstruction into fully checked theorems, and push (iii) (Ketonen order / moved ultrafilters)
  further than "dead end".

## S2.1 Re-verification of session-1 items and corrections (2026-12-02)
- Re-read uniq.txt in full (Thms 3.4, 3.5, 3.7, 3.8, 3.9, 4.5, 4.9, 4.10, 4.13-4.19, 4.27, 4.29, 5.8). Session-1 summary of the proof structure is accurate.
- CORRECTION to (O2)/(O9): for an I2 extender E = E_k, M_E is NOT omega-closed and V_{lambda+1} is NOT included in M_E (Kunen: k"lambda not in M_E).
  So in the ultraexact case X'' cap V_{lambda+1} = (X cap M_E) cap V_{lambda+1}, a PROPER subset of X cap V_{lambda+1} (k in X \ M_E).
  The factorization j = tau o i_E|X, tau: X cap M_E -> X'' elementary (M_E^{V_zeta} -> V_zeta), tau|(V_lambda u {lambda}) = id, stays correct.
- CORRECTION to (O12)(i): "j(rho) >= rho" for ordinals rho in X is FALSE in general above lambda^+ (X is not transitive there). See S2.4.
- (O5) re-proved (S2.3). (O1) re-proved with exact hypotheses (S2.2). (O11) turned out to be a ZFC+supercompact pigeonhole fact, nothing to do
  with exactness (S2.5): do NOT present O11 as a consequence of CONF.

## S2.2 THEOREM A (seed extension) -- proof re-checked
Hyp: lambda exacting; zeta limit; (X,j) exacting pair for (lambda,zeta); Z in X; U in X an ultrafilter on Z (in V) that is mu-complete
for a cardinal mu in X with mu > |X|; and EITHER V_zeta |= ZFC OR cf(zeta) > |Z|.
Then B0 = cap(U cap X) in U, B1 = cap j[U cap X] in j(U) (j(U) is j(mu)-complete, j(mu) >= mu since mu in X is a cardinal > |X| >= lambda ... see below),
and for all eps in B0, beta in B1:  X[eps] = {f(eps): f in X, f function, eps in dom f} is elementary in V_zeta, contains X u {eps}, and
j_{eps,beta}: f(eps) |-> j(f)(beta) is a well defined elementary embedding X[eps] -> V_zeta extending j with eps |-> beta.
Proof. (Los) For f1..fn in X with domain Z and phi: A = {z in Z: V_zeta |= phi(f(z))} in V_zeta, definable from f, Z, so A in X.
 eps in A iff A in U (eps in every member of U cap X, and A or Z\A is in U cap X) iff j(A) in j(U) iff beta in j(A) (same argument with
 j[U cap X] subset j(U), beta in every member) iff V_zeta |= phi(j(f)(beta)) (j(A) = {z in j(Z): V_zeta |= phi(j(f)(z))} by elementarity).
 phi := "x = y" gives well-definedness; general phi gives elementarity. Tarski-Vaught for X[eps]: if V_zeta |= exists y phi(f(eps),y), let
 A = {z: exists y phi(f(z),y)}; pick g in V_zeta with phi(f(z),g(z)) on A (needs AC + bounded rank of witnesses: V_zeta |= ZFC, or cf(zeta) > |Z|);
 by elementarity such g exists in X; eps in A so phi(f(eps), g(eps)).
 About j(mu) >= mu: NOT needed. j(U) is j(mu)-complete in V_zeta hence in V; j(mu) is a cardinal > j(lambda) = lambda; we need j(mu) > |X|:
 if |X| = lambda fine. In general assume |X| < mu and note |j[U cap X]| <= |X|; need j(mu) > |X|. If |X| in X as a cardinal nu < mu then j(nu) < j(mu),
 but j(nu) >= nu can fail (S2.4). SAFE HYPOTHESIS: "j(U) is |X|^+-complete" (automatic when |X| = lambda, or when |X| < the least measurable above lambda,
 since the completeness of j(U) is a measurable cardinal > lambda).
COR A1 (large domains). If mu > lambda is measurable (zeta > mu as above), every exacting pair (X,j) with |X| < mu and some mu-complete nonprincipal
 ultrafilter U on mu in X [and j(mu) = mu, e.g. mu = least measurable > lambda; or more generally j(U) is mu'-complete for mu' > all sizes used]
 extends to exacting pairs of every cardinality nu with |X| <= nu <= mu: iterate A along a chain, unions at limits. Partial answer to U8(a).
 Alternative with ERDOS cardinals: if I in X is a set of indiscernibles for (V_{zeta0}, in, <|0, x)_{x in X0} with X0, <|0, zeta0 in X, |X0| = lambda,
 X0 elementary in (V_zeta0, <|0), then j|X0 extends to Hull(X0 u I) (size |I|) by I -> j(I) order isomorphically; so kappa(nu) (nu > lambda) suffices
 for exacting domains of size nu (need j(zeta0) = zeta0, e.g. zeta0 definable from lambda).
COR A2 (non-uniqueness). j_{eps,beta} for different beta in B1 differ at eps and agree on X.

## S2.3 LEMMA O5 (OD-invariance; strengthening of Osinski L5.2) -- proof re-checked
If lambda is exacting then for all zeta > lambda, alpha < lambda, every X elementary in V_zeta with |X| = lambda, V_lambda u {lambda} subset X and
every p in X cap OD there is elementary j: X -> V_zeta, alpha < crit(j) < lambda, j(lambda) = lambda, j(p) = p.
Proof: least counterexample (zeta, xi, alpha) [p = xi-th OD set] lexicographically; definable from lambda in V_eta for eta in C^(2), eta > zeta
(OD cap V_eta = OD^{V_eta}; counterexample property is Delta_0 in V_{zeta+omega}). Take exacting (Y,j') for (lambda,eta), crit(j') > alpha (R2).
zeta, p, alpha in Y fixed by j'. By elementarity a counterexample X in Y; X subset Y (R5). j'|X: X -> V_zeta elementary, fixes p. Contradiction.

## S2.4 Non-monotonicity above lambda^+ (new remark)
If mu > lambda is measurable, U in X normal on mu, eps < eps' both in B0: take (O5) on X[eps]: j2 exacting with j2(eps) = eps; j = j2|X has eps in B1(j);
so j_{eps',eps}: X[eps'] -> V_zeta is an exacting embedding with j(eps') = eps < eps'. So exacting embeddings can DECREASE ordinals above lambda^+.
(For self-embedding pairs j[X] subset X, j(alpha) >= alpha for all ordinals alpha in X.)  Consequence: Ketonen ranks: only j(o_k(U)) = o_k(j(U));
no inequality between o_k(U) and o_k(j(U)) in general.

## S2.5 PROPOSITION C (Magidor twins; ZFC + supercompact) -- shows O11 is not about exactness
Let delta be supercompact, zeta > delta with cf(zeta) >= delta, W normal fine on P_delta(V_zeta), i = i_W: V -> M, lam any ordinal with delta < lam < zeta, |lam| > delta.
S = {sigma: sigma elementary in V_zeta, sigma cap delta in delta, collapse of sigma is some V_zetabar} in W.
Twin of sigma: sigma' in S with the same (zetabar, deltabar, collapse of lam) and sigma' cap lam != sigma cap lam.
Claim: W-a.e. sigma has a twin. Proof: T = twinless sigma; two elements of T with the same data have the same trace on lam; so {sigma cap lam: sigma in T}
has size <= delta; its union has size <= delta < |lam|; pick a in lam outside; fineness gives T notin W.
So h_sigma = pi_{sigma'}^{-1} o pi_sigma: sigma -> V_zeta elementary, identity on sigma cap V_delta, fixes delta, lam, not identity on sigma cap lam.
hhat = [h_sigma]_W: i"V_zeta -> V^M_{i(zeta)} elementary in M; J = hhat o i: V_zeta -> V^M_{i(zeta)} is elementary, J in M, crit(J) = delta,
J(delta) = i(delta), J(lam) = i(lam), J|lam != i|lam.  [No exactness used.]
COR C1: if e: V_{zeta+1} -> V_{xi+1} is an extendibility embedding (crit delta, e(delta) > zeta), W = derived normal measure, k: V^M_{i(zeta)} -> V_{e(zeta)}
 the factor map, then k o J != e|V_zeta are two elementary embeddings V_zeta -> V_{e(zeta)} with critical point delta, same value at delta, differing below delta^+.
 So "uniqueness of extendibility / supercompactness embeddings between fixed rank initial segments" FAILS in ZFC + extendible: it cannot refute CONF.
COR C2: set-sized analogue of Goldberg 3.5 fails for long embeddings V_zeta -> N (N = V^M_{i(zeta)} closed under <delta-sequences); Goldberg's proof
 breaks at Lemma 3.8 (needs j(beta) < zeta for beta < zeta: "short" embeddings; for short ones with zeta inaccessible the theorem is literally Goldberg's
 theorem in the NBG model (V_zeta, V_{zeta+1})).

## S2.6 PROPOSITION N (type pigeonhole; ZFC) 
If lambda is exacting and zeta' >= lambda+3 then there are X subset X1 elementary in V_zeta', both of size lambda containing V_lambda u {lambda},
and exacting j != j': X1 -> V_zeta' with j|X = j'|X.  Proof: Y exacting domain for V_zeta (zeta > zeta'+omega) with embedding j0 fixing zeta' (O5);
in Y pick wellorder <| of V_zeta', X elementary in (V_zeta', <|) of size lambda, c != c' with the same type over X in (V_zeta', in, <|)
(2^lambda types, |V_zeta'| > 2^lambda). X[c] = Hull(X u {c}) iso X[c'] via iota: t(c,x) -> t(c',x). j = j0|X[c], j' = (j0|X[c']) o iota.
So exacting embeddings are never determined by domain + restriction to V_lambda; only j|(X cap H(lambda^+)) is determined by k = j|V_lambda.

## S2.7 Ultraexact structure
(a) (k, k.k) refute the naive "same full image" uniqueness: if k^+ preserves C_zeta (ultraexact witness) then so does (k.k)^+, and for Xbar in ran(k^+):
    (k.k)^+(Xbar) = k^+(Xbar) but k != k.k. (Analogue of j|M and j(j): M -> j(M).)
(b) TRUE uniqueness (corollary of Goldberg 4.19 inside Xbar): delta extendible < lambda, zeta in C^(3) with V_zeta |= ZFC, j0, j1 ultraexact on the same X,
    critical points > delta, Hull(j0[X] u V_lambda) = Hull(j1[X] u V_lambda)  ==>  j0 = j1.
(c) Fixed sets: in the ultraexact case B = {tail-shift class of the k-orbit of alpha : alpha < lambda} in X has size lambda and is pointwise fixed by j.
    So the "common fixed points" step of Goldberg 3.7 survives; what fails is INTERNALITY: D = {A in X: k in j(A)} is not D' cap X for any D' in X
    (else i_{D'} would be a definable embedding with i_{D'}"lambda in M_{D'}, contradicting Kunen).

## S2.8 ONE-POINT EXTENSION CRITERION (generalizes Theorem A; proof checked)
(X,j) exacting for (lambda,zeta), zeta limit, Z in X, and (H3): cf(zeta) > |Z| or V_zeta |= ZFC. For c in Z: D_c = {A in X cap P(Z): c in A},
X[c] = {f(c): f in X, dom f = Z}. Then (a) X[c] is elementary in V_zeta, is the least elementary submodel containing X u {c};
(b) for c' in j(Z): f(c) |-> j(f)(c') is a well defined elementary map X[c] -> V_zeta iff c' in cap j[D_c];
(c) (X,j) has an exacting extension with c in the domain iff cap j[D_c] is nonempty; every such extension sends c into cap j[D_c].
Theorem A = the case D_c = U cap X for a highly complete U in X.

## S2.9 SATURATION THEOREM (ZFC; new; proof checked twice)
LEMMA K+ (refines R5, 4th clause). (X,j) exacting for (lambda,zeta), rho in X regular > lambda, j(rho) = rho, zeta >= rho+2, S = <S_xi: xi<lambda> in X a partition
of rho cap cof(omega) into stationary sets, T = j(S). L = {beta in X cap rho: cf(beta) = omega, beta = sup(X cap beta)}. Then L cap T_b is nonstationary for
every b in lambda \ j[lambda] (e.g. b = crit j).  Proof: for beta in L, j(beta) = sup j[X cap beta] (cofinal omega-sequence in X + order preservation).
Closure points of alpha |-> sup j[X cap alpha] give a club C with j(beta) <= beta on L cap C. If j(beta) < beta on a stationary set, pick xi_beta in X cap beta
above j(beta): regressive, Fodor gives rho many distinct j(beta) below one xi < rho: contradiction. So j(beta) = beta on L cap C cap C''. A fixed point beta in S_xi
lies in T_{j(xi)}; so L cap C cap C'' misses T_b for b notin ran(j).
THEOREM. lambda exacting, rho > lambda regular, zeta limit >= rho+3 with (H3) for Z = rho, (X0,j0) exacting for (lambda,zeta), |X0| < rho, rho in X0, j0(rho) = rho.
Then there is an exacting (X,j) extending (X0,j0), |X| < rho (|X| = lambda if rho = lambda^+ and |X0| = lambda), such that with beta = sup(X cap rho):
cap j[D_beta] is empty, i.e. NO exacting extension of (X,j) has beta in its domain. (For rho = lambda^+: beta = X cap lambda^+ = eta_X; every extension
(X',j') has X' cap lambda^+ = X cap lambda^+.)
Proof: otherwise build (X_a, j_a), a < rho, X_{a+1} = X_a[beta_a] (S2.8), unions at limits. beta_a is normal, E = {beta_g: g limit} club subset of X*;
E cap cof(omega) subset L(X*), so L cap T_{crit j} is stationary, contradicting K+.
COROLLARIES. (1) Saturated pairs are cofinal among pairs of size lambda. (2) A saturated pair is never the restriction of a pair (X',j') with X in X'
(such a pair has eta_X in X'); but by Osinski every X in V_zeta of size lambda carries such a "full" embedding (restrict an embedding on X' containing X).
So fullness/extendibility at eta_X is a property of j, not of X. (3) If 2^lambda = lambda^+ (true above a strongly compact), every extension of a saturated pair has the same
V_{lambda+1}-part. (4) REFORMULATION (*): Target B  <=>  "delta extendible < lambda => every exacting (X,j) for (lambda,zeta), |X| = lambda, crit(j) > delta,
admits c' < lambda^+ with: for all A in X cap P(lambda^+), (X cap lambda^+ in A iff c' in j(A))". (If cf(X cap lambda^+) < crit(j), c' must be sup j[X cap lambda^+].)
So Target B is an EXTENSION problem at the single point eta_X; Kunen's inconsistency for exacting embeddings is localized there.
This repairs the flawed "maximal pairs" claim of U8(d): maximality w.r.t. the trace on lambda^+ (not w.r.t. inclusion) is what exists for size lambda.

## S2.10 Large domains via indiscernibles (checked)
If nu > lambda cardinal and kappa -> (nu)^{<omega}_{2^lambda} (e.g. kappa = kappa(nu); or kappa = nu Ramsey), then for every zeta0 > kappa there is an exacting
pair for (lambda,zeta0) with |X| = nu. Proof: Y exacting domain for V_zeta (zeta > zeta0+omega), j0 on Y fixing zeta0, nu (O5). In Y: wellorder <|0 of V_zeta0,
X0 elementary in (V_zeta0,<|0) of size lambda, I subset kappa of order type nu indiscernible for (V_zeta0, in, <|0, x)_{x in X0}. EM type Sigma in Y, subset of Y;
j0(Sigma) = EM type of j0(I) over j0(X0) w.r.t. j0(<|0); e: I -> j0(I) order isomorphism; j+(t(c,x)) = j0(t)(e(c), j0(x)) elementary on Hull(X0 u I).
COR: mu > lambda Ramsey => in V_mu there is a PROPER CLASS X* elementary in V_mu with V_lambda u {lambda} subset X*, and elementary j*: X* -> V_mu, crit < lambda = j*(lambda).
So class-sized exacting embeddings j: X -> V are consistent with MK (Kunen's inconsistency does not extend to them); collapse P of X* gives an inner model P of V_mu
with two embeddings P -> V_mu (identity vs kappa_0 critical point on V_lambda): Goldberg-type uniqueness FAILS for embeddings from an inner model into V.
OPEN: in ZFC alone (no Erdos cardinal above lambda), is there an exacting pair with |X| > lambda?

## S2.11 Plan for the final answer (written 2026-12-02)
Main theorems: (1) one-point extension criterion + seeds; (2) saturation theorem + K+ + reformulation (*); (3) obstruction package for set-sized uniqueness:
type pigeonhole (ZFC), Magidor twins (ZFC + supercompact), three relaxations of statement (ii) refuted, long total embeddings non-unique, extendibility embeddings
non-unique; (4) large domains / class pairs; (5) ultraexact: hull-uniqueness (Goldberg inside Xbar), (k, k.k) same full image, non-internality of the generator
ultrafilter, pointwise fixed sets of size lambda; (6) OD-invariance lemma.
Next lemmas: Extension Lemma at eta_X above an extendible (equivalent to Target B by saturation); hull-uniqueness for plain exacting pairs; ZFC large domains.

## S2.12 Final checks done before reporting (2026-12-02)
- Non-internality (S2.7c) re-proved in full: if D = {A in X: k in j(A)} were D' cap X with D' in X, then in V_zeta (|= ZFC) i = i_{D'} is definable,
  Phi: j[X][k] -> Ult, j(f)(k) |-> i(f)(s) is truth preserving, lambda subset ran(Phi) (by elementarity of X: each alpha < lambda is [g] for some g in X),
  hence Phi|V_lambda = id, i|V_lambda = k, s = Phi(k) = k in Ult, so i"lambda in Ult: contradicts Kunen for the definable i.
- (k, k.k): (k.k)^+ o k^+ = k^+ o k^+ on V_{lambda+1}; if k^+ is elementary for (V_{lambda+1}, C_zeta) so is (k.k)^+ (apply k^+ to the statement about k).
  For a code c = k^+(c0) in C_zeta: the two embeddings pi_F^{-1} o k o pi_E and pi_F^{-1} o (k.k) o pi_E have the same domain and the same target submodel.
- Hull uniqueness for ultraexact pairs = Goldberg Lemma 4.16 + Thm 4.14 + Prop 4.10 inside Xbar (needs V_zeta |= ZFC + delta extendible).
- Reading this session: uniq.txt (all), CoverExact.txt lines 321-470, ABGL lines 300-412, ABL lines 345-400, Osinski lines 555-720, sibling notes
  ground-reduction.md, weak-to-exact.md, cover-vs-ultra.md. No web access used in session 2.
- STATUS: partial progress; Target B open. Reporting now.
