# Route B6 (zf-kunen-supercompact): the choiceless side — notes

Started 2026-11-29 (fresh start: no earlier notes file for this route existed).
Convention: "PROVED" = full argument written and rechecked; "CLAIM (unverified)" = not yet rechecked; "DEAD END" = with reason.

## 0. Plan
1. Read L1 Section 6, L3 Section 4, L5 Section 2 (well-ordered collection lemma, Thm 2.10, Remark 2.4, Question 2.5).
2. Read Round 1 attack_choiceless-transfer + its referee reports (r1/, w2/), routeB6/ downloads (Goldberg measurable cardinals & choiceless axioms; Goldberg-Schlutzenberg periodicity; cc_continuum).
3. Try (ii)(a)-(e); then (iii).

## 1. Sources actually read so far (session 1)
- L1 (ABL) Section 6 complete: Def 6.3 (strongly inaccessible in ZF: no cofinal map V_alpha -> kappa), Def 6.4 (Woodin-supercompact:
  for all alpha>kappa exist beta>alpha, transitive N with ^{V_alpha}N subset N, i: V_beta -> N, crit kappa, i(kappa)>alpha),
  Thm 6.6 (Woodin's Q subset V_delta: homogeneous, Sigma_3-definable over V_delta, V[G]_delta |= ZFC, supercompacts/extendibles below delta preserved
  IN V[G]_delta; for lambda in C^(3) with j: V_{lambda+1}->V_{lambda+1}: Q ~ P*R, P=Q_lambda subset V_{lambda+1} inverse limit, P forces lambda-DC,
  R <lambda^+-closed homogeneous, master condition p with j[G_0] subset G_0), Lemma 6.7, Thm 6.5, Conj 6.9.
- L3 (LP1) Section 2.5 and Section 4: Lemma 4.1 (ZF): lambda rank-Berkeley, delta>lambda supercompact, V_lambda < V_delta  ==>  1 forces_{Q_delta} "lambda ultraexacting".
  (Statement recovered from dl/forcing_exacting.txt line 1290; the papers/ file has the conclusion stripped.)
- L5 (Goldberg notes) complete (Remark 2.4, Q 2.5, Def 2.7, Thm 2.8, Lemma 2.9, Thm 2.10, Def 3.1-Thm 3.8, Cor 3.9, proof of 3.6).
- routeB6/meas_choiceless.txt = Goldberg, "Measurable cardinals and choiceless axioms" (arXiv 2106.05916v3), Sections 1-4 read:
  Lemma 2.12 (ZF normality), Prop 2.14 (derived ultrafilters), Thm 2.21/Cor 2.22 (wellordered collection), Thm 3.3 (club filter eta-complete),
  Lemma 3.5, Lemma 3.6 (filter extension + wellorderability of eps-complete ultrafilters on an ordinal), Lemma 3.8/Cor 3.9 (non-splitting
  for any E in a normal fine U), Thm 3.12 (partition into < kappa_U atoms), Lemma 4.6 (j fixes U if it fixes delta and the Ketonen rank of U),
  4.2 (some iterate j_n fixes any given ordinal), Thm 4.7, Thm 4.11-4.13 (atoms).
- r1/attack_choiceless-transfer.json (Round 1, ZFC-side converse; Theorem A/O there) read.

## 2. Basic facts re-derived (all ZF; j: V_zeta -> V_zeta or j: V -> V, kappa = crit j, lambda = kappa_omega(j))
F1 (Woodin non-splitting, general form = Goldberg Lemma 3.8). Let theta be an ordinal, j(theta)=theta, E subset P(theta) with j[theta] in j(E).
   Then there is no kappa-sequence <S_xi : xi<kappa> of pairwise disjoint E-positive subsets of theta.
   Proof: wlog partition (add the leftover to S_0). T = j(S)_kappa is j(E)-positive so meets j[theta]: j(alpha) in T. alpha in S_xi, xi<kappa,
   so j(alpha) in j(S)_{j(xi)} = j(S)_xi, xi != kappa. Contradiction with disjointness of j(S).
   Instances: E = omega-clubs (stationary splitting, any j-fixed theta of uncountable cofinality); E = {A : A omega-club and closed under g}
   for g:[theta]^{<omega}->theta or [theta]^omega -> theta (then j[theta] in E_{j(g)} = j(E_g)); with an omega-Jonsson g the singletons are positive: Kunen.
F2 (ZF + "club filter on lambda^+ is lambda^+-complete and countable intersections of clubs are clubs", e.g. DC_lambda; V_lambda |= AC):
   a scale of length lambda^+ in prod mu_n / fin, or an injection lambda^+ -> P(lambda), gives for each kappa<lambda a kappa-sequence of
   pairwise disjoint stationary subsets of S^{lambda^+}_omega (the fibres alpha |-> f_alpha(n), resp. alpha |-> A_alpha cap kappa_n).
   So under DC_lambda + j: no scale, no injection of lambda^+ into P(lambda) (also follows from Woodin: lambda^+ measurable).
F3 (AC-propagation; easy but important). ZF: if mu is Woodin-supercompact and every V_alpha, alpha<mu, is wellorderable then AC holds
   (N |= "V_{i(mu)} |= AC", V_alpha subset N). Hence if j: V_{lambda+2} -> V_{lambda+2} and V_lambda |= AC then NO mu<lambda is even
   "V_lambda-closed lambda-supercompact". In Woodin's intermediate model V[G_0] (DC_lambda, V_lambda |= ZFC, lifted embeddings) no cardinal below
   lambda is supercompact, although they are in V and again in V[G]_delta: there the supercompactness of mu<lambda is witnessed only by
   embeddings whose domain is an inner model V_gammabar[G|lambdabar] of V[G_0]_gammabar. Similarly: some cardinal below every supercompact mu<lambda
   has no omega-Jonsson function.
F4 (rigidity of ultrafilters, from Goldberg 4.6): for every wellfounded ultrafilter U on an ordinal there is n with j_n(U)=U. Hence no cofinal
   subset of lambda of order type < lambda is definable from ordinals, elements of V_kappa-ish parameters and wellfounded ultrafilters on ordinals:
   lambda is REGULAR in the choiceless analogue of HCD. (In ZFC+CONF lambda is singular in HCD: Blue-Goldberg. So the Blue-Goldberg mechanism is
   exactly what the choiceless model lacks.)

## 3. DEAD ENDS (with reasons)
D1 "Theorem X": derive in ZF a contradiction from "V_gamma-coarsely Berkeley lambda (kappa_omega=lambda) between two supercompacts" by forcing with
   Woodin's Q to get a cover exacting cardinal above an extendible and quoting Blue-Goldberg 3.6 / LP2 Cor 3.3.  FAILS: the ABL/LP lifting argument
   needs the predicate Y to be invariant under the automorphisms of the tail forcing R. For y = a name-evaluation, Y = {x^G : x in Y_0} is not
   invariant; the invariant hull {x^{G'} : G' generic with V[G_0][G']=V[G]} is not small (R has many generics, unlike Prikry forcing in
   Blue-Goldberg Thm 3.5). Explicitly: one would need r in G_1 with j_*(r) in G_1, impossible at j-fixed coordinates carrying non-fixed values.
   What does transfer: exactness relative to GROUND MODEL predicates Y with j:(V_alpha,Y)->(V_alpha,Y). But by homogeneity every OD_Y argument in
   V[G]_delta with Y in V pulls back to V, so the transfer yields no new refutation.
D2 Linear orders (Remark 2.4 / Aspero): any linear order of [lambda]^omega/fin fixed by some j^m (m>=1) is impossible; in particular no finite
   j-invariant set of linear orders. A supercompact gives ultrafilters, hence linear orders of ultrapowers, but nothing shift-invariant mod finite.
   AC_fin-type consequences of "every set linearly orderable" give choice functions on the 2-element orbits {[c_even],[c_odd]} but j moves the
   choice function. No progress on Aspero's question.
D3 Scale / ladder arguments (ii)(b): under DC_lambda all are killed by F2 (lambda^+ measurable). 
D4 Periodicity (ii)(c), Suzuki (ii)(e): j|V_delta is not in L(V_delta) for regular delta (Schlutzenberg, from memory), not definable over V_delta;
   no contradiction with supercompactness found; everything reflects consistently.

---------------------------------------------------------------------------------------------------
## SESSION 2 (2026-12-02): resumed from the notes above. Plan: re-verify F1-F4, D1-D4, then aim at part (iii):
a precise ZF theorem on which choice fragments at lambda^+ / P(lambda) are refuted by j, and whether a supercompact
above lambda can supply them. Re-reading L5, L1 Sec 6, routeB6/meas_choiceless.txt first.

### S2.1 Re-verification of session-1 facts (all rechecked today)
- F1 OK (proof as written is complete: T=j(S)_kappa is j(E)-positive, j[theta] in j(E), so j(alpha) in T for some alpha; alpha in S_xi, xi<kappa;
  j(alpha) in j(S)_{j(xi)}=j(S)_xi, xi != kappa; contradiction). Needs only j: V_{theta+2}->V_{theta+2}-ish and j(theta)=theta.
- F3 OK (if mu supercompact in Woodin's sense and V_mu |= AC then N |= "V_{i(mu)} |= AC", V_alpha in N, so V_alpha wellorderable).
  Same argument: "every set is linearly orderable" propagates from V_mu to V.
- F4 OK given Goldberg meas_choiceless Lemma 4.6 + Section 4.2 (some iterate j_n fixes any ordinal; if j_n(x)=x then j_m(x)=x for m>=n).
- D1-D4 stand (no new idea found against them).

### S2.2 New observations (session 2) -- STATUS: being verified, see S2.3 for the checked statements
Notation: j: V -> V (or j: V_alpha -> V_alpha, alpha large, V_alpha <_{Sigma_1} V), kappa_omega(j)=lambda, delta>lambda Woodin-supercompact,
j(delta)=delta, j_n = n-th application iterate (j_0=j, j_{n+1}=j_n(j_n)); i: V_beta -> N supercompactness embedding (crit delta, N closed under
V_alpha'-sequences); j^i := i(j|V_delta), an elementary self-embedding of V^N_{i(delta)} extending j|V_delta.
(O1) Lemma F. For every omega_1-complete ultrafilter D on an ordinal theta there is n with Fix(j_n) cap theta in D (the sets Fix(j_n) cap theta
     increase with union theta). Together with Goldberg 4.6: for n large, j_n(D)=D and Fix(j_n) cap theta in D.
(O2) Representation lemma. If U is an ultrafilter on X, j(U)=U and j[X] in U, then for every f: X -> Ord, j([f]_U) = [j o f]_U
     (rank in the prewellorder <=_U). So j[ot(eta^X/U)] = { [g]_U : g: X -> j[eta] } is definable from j[eta] and U.
(O3) With Goldberg cc_continuum Thm 3.3 (j[theta_eps] not definable over H_alpha from j[V_gamma], gamma<eps even, and parameters in ran(j)):
     no such U can represent all ordinals < theta_eps by functions X -> eta when eta <=* V_gamma, gamma < eps.
(O4) Consequence under H: for theta >= theta_{delta+2} no normal fine ultrafilter U on P(theta) (ot(sigma)<delta a.e.) has j_n(U)=U and
     j_n[P(theta)] in U; and i(j|V_delta) | theta_{delta+2} != j | theta_{delta+2} for every supercompactness embedding i in ran(j).
(O5) "Theorem U" (Suzuki): for any delta there are alpha, beta and an elementary k: V_alpha -> V_beta extending j|V_delta with k != j|V_alpha
     (else j is definable from the parameter j|V_delta).

### S2.3 MAIN RESULTS OF SESSION 2 (proofs written out; status PROVED modulo the cited published ZF theorems)
Setting: ZF(j) / NBG-AC. j: V -> V nontrivial elementary, kappa_n critical sequence, lambda = sup kappa_n.
Iterates j_0=j, j_{n+1}=j_n(j_n).  Known: (I1) crit(j_n)=kappa_n, kappa_omega(j_n)=lambda. (I2) every ordinal is fixed by some j_n
(Goldberg, meas_choiceless 4.2). (I3) j_n(x)=x => j_{n+1}(x)=x  [j_{n+1}(x)=j_n(j_n)(j_n(x))=j_n(j_n(x))=x]. (I4) j_n(j_m)=j_{m+1}, m>=n.
FF := union_n Fix(j_n)  ("tail-fixed class"; increasing union by I3).
 FF contains Ord, V_lambda, every wellfounded ultrafilter on an ordinal (Goldberg meas_choiceless Lemma 4.6: W <=_k j_n(W) via the Ketonen
 function j_n|P(nu); equal Ketonen rank once j_n fixes nu and |W|_k; Cor 4.4 gives W=j_n(W)), and is closed under definability from
 finitely many of its elements. So HOD_{V_lambda u UU} subset FF (UU = wellfounded ultrafilters on ordinals).

LEMMA F'. If U is a countably complete ultrafilter on a set B subset FF then Fix(j_n) cap B in U for some n.
  (B = increasing union of B cap Fix(j_n).)

LEMMA 1 (covering/pointwise). k: V->V elementary, sigma a set of ordinals with k(sigma)=sigma, zeta in sigma. Then
  zeta in ran(k)  <=>  ot(sigma cap zeta) in ran(k).   [e_sigma = increasing enumeration, k(e_sigma)=e_sigma; zeta=e_sigma(beta);
  beta=k(beta') => zeta=k(e_sigma(beta')); zeta=k(xi) => xi in sigma and beta = k(ot(sigma cap xi)).]

LEMMA 2 (Kunen-type undefinability; = Goldberg cc_continuum Thm 3.3 in the form I checked, via Goldberg-Schlutzenberg Thm 3.21, a ZF theorem:
  "U ultrafilter on X, X x X <=* X, kappa=crit(j_U), alpha>=kappa, j_U[alpha] in M_U  =>  alpha <=* X").
  If k: V->V is elementary with crit(k) < gamma, there is NO function f on V_{gamma+1} with k(f)(k[V_gamma]) cap k(theta_{gamma+2}) = k[theta_{gamma+2}].
  Proof: U' = {A subset V_{gamma+1}: k[V_gamma] in k(A)} has critical point crit(k) (x |-> min(Ord\x) is not constant), and
  <f(x) cap theta_{gamma+2}> is a theta_{gamma+2}-supercompactness sequence for U'; so theta_{gamma+2} <=* V_{gamma+1}: absurd.
  (No parity assumption needed because gamma+1 < gamma+2; crit(k)<gamma is needed, the cc_continuum statement omits it.)

THEOREM 2 (smallness of ordinal ultrapowers). For every ordinal gamma >= lambda, every eta <=* V_gamma (also eta = theta_{gamma+1} when gamma is
  a limit ordinal, e.g. eta = lambda^+ for gamma = lambda, eta = delta^+ for gamma = delta = theta_delta), and every countably complete wellfounded
  ultrafilter W on an ordinal nu:   ot(eta^nu / W) < theta_{gamma+2}.
  Proof: pick n with j_n(W)=W, Fix(j_n) cap nu in W (Lemma F'), j_n fixing gamma, eta, nu; k=j_n, crit(k)=kappa_n<lambda<=gamma.
  rho_W = rank function of (eta^nu, <=_W); k(rho_W)=rho_W.  CLAIM k[theta] = D := { rho_W(g) : g in eta^nu, {a<nu: g(a) in k[eta]} in W }
  where theta = ot(eta^nu/W).  (subset: k(rho_W(g0)) = rho_W(k(g0)) and k(g0)(a)=k(g0(a)) for a in Fix(k) cap nu in W.
   superset: g'(a) := k^{-1}(g(a)) (0 if undefined); k(g') =_W g, so rho_W(g) = k(rho_W(g')).)
  If theta >= theta_{gamma+2} then k[theta_{gamma+2}] = D cap theta_{gamma+2}, and D is of the form k(f)(k[V_gamma]) for
  f(x) = { rho_W(g) : g in eta^nu, {a: g(a) in p[x]} in W }, p: V_gamma ->> eta  (for eta=theta_{gamma+1}, gamma limit: k[eta] is computed from
  k|V_gamma = inverse collapse of k[V_gamma] via the canonical extension to V_{gamma+1}).  Contradiction with Lemma 2.

THEOREM 1. Let delta > lambda be supercompact (Woodin's ZF definition, ABL Def 6.4) and theta >= theta_{delta+2}. Then
 (a) [needs only delta >= lambda an ordinal] no countably complete wellfounded ultrafilter W on an ordinal nu admits e: nu -> [theta]^{<delta}
     (sets of order type < delta) with {a: zeta in e(a)} in W for all zeta < theta.   [g_xi(a)=ot(e(a) cap xi) is strictly W-increasing in xi,
     so ot(delta^nu/W) >= theta >= theta_{delta+2}, contradicting Theorem 2 with gamma=eta=delta.]
     Hence: no countably complete wellfounded fine ultrafilter on P(theta) concentrating on [theta]^{<delta} contains a wellorderable set;
     no such ultrafilter is RK-isomorphic to an ultrafilter on an ordinal; Solovay's lemma (sup injective on a measure one set) fails.
 (b) ([theta]^{<delta}, subset) has NO wellorderable cofinal subset; equivalently [theta]^{<delta} is not a surjective image of V_delta x nu
     for any ordinal nu.   Proof: if B={sigma_a: a<nu} were cofinal, F_B = {A subset nu: exists Z in [theta]^{<delta} with {a: Z subset sigma_a}
     subset A} is a proper delta-complete filter on nu (delta-completeness by V_delta-collection + strong inaccessibility of delta);
     by (d) it extends to a countably complete wellfounded ultrafilter W, which is fine; contradiction with (a).
     Equivalence: from F: V_delta x nu ->> [theta]^{<delta} put sigma_{b,g} = union{F(a,b): a in V_g, ot F(a,b) < g} (b<nu, g<delta).
 (c) So: no inner model of ZFC, not HOD, not HOD_{V_delta}, not HOD_{V_delta u UU_delta} (UU_delta = delta-complete ultrafilters on ordinals,
     the choiceless analogue of Goldberg's HCD(delta)_x) has the delta-cover property; Goldberg's ZFC theorems "V = HCD(kappa)_x" and
     "HCD(kappa) is a weak extender model for kappa supercompact" (uniq. Prop 4.7, Thm 4.13) FAIL above a Reinhardt cardinal.
 (d) [positive, Goldberg's Lemma 3.4-3.6 argument with the fine ultrafilter WW on P(P(nu)) derived from a supercompactness embedding]
     every delta-complete filter on an ordinal extends to a V_delta-complete wellfounded ultrafilter; beta_delta(nu) is wellorderable;
     every member of beta_delta(nu) lies in FF and concentrates on Fix(j_n) for large n.
     V_delta-collection: for X in V_delta and nonempty <A_x: x in X> there is tau <=* V_g (g<delta) meeting every A_x  [i[V_alpha] in N works].
 THEOREM 1 at lambda (ZF + DC_lambda + j): for theta >= theta_{lambda+2}, [theta]^{<=lambda} has no wellorderable cofinal subset
     (uses GS even_ordinals Thm 5.24: lambda^+-complete filters on ordinals extend to lambda^+-complete ultrafilters; Theorem 2 with gamma=lambda,
     eta=lambda^+).  Without DC: no countably complete wellfounded ultrafilter on an ordinal carries a fine map into [theta]^{<=lambda}.
 THEOREM B2 (variant via Lemma 1): no countably complete fine ultrafilter U in FF on a set B subset FF cap [theta]^{<delta}, theta>=theta_{delta+2}.
     [k=j_n with k(U)=U, Fix(k) cap B in U: k[theta_{delta+2}] = {zeta: {sigma in B: zeta in sigma, ot(sigma cap zeta) in k[delta]} in U}.]
     So a tail-fixed supercompactness measure (if any) concentrates on sets sigma that are moved by EVERY iterate.

Why this matters for the route: (i) the only wellorderable objects a supercompact above lambda supplies canonically are ultrafilters on
ordinals; they are all tail-fixed (rigid) and have small ultrapowers (Thm 2); (ii) the supercompactness measures themselves carry no
wellorderable measure-one set, so Solovay/Ketonen/HCD arguments (the mechanism of Blue-Goldberg Thm 3.6) are provably unavailable in the
source model; (iii) the weakest AC-consequence refuted: CP_delta := "[theta_{delta+2}]^{<delta} has a wellorderable cofinal subset"
(and CP_lambda under DC_lambda). A ZF proof of CP_delta from "delta supercompact" would refute Reinhardt-below-supercompact, hence the
hypotheses of ABL Thm 6.5 / LP1 Lemma 4.1.

### S2.4 Other verified small facts
- "Theorem U" (Suzuki): for any delta there are alpha,beta and elementary k: V_alpha->V_beta, k extends j|V_delta, k != j|V_alpha.
- GS (even_ordinals, proof of Thm 4.3) already contains the agreement fact: any continuation of j|V_delta agrees with j on P(eta), eta<delta^{+kappa};
  j has a generator in [delta^{+kappa}, theta_{delta+2}).  (I re-derived this before finding it there: NOT new.)
- Supercompactness continuations: for a supercompactness embedding i, j^i = i(j|V_delta) extends j|V_delta; if i in ran(j_n)(or i in FF) then
  i(j_n|V_delta) != j_n on theta_{delta+2} (Lemma 2).  For the measure U_i on P(theta): j^i = j on theta iff for U_i-a.e. sigma and all zeta<theta,
  ot(sigma cap j(zeta)) = j(ot(sigma cap zeta)); this holds if U_i concentrates on Fix(j).
  For theta = delta^{+xi}, xi<kappa: U_i DOES concentrate on Fix(j) once Fix(j) cap delta in D_i (continuity argument, checked).
- Propagation: for supercompact mu, "V_mu |= AC / DC / every set linearly orderable" each imply the same in V.
- Linear orders: Remark 2.4 shows no k: V_{lambda+2}->V_{lambda+2} fixes a linear order of [lambda]^omega/fin; so none lies in FF, i.e. none is
  definable from ordinals, elements of V_lambda and wellfounded ultrafilters on ordinals. Averaging over an ultrafilter needs an invariant
  FAMILY of orders: not available. Aspero's question untouched.
- Scale (Zapletal) argument is choice-free given a wellordered scale; supercompactness gives only families indexed by P(theta).

### S2.5 DEAD ENDS of session 2
D5 Trying to prove j^i = j beyond delta^{+kappa} (to contradict Lemma 2): breaks at subsets of delta^{+kappa} (cofinality kappa): new generators.
D6 Trying to get a j-invariant supercompactness measure by Ketonen-minimality: only the sup-projection U* is forced to be invariant; the
   generalized Ketonen order on ultrafilters over (P(theta), sup) is wellfounded but equal rank gives only "equal modulo level sets".
D7 Models of "ZF + delta supercompact + not CP_delta" from ZFC large cardinals: symmetric submodels N >= V of V[G] with delta extendible in V[G]
   cannot work (Usuba: grounds are delta-grounds, so V delta-covers).  Model of ZF+DC_lambda+j:V_{lambda+2}->V_{lambda+2}+supercompact above
   from I0+supercompact: not constructed (HOD_{V_{lambda+1}}-type attempts need the inner model to see sharps of V_{lambda+1}).

### S2.6 Final verification pass + refinements (same session)
- Re-checked line by line: Lemma F', Lemma 1, Lemma 2 (read the full proof of GS Thm 3.21 = Lemmas 3.24-3.26 of even_ordinals.txt: pure ZF,
  no DC), Theorem 2 CLAIM (both inclusions), Theorem 1 (a),(b),(d), V_delta-collection, wellfoundedness of WW (choose beta in C^(1)).
- HEADLINE FORM ("Theorem A"): ZF + j: V->V, lambda = kappa_omega(j). For every ordinal delta >= lambda and theta >= theta_{delta+2} = aleph^*(V_{delta+1}):
  no countably complete wellfounded ultrafilter on an ordinal is fine for [theta]^{<delta}. For delta = lambda also for [theta]^{<=lambda}.
  In ZFC the corresponding statement is "no omega_1-strongly compact cardinal <= delta": so Theorem A is the Reinhardt analogue of
  LP2 Thm 3.2 / U5 (cover exacting excludes fine omega_1-complete ultrafilters on P_lambda(mu)).
- Theorem C (ZF+DC_lambda+j): [theta]^{<=lambda} has no wellorderable cofinal subset for theta >= theta_{lambda+2}.  (GS Thm 5.23 for the extension.)
  Point of contact with the literature: GS remark before Thm 5.23 that they cannot prove lambda^+ strongly compact although the filter extension
  property holds; Theorem C/A show the ZFC bridge (wellorder P_kappa(X), or a wellordered cofinal subfamily) is provably unavailable.
- Even levels: with GS canonical extension (Cor 3.12) Theorem 2 gives: for even eps > lambda, eta < theta_eps, W as above: ot(eta^nu/W) < theta_eps.
- Scale (checked): ZF + j: V->V: prod_n kappa_n / fin has no wellordered <*-increasing <*-cofinal sequence of regular length
  (use j_m fixing the length; g(n) = sup j_m[kappa_n] < kappa_{n+1} for n >= m).
- Aspero reformulation (checked): if an ultrafilter on E_lambda = {k: V_lambda -> V_lambda elementary, kappa_omega(k)=lambda} is invariant under
  squaring k |-> k(k), then [lambda]^omega/fin is not linearly orderable (F(k) = [c^k_even < c^k_odd] satisfies F(k.k) = 1-F(k)).
  A countably complete squaring-invariant ultrafilter must concentrate on embeddings having square roots of all finite orders.
- CORRECTION to D7: the Usuba argument is not airtight (grounds need not delta-cover for forcings of size >= delta); what is true:
  small (size < delta) symmetric extensions of ZFC models keep the delta-cover of the ground, so they satisfy CP_delta. No ZFC-relative model of
  "ZF + delta supercompact + not CP_delta" found.
- NEXT LEMMAS chosen for the report: (NL1) no normal fine ultrafilter on P_delta(theta), theta >= theta_{delta+2}, is tail-fixed;
  (NL2) Con(ZFC+I0(lambda)+supercompact above) => Con(ZF+DC_lambda+j:V_{lambda+2}->V_{lambda+2}+supercompact above) [pruning S7];
  (NL3) the only statement on this route that would refute the source hypotheses: ZF |- (delta supercompact => CP_delta at theta_{delta+2}).

### S2.7 Final report submitted (2026-12-02). Summary of status
PROVED (ZF with class j; also for rank-Berkeley lambda with set embeddings j: V_alpha -> V_alpha, alpha limit in C^(1)):
 Thm 2 (smallness), Thm A (no fine ordinal ultrafilters for [theta]^{<delta}, theta >= theta_{delta+2}, delta >= lambda),
 Thm 1(b),(c) (no wellorderable cofinal family in [theta]^{<delta} above a supercompact delta > lambda; failure of delta-cover for every
 inner model of ZFC / HOD_{V_delta} / choiceless HCD), Thm C (same at lambda under DC_lambda), Thm B2, small facts of S2.4/S2.6.
NOT PROVED: any refutation of "Reinhardt + supercompact above"; NL1 (rigidity of supercompactness measures); NL2 (relative consistency of the
 V_{lambda+2}-fragment with a supercompact above); CP_delta from ZF-supercompactness (the exact residual statement).
Cited, read in the local copies: Goldberg meas_choiceless (2106.05916v3) 4.2, Lemma 4.6, Lemmas 3.4-3.6; Goldberg even_ordinals (2006.01084v3)
 Thm 3.21 (+proof), 3.27, 3.30, 3.32, 4.3, 4.19, 5.23; Goldberg cc_continuum (2201.11557) Thm 3.3, 3.4, 7.1, 8.3; uniq (2103.13961v2) 4.3-4.14.
If picking this up: the natural next steps are NL1 and locating the least theta with no wellorderable cofinal family (between delta^+ and theta_{delta+2}).
