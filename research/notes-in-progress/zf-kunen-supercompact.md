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
