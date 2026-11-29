# Route Q6 (LP1 Question 2): exacting limits of exacting cardinals -- progress notes

Started: 2026-11-29 (fresh start; notes dir was empty, no earlier notes found).

## Log

- [start] Reading L3 (LP1) Thm 1.3, 1.4, Sec 3.2, Thm 1.6.

## 1. Literature facts read in primary text (LP1 = papers/2609.32338.txt, ABL = papers/2411.11568.txt, ABGL = papers/2509.10254.txt)

- LP1 Q2 (line 195): "Does ZFC prove that a limit of exacting cardinals is not an exacting cardinal?"
- LP1 Thm 1.4 (proof line 1364): under Weak HOD Conj, no exacting limit of exacting cardinals. Proof: HOD^{V_eta} subset HOD,
  exacting cardinals regular in HOD, so V_eta has proper class of singular cardinals regular in its HOD; V_eta has an extendible below a huge; contradiction with HOD dichotomy.
- LP1 Cor 4.2 (ZF_2, line 1424): super Reinhardt ==> set model of ZFC with proper class of ULTRAEXACTING LIMITS OF ULTRAEXACTING cardinals.
  LP1 Thm 4.4: supercompact + totally Reinhardt ==> ZFC model with a regular stationary limit of ultraexacting cardinals.
  CONSEQUENCE: a ZFC proof of "no exacting limit of exacting cardinals" would refute super Reinhardt cardinals in ZF_2. So do not expect a full proof;
  any claimed full proof must be checked against this (sanity constraint S4).
- "lambda is exacting" is Pi_2 in parameter lambda (ABL remark after Lemma 2.3, line 423) -- downward absolute to V_theta for theta in C^(1), absolute for theta in C^(2).
- ABGL Thm 3.4: lambda exacting iff every nonempty OD A subset V_{lambda+1} has x,y in A and nontrivial elementary (V_lambda,x)->(V_lambda,y).
- ABGL Cor 3.10: an ultraexacting lambda can be forced (homogeneous coding far above lambda) to remain ultraexacting with V_lambda subset HOD, hence with NO exacting cardinal below lambda.
- ABL Thm 2.10 (=R3): lambda exacting ==> lambda regular in HOD_{V_lambda}.
- LP1 Thm 1.3 model: I2 ==> set model with proper class of exacting cardinals, none a limit of exacting cardinals.

## 2. First observations (all easy; proofs sketched, to be written carefully later)

Notation: lambda exacting, E = {mu < lambda : mu exacting (in V)}, E* = {mu < lambda : V_lambda |= mu exacting}. e = increasing enumeration of E.

(O1) E subset E* (Pi_2 downward absoluteness to V_lambda, lambda in C^(1)); E in HOD (definable from lambda); for (X,j) exacting pair for (lambda,zeta), zeta in C^(2): E in X, j(E)=E, so k=j|V_lambda has k(E cap a)=E cap k(a).
(O2) [hint in route] If E unbounded in lambda then otp(E)=lambda (else E is an OD cofinal subset of lambda of order type < lambda, contradicting R3). Same for any subset of lambda that is OD from parameters in V_lambda.
(O3) If E unbounded in lambda then for every exacting pair (X,j) for lambda (zeta in C^(2)), E cap crit(j) is unbounded in crit(j) (else E cap kappa_n subset beta for all n by elementarity).
(O4) The alpha-th exacting cardinal has exactly alpha exacting cardinals below it, so in the bounded case every order type occurs trivially; the only real question is the unbounded case, where (O2) says lambda = the lambda-th exacting cardinal.
(O5) [to double check] E* can differ from E: plausible model from I2 (LP1 Thm 1.3 model + coding V_lambda above lambda + Prikry): lambda exacting, V_lambda subset HOD so E empty, but E* nonempty.

## 3. KEY TOOL: Solovay's lemma for exacting embeddings below lambda (proved; LP1 Thm 6.2 uses the same computation for HOD on the "near side")

Setting: lambda exacting, zeta in C^(2), (X,j) exacting pair for (lambda,zeta), kappa_0=crit(j). Then V_lambda subset X, so [delta]^omega subset X for delta<lambda.

(SOL) Let eta<delta<lambda, delta regular uncountable, S=(S_g : g<eta) in V_lambda a partition of S^delta_omega={a<delta: cf a=omega} into V-stationary sets.
Let T=j(S)=(T_g : g<j(eta)), rho=sup j"delta < j(delta). Then  j"eta = { g<j(eta) : T_g cap rho is stationary in rho }.
Proof. cf(rho)=delta>omega. j"delta is unbounded in rho and omega-closed (if a_n<delta increasing with sup a, (a_n) in V_lambda subset X, so j(a)=sup j(a_n)).
(<=) g=j(g0): C club in rho; D={a<delta: j(a) in C} is omega-closed unbounded in delta; pick a in S_g0 cap closure(D), cf(a)=omega so a in D; j(a) in C cap T_g.
(=>) g not in j"eta: every point of j"delta of cofinality omega is j(a) with cf(a)=omega, a in some S_g0, so j(a) in T_{j(g0)}, disjoint from T_g. T_g subset cof(omega). The closure of j"delta in rho is a club whose cof-omega points lie in j"delta. So T_g cap rho nonstationary. QED

(STAR) [main lemma] Let p in V_lambda, mu in (kappa_0,lambda) with cf(mu)=omega (or just cf(mu)<kappa_0), mu REGULAR in HOD_p. Then for every regular delta in (mu,lambda),
HOD_p contains no partition of S^delta_omega into mu V-stationary sets.
Proof. Suppose S in HOD_p is one. zeta in C^(2) => OD_p^{V_zeta}=OD_p cap V_zeta, so j(HOD_p cap V_lambda)=HOD_{j(p)} cap V_lambda; T=j(S) in HOD_{j(p)}.
By (SOL), j"mu is definable from T and the ordinal rho, so j"mu in HOD_{j(p)}. j is continuous at mu (cofinal omega-sequence of mu is in X), so j"mu is cofinal in j(mu)>mu
of order type mu: j(mu) is singular in HOD_{j(p)}. But "mu regular in HOD_p" transfers by elementarity of j to "j(mu) regular in HOD_{j(p)}". Contradiction. QED

Remark: (STAR) is the analogue below lambda of LP2 Prop 3.1 / Round-1 P3 (which use fine omega_1-complete ultrafilters); here the outer exacting embedding j replaces the ultrafilter.
Since V_lambda has <lambda-supercompact cardinals (I3), LP2 Prop 3.1 would give a similar conclusion for mu above the least <lambda-strongly compact; (STAR) is self-contained.

## 4. Consequences (proved; details in final answer)

Def: R = {a : cf(a)=omega and a is regular in HOD_{V_a}}. Exacting cardinals are in R (ABL Thm 2.10). R is Sigma_2-ish definable, j(R cap lambda)=R cap lambda.

(C1) [T_1 <=> an exacting embedding moves an exacting cardinal] E unbounded in lambda iff some (every) exacting pair (X,j) for lambda (zeta in C^(2)) has an exacting mu<lambda with j(mu)!=mu.
     (E bounded => E subset crit(j), since j(E cap kappa_0)=E cap kappa_1 etc.)
(C2) [local far side] If lambda is an exacting limit of exacting cardinals then for every a in V_lambda all sufficiently large regular delta<lambda are omega-strongly measurable in HOD_a
     (HOD of V, not of V_lambda). Proof: pick j with crit > rank(a), mu in E above crit(j); (STAR) with p=a; any regular delta in (2^mu, lambda) works.
(C3) [Fodor step] If HOD_a has no partition of S^delta_omega into mu stationary sets (mu<delta regular... ) then {alpha in S^delta_omega : alpha singular in HOD_a} is NONSTATIONARY.
     Proof: else by Fodor cf^{HOD_a}(alpha)=theta on a stationary T in HOD_a; with (c_alpha: alpha in T) in HOD_a cofinal maps theta->alpha, some xi<theta has
     f(alpha)=c_alpha(xi) unbounded on stationary sets; B={b: f^{-1}{b} stationary in V} in HOD_a is unbounded in delta; gives delta many disjoint V-stationary sets in HOD_a.
(C4) [omega-club of HOD_{V_alpha}-regular points] If lambda is an exacting limit of exacting cardinals, (X,j) as above, delta in (kappa_0,lambda) inaccessible limit of E (e.g. delta=kappa_n, n>=1),
     then there is a club C subset delta with: every alpha in C of cofinality omega is regular in HOD_{V_alpha} (i.e. C cap cof(omega) subset R).
     For arbitrary regular delta in (mu,lambda), mu in E above kappa_0: omega-club many alpha<delta are regular in HOD_{V_mu}; e.g. delta=mu^+ gives (mu^+)^{HOD_{V_mu}}<mu^+.
(C5) [dichotomy at an exacting cardinal] For lambda exacting exactly one holds:
     NEAR: R cap lambda bounded in lambda  <=> exists a in V_lambda with unboundedly many regular delta<lambda NOT omega-s.m. in HOD_a  (then j|eta in HOD_a for all eta<lambda, all exacting j with a in V_crit(j), by LP1's argument)
     FAR:  R cap lambda unbounded <=> for all a in V_lambda all suff. large regular delta<lambda are omega-s.m. in HOD_a <=> R cap crit(j) contains an omega-club of crit(j) for every exacting j.
     Exacting limits of exacting cardinals are on the FAR side.
(C6) no exacting mu in (kappa_0,lambda) is gamma-cover exacting for gamma<lambda (uses Round-1 P1, unrefereed: re-verify) -- to be checked.

## 5. Dead ends / obstructions noted so far
- A full ZFC refutation would refute super Reinhardt cardinals (LP1 Cor 4.2). All far-side properties above hold in the choiceless-derived models as far as one can tell.
- Reflection "lambda in F => V_lambda |= exists exacting limit of exacting" would give inconsistency by Goedel II; no way to get it: exactness of a limit alpha of exactings needs
  a point of an ANALYTIC OD set, tree arguments (ABGL Prop 5.9) only give I3-embeddings respecting closed OD predicates (E-preserving I3 at some lambda'<lambda in E': yes, via HOD_{V_lambda} where lambda is regular).
- E^{V_lambda} != E is consistent: (i) from I2 [LP1 Thm1.3 model + McAloon coding above lambda + Prikry]: lambda exacting, V_lambda subset HOD (so E empty) but E^{V_lambda} nonempty [needs careful check];
  (ii) if lambda is an ultraexacting limit of exacting cardinals, ABGL Prop 3.9 forcing gives lambda ultraexacting, no exacting below, V_lambda |= proper class of exacting cardinals.
  So LP1 Thm 1.4 is really about F* = {lambda exacting : E^{V_lambda} unbounded} which is strictly weaker than F; the V-level far side (C2) holds for F but fails for F*\F in (ii).
- Osinski Lemma 5.2 (read in dl/t_2609.25291.txt lines 557-591): every X elementary in V_zeta of size lambda containing V_lambda and lambda is the domain of an exacting embedding with crit above any alpha<lambda. Proof checked.
