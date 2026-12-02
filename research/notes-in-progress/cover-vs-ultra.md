# Route Q3: gamma-cover exacting vs ultraexacting (LP2 Question 2) -- progress notes

(Notes file created at start of this run; no earlier notes existed for this route.)

## Log
- [start] Notes dir was empty. Starting from scratch. Plan: read L5 (Goldberg notes) fully, L4 (LP2) fully, L1 Sections 2-5 (ABL) for ultraexacting consequences; then attack
  (a) cover exacting => ultraexacting?  (b) ultraexacting => gamma-cover exacting for some gamma?  (c) strengths.

## Reading notes (sources actually read)
- L5 Goldberg notes: read in full. Def 3.1 (gamma-cover exacting), Def 3.2, Lemma 3.3, Prop 3.4, Thm 3.5 (Prikry model M_omega[g]: every set in a set of size <= lambda OD from parameters in M_omega; lambda exacting rel. every Y in M_omega), footnote 1: "No cardinal lambda can be lambda-cover ultraexacting, but assuming I0(lambda), if G subset Add(lambda^+,1) is generic, lambda is lambda^+-cover ultraexacting in L(V_{lambda+1})[G]". "Cover ultraexacting" is NOT defined in the notes; natural reading: Def 3.1 plus j|V_lambda in X.
- L4 LP2: read in full. Lemma 2.4 (3): cover exactness <=> every x in some y, |y|<=gamma, with exacting (X,j), x,y in X, j(y)=y. Prop 2.5(2), Prop 3.1, Thm 3.2. Question 2 is one line, no further info.
- L1 ABL: read Section 2 (Def 2.1, Prop 2.2, Lemma 2.3, Thm 2.9, 2.10) and Section 3.1-3.5, 3.7 (Lemma 3.7: ultraexact => (j|V_lambda)_+ is an I1 embedding in X agreeing with j on V_{lambda+1} cap X; Lemma 3.8/3.9: j_gamma in X, omega-club of fixed points; Thm 3.14: regular kappa in (lambda, Theta^{L(V_{lambda+1},E)}) omega-strongly measurable in HOD; Thm 3.30: ultraexact in L(V_{lambda+1},E,G)).

## First observations (to be verified/expanded below)
- O1 (reconstruction of footnote, first half). If (X,j) is an exacting pair with Y in X, j(Y)=Y, |Y|<=lambda, then Y subset X and j[Y] subset Y. If moreover j|V_lambda in X (ultraexact) and Y contains a surjection s: V_{lambda+1} -> lambda^+ and a partition S of S^{lambda^+}_omega into lambda stationary sets, then s, j(s), S, j(S) in X, so ABL Lemma 3.8/3.9 give j_{lambda^+} in X with omega-club C of fixed points in X, and min(C cap T_delta) (delta = crit j, T = j(S)) is a fixed point of j lying in S_alpha cap T_delta with j(alpha)=delta: contradiction. So no lambda is lambda-cover ultraexacting.
- O2 (a) by consistency strength: ultraexacting => I1 (ABL Lemma 3.7) => Con(ZFC+I2); Thm 3.5: Con(I2) => Con(lambda-cover exacting). So cover exacting does not imply ultraexacting unless ZFC+I2 is inconsistent. Want: a DIRECT proof that the Prikry-model cardinal is not ultraexacting, and better: a ZFC theorem "lambda-cover exacting => not ultraexacting"?

## RESUMED RUN (Dec 2) -- earlier run was interrupted after the log above
- [resume] Found the notes above (reading notes + O1, O2 only; no completed proofs). Re-reading L5, L4, L1 Sec 3 to re-verify O1/O2 and then continue with (a), (b), (c).

## Resumed run: results so far (Dec 2, first checkpoint)
Conventions: (X,j) exacting pair for (lambda,zeta); "ultraexact" = moreover k := j|V_lambda in X. "lambda exacting relative to Y" as in Goldberg Def 3.2.
"gamma-cover ultraexacting" (my reading of Goldberg's footnote 1): Def 3.1 with the extra demand j|V_lambda in X.

R-A (re-verified O1; footnote part 1). No lambda is lambda-cover ultraexacting.
  Proof. Take zeta in C^(2) large, a partition S of S^{lambda^+}_omega into lambda stationary sets, Y of size <= lambda containing S and
  an ultraexact (X,j) with Y in X, j(Y)=Y. |Y|<=lambda => Y subset X, so S, j(S) in X. By ABL Lemma 3.11 (E = empty set, gamma = lambda^+)
  there is a surjection s: V_{lambda+1} -> lambda^+ in X with j(s) in X; ABL Lemma 3.8/3.9: j_{lambda^+} in X, C = fixed points of j_{lambda^+}
  is omega-club, C in X, and j_{lambda^+} = j on X cap lambda^+. T = j(S), delta = crit j; T_delta stationary subset of cof(omega) so C cap T_delta
  nonempty, gamma0 = min(C cap T_delta) in X; gamma0 in S_alpha (alpha in X, alpha < lambda); gamma0 = j(gamma0) in T_{j(alpha)} cap T_delta, so j(alpha) = delta. Contradiction.
  (The cover is used ONLY to get j(S) in X.)

Lemma E (general form of the above). (X,j) ultraexact for zeta in C^(2). If S in X is a partition of S^{lambda^+}_omega into mu > crit(j) pieces
  and j(S) in X then some piece of S is nonstationary.

Claim U (every set lies in an ultraexact domain). lambda ultraexacting, zeta > lambda, x in V_zeta, alpha < lambda => there is an ultraexact
  (X,j) for zeta with x in X and crit(j) > alpha. (Osinski-style minimal counterexample: least bad zeta is definable from lambda; take ultraexact (Y,j)
  for a much larger eta; a counterexample x lies in Y; X = Y cap V_zeta works.)

Theorem D (new?). lambda ultraexacting => for every x in V_{lambda+1}, HOD_{x} contains no partition of S^{lambda^+}_omega into lambda stationary sets.
  In particular V != HOD_{V_{lambda+1}}  (contrast ABL: exacting is consistent with V = HOD_{V_{lambda+1}}).
  Proof. Let S_x = least such partition in the canonical wellorder of HOD_{x}. Ultraexact (X,j) for zeta in C^(3) with x in X (Claim U).
  S_x in X; j(S_x) = S_{j(x)} and j(x) = (j|V_lambda)_+(x) in X since j|V_lambda in X. So j(S_x) in X; Lemma E. QED.
  (Same proof for x in L_Theta(V_{lambda+1}) using ABL Lemma 3.12/3.23 to get j|L_gamma(V_{lambda+1}) cap X inside X.)

Lemma C / Theorem F (new, simple). If lambda is exacting and V = HOD_b for some set b, then lambda is gamma-cover exacting for some gamma.
  Proof. theta0 = least rank of such b; B0 = {b in V_{theta0+1} : V = HOD_b} is OD. Given y = t(b0, xi) (definition phi in V_eta), put
  Y = {z : exists b in B0, z is the unique z' with V_eta |= phi(z', b, xi)}. Y is OD, y in Y, |Y| <= |B0|. lambda is exacting relative to every OD set
  (Goldberg Lemma 3.3 with Y = emptyset). Prop 3.4 (2)=>(1). QED.  Same with "ultra".
  Consequence with LP2: exacting above an omega_1-strongly compact => V is not HOD_b for any set b (i.e. V is not a set-generic extension of HOD).

R-B (footnote part 2 reconstructed). Under I0(lambda) with j, W = L(V_{lambda+1})[G], G subset Add(lambda^+,1): lambda is lambda^+-cover ultraexacting in W.
  Sketch: Y_G = {G' : G' Delta G bounded in lambda^+}, size lambda^+. Given X prec V_zeta^W of size lambda (j(zeta)=zeta) with collapse pi: X -> M, g0 = pi(G) = G|eta.
  Some p in G, p <= g0, forces "exists elementary pi': M -> V_zeta[G.] with pi'|V_lambda = id, pi'(g0) = G.". Apply j: j(p) forces the same for j(M), j(g0).
  G' := j(p) cup G|[dom j(p), lambda^+) is generic, W = L(V_{lambda+1})[G'], so in W there is k: j(M) -> V_zeta^W with k(j(g0)) = G'.
  i = k o j o pi: X -> V_zeta^W has i|V_lambda = j|V_lambda and i(G) = G' in Y_G, so i(Y_G) = Y_G. Every y in W is t(G,a,xi) with a in V_{lambda+1}; cover
  Y_y = {t(G',a',xi) : G' in Y_G, a' in V_{lambda+1}}, OD from Y_G. (To be written out carefully.)

(a) by strength (O2 re-verified): ultraexacting => I1 (ABL 3.7) => V_lambda |= ZFC + I2 => Con(ZFC + lambda-cover exacting) (Goldberg Thm 3.5).
  Direct: if lambda is least with I2(lambda) then in M_omega[g] lambda is lambda-cover exacting but there is no I1 embedding at lambda (else I2(lambda') for some lambda'<lambda, absolute to V).

Dead ends / open:
 - (a') "ultraexacting + lambda-cover exacting is contradictory in ZFC": NOT settled. The obstruction: need an ultraexact j with j(Y)=Y for a cover Y containing a wellorder of P(lambda^+); only know j(Y) not in X.
 - U5' re-verified: lambda-cover exacting => no fine omega_1-complete ultrafilter on P_lambda(lambda^+) (P1 + LP2 Prop 3.1 with kappa = lambda, delta = lambda^+).
 - idea under test (Q*): adding a Cohen subset H of regular mu > lambda should kill (<mu)-cover exactness (no small invariant cover of H). Not proved; also unclear whether exactness survives Add(mu,1).
