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
