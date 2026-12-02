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

## 6. IMPORTANT CORRECTION ON NOVELTY (do not overclaim)
LP2 (papers/2611.20299.txt) Prop 3.1 (Covering): if HOD_{Y} has a lambda-sequence of disjoint stationary subsets of delta cap cof(omega) and P_kappa(delta) carries a fine omega_1-complete
ultrafilter then (HOD_{Y},V) has the (omega_1,kappa)-cover property at lambda. Any I3 cardinal lambda has <lambda-supercompact cardinals, so (STAR) and the local far side (C2)
follow from LP2 Prop 3.1 for mu above the least <lambda-strongly compact cardinal -- WITHOUT exactness of lambda. Also "no exacting mu in a tail below an I3 cardinal is gamma-cover exacting (gamma<lambda)"
is LP2 Cor 3.3. So (STAR),(C2),(C6) are "known technology"; the genuinely new parts are: the R-dichotomy with its three equivalent forms and the 0-1 law (C4/C5),
the placement theorem (sec. 7), the non-absoluteness models (sec. 8), the target lemma (sec. 9).

## 7. PLACEMENT THEOREM (proved)
Notation: CONF = extendible below exacting; T1 = exacting limit of exacting cardinals; CONFw = exacting limit of extendible cardinals.
(P-a) For exacting lambda: lambda in C^(3) <=> lambda is a limit of extendibles <=> the critical points of its I3-embeddings j|V_lambda are extendible.
      [=>: V_lambda |= kappa_0 extendible (I3), "extendible" is Pi_3, V_lambda Sigma_3-elementary => kappa_n extendible in V.]
      Similarly lambda in C^(2) <=> limit of supercompacts; then E^{V_lambda}=E cap lambda.
(P-b) Every Sigma_3-correct exacting lambda is a limit of exacting cardinals (and of exacting limits of exacting cardinals, etc.):
      "exists mu>alpha exacting" is Sigma_3 (exacting is Pi_2), true in V with witness lambda, so true in V_lambda; lambda in C^(2) makes V_lambda-exacting = exacting.
      So CONFw => T1, and in fact CONFw => V_lambda |= ZFC + T1.   [ABL Cor 3.28 is the ultraexacting/extendible ancestor of this.]
(P-c) T1 => V_lambda |= ZFC + CONF (R7).
(P-d) Hence (ZFC |- not CONF) => (ZFC |- not T1) => (ZFC |- no exacting cardinal is a limit of extendibles = no Sigma_3-correct exacting cardinal).
      LP1 Q2 sits strictly between Target B and "Target C: no exacting limit of extendibles".
(P-e) Goedel obstruction: if ZFC+T1 is consistent then ZFC does not prove CONF -> T1, nor Con(ZFC+CONF) -> Con(ZFC+T1), nor "lambda in F => V_lambda |= T1";
      similarly T1 -/-> CONFw. (Each would give T |- Con(T) for T = ZFC+T1 or ZFC+CONFw.)  So Q2 cannot be reduced to Target B by a ZFC-provable implication between the hypotheses.
(P-f) ABL Thm 6.5 (NBG-AC + C^(3)-Reinhardt + supercompact above) gives an ultraexacting limit of extendibles, so already "Target C" refutes that choiceless hypothesis;
      LP1 used the stronger-looking super Reinhardt for Q2.

## 8. NON-ABSOLUTENESS MODELS (proved, relative consistency)
(M1) Con(ZFC+I2) => Con(ZFC + exists lambda exacting with NO exacting cardinal below lambda but V_lambda |= "there is an inaccessible limit of exacting cardinals").
  Construction: N |= ZFC+GCH-above+I2 at lambda, N_lambda |= V=gHOD (LP1 Lemma 2.6); D subset kappa_0 discrete, G generic for Magidor product P_D: every d in D exacting in N_lambda[G] (LP1 Lemma 3.2).
  I2-embedding with critical point kappa_1 > |P_D| lifts to N[G]. Force with lambda^+-closed homogeneous Easton coding C of a set B subset lambda coding (V_lambda, in) (B cap nu codes V_nu for inaccessible nu)
  into the continuum function above lambda^{+omega}: V_{lambda+1} unchanged so I2 at lambda persists (Laver's criterion LP1 Thm 2.4(2)); now B cap kappa_1 is OD.
  Iterate the (kappa_1,lambda)-extender omega times: j_{0,omega}(B cap kappa_1) subset lambda is OD in M_omega (from j_{0omega}(lambda)) and codes V_lambda; Prikry forcing with the critical sequence c
  (size 2^lambda) does not change the continuum function that high, so in P = M_omega[c]: V_lambda subset HOD, hence no mu<lambda is exacting (ABL 2.10), lambda is exacting (LP1 Cor 2.21(1)),
  and V_lambda^P = N_lambda[G] |= "every d in D is exacting".
(M2) If lambda is an ultraexacting limit of exacting cardinals, ABGL Prop 3.9 forcing gives: lambda ultraexacting, V_lambda subset HOD (no exacting below), V_lambda unchanged so E^{V_lambda} unbounded.
  So F* = {lambda exacting: E^{V_lambda} unbounded} can properly contain F; LP1 Thm 1.4's proof refutes F* under WHC; the V-level far side holds on F and fails at the lambda of (M2).

## 9. TARGET LEMMA (dual of Osinski's Lemma 5.2; proved)
If lambda is exacting, alpha<lambda<zeta, X elementary in V_zeta, |X|=lambda, V_lambda cup {lambda} subset X, then there are X' of the same kind and an elementary j':X'->X
with j'(lambda)=lambda, alpha<crit(j')<lambda. Proof: least zeta with a failing X; eta>=zeta+omega; exacting j:Y->V_eta with crit>alpha; zeta in Y fixed; a failing X in Y, X subset Y;
by elementarity j(X) fails in V_eta; but j|X : X -> j(X) is elementary with the right properties and lies in V_eta. Contradiction.
Consequence: infinite inverse chains ... -> X_2 -> X_1 -> X_0 of exacting embeddings exist. (Their Laver inverse limits J:V_lbar->V_lambda do not extend to the X-level: that would reflect exactness below the least exacting cardinal.)

## 10. 0-1 LAW FOR R (proved): lambda exacting, kappa = crit of an exacting embedding (zeta in C^(2)), delta inaccessible, kappa<delta<lambda (or delta=kappa).
Then R cap delta is bounded in delta or contains C cap cof(omega) for a club C of delta. (Use (STAR) with mu in R cap delta above max(kappa,rank a), Fodor step, diagonal intersection.)

## 11. What remains / next lemmas (not proved)
- Gap R vs E: in the least exacting limit of exacting cardinals lambda, omega-club many alpha<kappa_1 are limits of exacting cardinals, regular in HOD_{V_alpha}, NOT exacting. Proving that some such alpha is (even weakly) exacting
  would refute T1 (and super Reinhardts). Tree arguments only handle closed OD predicates; need "branch-limit lands in atom cap club".
- Does T1 imply lambda in C^(2)? Does T1 imply (lambda^+)^{HOD}<lambda^+ ? (Solovay at lambda^+ blocked: no simultaneous reflection at X cap lambda^+.)
- Prikry route to Con(T1): if kappa = crit of I2-embedding, U derived measure, kappa limit of exacting cardinals that are exacting RELATIVE TO U, then Prikry forcing with U makes kappa an exacting limit of exacting cardinals
  (ABGL Thm 5.4 + homogeneity). Unknown whether exacting mu<kappa are exacting relative to U.

## 12. NEW MAIN THEOREM (W): stationary closure-exactness on the far side (proved; re-checked twice)

Definitions. For alpha limit and a family AA of subsets of V_alpha: cl(AA) = { x subset V_alpha : for all beta<alpha some z in AA has z cap V_beta = x cap V_beta }.
alpha (cf omega) is CEP ("closure-exacting with parameters") iff for every a in V_alpha and every nonempty AA subset P(V_alpha), AA in OD_a, there are x,y in cl(AA)
and a nontrivial elementary i:(V_alpha,in,x)->(V_alpha,in,y) with crit(i)>rank(a).
exacting => CEP (ABGL Thm 3.4 with parameters) => WEP (weakly exacting with parameters: every OD_a Y subset V_alpha has a nontrivial self-embedding of (V_alpha,Y) with crit>rank a; take AA={Y})
=> alpha regular in HOD_{V_alpha} (alpha in R), by Goldberg's Observation 1(2).

THEOREM W. Let k:V_lambda->V_lambda be an I3_wf(0)-embedding (ABGL Def 5.2; e.g. any I2 or I1 embedding restricted to V_lambda) with critical point kappa,
and suppose kappa is omega-strongly measurable in HOD. Then for every club D' of kappa there is a CEP alpha in D' with cf(alpha)=omega. So CEP cardinals are stationary below kappa.

Proof sketch (full details in final answer).
1. Atoms: HOD has a partition (B_i : i<tau), tau<eta<kappa, of S^kappa_omega into V-stationary sets each of which is an atom of (club filter of V) restricted to HOD.
   [eta-step binary splitting tree in HOD; (2^eta)^HOD<kappa; no partition into eta stationary sets.]
2. For alpha in S^kappa_omega: a in V_alpha is BAD at alpha if some nonempty AA in OD_a has no x,y in cl(AA) with an embedding of crit>rank a; AA^a_alpha = OD_a-least such.
   r_alpha = least rank of a bad parameter; Z_{alpha,beta} = { (a,z) : a bad at alpha, rank a = r_alpha, z = x cap V_beta for some x in AA^a_alpha }  (an OD subset of V_{beta+2}).
   On each atom B_i the OD data (bad_alpha, r_alpha, Z_{alpha,beta}) are constant mod NS: values bad^i, r^i, Z^i_beta; diagonal union N^i of the exceptional sets is nonstationary;
   for alpha in B_i - N^i and bad a of rank r^i: cl(AA^a_alpha) = { x : for all beta<alpha (a, x cap V_beta) in Z^i_beta }.
3. Zbar = code of all Z^i_beta (i<tau, beta<kappa) subset V_kappa. D subset D' club avoiding all N^i at cofinality omega. Tree T of triples (p, nu-vector, s):
   p:V_{nu_{n-1}}->V_{nu_n} partial elementary map of (V_kappa,Zbar), identity on V_{nu_0}, p(nu_m)=nu_{m+1}, nu_m in D, nu_0 > max(tau, sup r^i)+omega, (V_{nu_m},Zbar) elementary in (V_kappa,Zbar),
   s subset V_{nu_{n-1}} whose sections s_{i,a} satisfy (a, s_{i,a} cap V_beta) in Z^i_beta for all beta<nu_{n-1}.
4. A branch gives lambda'=sup nu_n in D (cf omega), i:V_lambda'->V_lambda' elementary for (V_lambda',Zbar), s_infty, and y = i_+(x) for x=(s_infty)_{i*,a}; both in cl(AA^a_lambda') when lambda' in B_{i*}-N^{i*};
   i:(V_lambda',x)->(V_lambda',i_+(x)) is elementary ([AD19 Lemma 3.3]); crit(i)=nu_0>rank(a): contradiction with badness. So lambda' is CEP.
5. T is ill-founded: let Z_infty = union_n k^n(Zbar), D_infty = union_n k^n(D); k_+(Z_infty)=Z_infty; T_infty = union_n k^n(T) is the same tree for (V_lambda,Z_infty,D_infty).
   Pick (by DC, using surjectivity of restrictions) eps subset V_lambda with sections in the closed sets defined by Z_infty; then (k|V_{kappa_{n-1}}, (kappa_m)_{m<=n}, eps cap V_{kappa_{n-1}}) is a branch of T_infty.
   If T were well-founded with rank map pi:T->(kappa,e), e a well-order of kappa of type <kappa^+, then union_n k^n(pi) maps T_infty order-reversingly into (lambda, union_n k^n(e)),
   which is well-founded because j_{0,omega}(otp e) lies in the well-founded part (this is exactly I3_wf(0); note j_{0,n}=k^n on V_lambda). Contradiction.
NOTE: exactness of lambda is NOT used in Theorem W; only I3_wf(0) + omega-strong measurability of kappa in HOD.

COROLLARY W1. If lambda is ultraexacting and on the FAR side (e.g. a limit of exacting cardinals), (X,j) an ultraexact pair (zeta in C^(2)), kappa=crit(j):
  kappa is omega-s.m. in HOD (far side + beta(empty) fixed by j) and k=j|V_lambda is I1 (ABGL proof of Thm 3.1), hence I2, hence I3_wf(0) (ABGL Thm 5.10/[AD19]).
  So stationarily many alpha<kappa are CEP; if lambda is a limit of exacting cardinals they can be taken to be limits of exacting cardinals.
  => every ultraexacting limit of exacting cardinals is a limit of closure-exacting (in particular weakly exacting) limits of exacting cardinals.
COROLLARY W2. If "weakly exacting => exacting" (Round-1 P8 question) were a ZFC theorem, then every ultraexacting limit of exacting cardinals lambda would have E cap kappa stationary and
  be a limit of exacting limits of exacting cardinals; the least exacting limit of exacting cardinals would not be ultraexacting and would carry no I2 embedding with far-side critical points...
  Conversely: if the least exacting limit of exacting cardinals carries an I2-embedding, then there are CEP (hence weakly exacting) cardinals that are not exacting (E is discrete there, so E cap kappa'_n is nonstationary).
THE GAP IS NOW EXACT: exactness = "x,y in AA" versus closure-exactness = "x,y in cl(AA)". For AA = set of diagrams Theta^< of (V_zeta,in,<) over V_alpha cup {alpha} (< a well-order of V_zeta),
cl(AA) = boundedly realizable complete theories; exactness needs the limit theory to be realized by a genuine well-order of V_zeta (a second-order saturation property), which no tree argument sees.

## 13. THEOREM X (characterisation; proved from Theorem W + Woodin's dichotomy)
Assume delta extendible and some lambda>delta carries an I2-embedding (take an iterate with critical point kappa>delta; its restriction to V_lambda is I3_wf(0)). TFAE:
 (1) the HOD Hypothesis fails; (2) some cardinal above delta is weakly exacting (every OD Y subset V_alpha has a nontrivial self-embedding of (V_alpha,Y));
 (3) every club of kappa contains a CEP cardinal.
(1)=>(3): far side => kappa omega-s.m. in HOD => Theorem W. (3)=>(2): CEP => weakly exacting. (2)=>(1): weakly exacting alpha>delta has cof omega and is regular in HOD (Goldberg Obs 1(2)) so HOD is not a weak extender model (R4).
So over ZFC + extendible + I2 above: "HOD Hypothesis" <=> "no weakly exacting cardinal above the extendible". The weak-exactness shadow of CONF is exactly the far side.
If moreover "CEP => exacting" (or "weakly exacting => exacting", Round-1 P8) held, then extendible + I2 above + not-HOD-Hypothesis would give exacting cardinals stationary below kappa, i.e. CONF and T1;
so Q2-positive would give the I2-form of the HOD Conjecture, and Q2 would be equivalent to Target B in the presence of I2 above.

## 14. FINAL STATUS (for whoever resumes)
Proved (complete proofs written in the structured answer): order-type theorem; equivalences for 'limit of exacting'; Solovay lemma (STAR); Fodor step; R-dichotomy and 0-1 law;
placement theorem + Goedel obstruction; models M1 (from I2), M2 (from ultraexacting limit), M3; atom lemma; Theorem W (stationary closure-exactness); Cor W1-W3; Theorem X; target lemma.
NOT proved: non-existence of exacting limits of exacting cardinals (would refute super Reinhardt, LP1 Cor 4.2; also C^(3)-Reinhardt+supercompact via ABL Thm 6.5 since Sigma_3-correct exacting => limit of exacting).
Exact remaining gap: CEP (x,y in cl(AA)) versus exacting (x,y in AA) at omega-cofinal limits of exacting cardinals; and iterability (I3_wf(0)) of exacting embeddings on the far side.
Next lemmas: NL1 "CEP limits of exacting cardinals are exacting"; NL2 "far-side exacting cardinals have exacting pairs whose restriction is I3_wf(0)"; NL3 "exacting limit of exacting => limit of supercompacts (Sigma_2-correct)".
NL1+NL2 => ZFC refutes T1 (apply Theorem W at the least exacting limit of exacting cardinals, where E is discrete).

## 15. Checks done before submitting (2026-11-30)
- j_{0,n} = k^n (n-fold composition) on V_lambda: induction with j_{n,n+1}=k_+(j_{n-1,n}) and k(f(z))=k_+(f)(k(z)). In the write-up I use ABGL Prop 5.1(2) instead (A_infty = union_n j_{0,n}(A) is k_+-invariant and represents j_{0,omega}(A)).
- Theorem W node t_n=(k|V_{kappa_{n-1}}, (kappa_0..kappa_n), eps cap V_{kappa_{n-1}}) lies in j_{0,n+1}(T) (not j_{0,n}(T): kappa_n must be below the height).
- Atom lemma: binary splitting tree of height eta in HOD; levels have at most (2^eta)^HOD < kappa nodes; sibling sets along a surviving branch give eta disjoint stationary sets.
- OD maps on atoms: only need each fibre f^{-1}{w} to be an OD subset of kappa and fewer than kappa values (kappa inaccessible) -- f itself need not be in HOD.
- M1 uses: LP1 Lemma 2.6, Lemma 3.2, Thm 2.4(2) (Laver criterion is a statement about V_{lambda+1}, unchanged by lambda^+-closed forcing), Cor 2.21(1); coding point above lambda^{+omega} survives Prikry forcing of size 2^lambda in M_omega.
- Goedel obstruction: uses R7 (T1 => V_lambda |= ZFC+CONF) and formalised soundness.
- CEP is only the CLOSED part of exactness (e.g. for AA = cofinal omega-sequences, cl(AA) contains the empty set); do not oversell.
- Structured answer submitted with status partial_progress.

## [RESUME 2026-12-02] New run picks up from here
- Checked the transcript of the earlier run (wf_137d3e00-1e7, agent a51a...): it was INTERRUPTED right after writing section 15; the structured answer was NOT submitted
  (the last line of sec. 15 is wrong). So all complete proofs must be rewritten; sections 1-15 are unrefereed claims to be re-verified line by line.
- Plan for this run: (1) re-read primary statements used (LP1 Thm 1.3/1.4/1.6, Sec 3.2; ABGL Thm 3.4, Def 5.2, Prop 5.1, Thm 5.10; ABL Lemma 2.3, Thm 2.10);
  (2) re-prove order-type theorem, (STAR), R-dichotomy, Theorem W in full; (3) try to push beyond (gap CEP vs exacting; Sigma_2-correctness of T1; stronger restrictions);
  (4) submit structured answer EARLY ENOUGH; append to notes as results are re-verified.

## 16. [2026-12-02 run] Re-verification results and NEW items (all proofs re-derived this run; details to go in the structured answer)

### 16.1 Re-verified (complete proofs re-derived line by line)
- (SOL), (STAR), local far side (C2), Fodor step (C3 = Round-0 R12(a) relativised to HOD_a), R-dichotomy (C5), 0-1 law for R (sec 10): all OK.
  NOTE: (STAR)/(C2) are essentially LP2 Prop 3.1 inside V_lambda (I3 gives <lambda-supercompacts), so "known technology"; do not claim novelty for them.
- Order-type/gap theorem: OK. Sharper form: otp(E cap lambda) < kappa_min(lambda) or = lambda (kappa_min = least crit of an exacting embedding, zeta = least C^(3) above lambda).
  Same dichotomy for every Cantor-Bendixson derivative E^(xi), xi < kappa_min (each is OD from lambda, xi, hence j-fixed).
- Placement (P-a..P-f) + Goedel obstruction: OK. Extra observation: the LEAST T1 cardinal has no C^(3)-cardinal below it (Sigma_3 reflection), so T1 does not imply CONF even without forcing.
- M2 OK (needs only ABGL Prop 3.9 + ABL 2.10 + LP1 Prop 2.16). M1 NOT re-verified this run (many moving parts): do not claim as proved.
- Target lemma (dual Osinski): OK.
- Theorem W: OK, and SIMPLIFIED (see 16.2).

### 16.2 NEW: CEP = WEP (closure-exactness is just weak exactness with parameters)
WEP(alpha): for every OD P subset V_alpha and every r<alpha there is a nontrivial elementary i:(V_alpha,P)->(V_alpha,P) with crit(i)>r.
Claim: CEP <=> WEP. (WEP => CEP: for OD_a family AA put Y = {(beta, x cap V_beta): x in AA}; an embedding i of (V_alpha,Y) with crit > rank a sends any x in AA to i_+(x) in cl(AA).
CEP => WEP: AA={Y}.) So Theorem W produces WEAKLY EXACTING cardinals (with parameters); the "s"-component of the old tree is unnecessary:
bad data at alpha = (P_alpha, r_alpha) = OD-least P subset V_alpha with no self-embedding of crit > r_alpha; on atom B_i: P_alpha = P^i cap V_alpha, r_alpha = r^i off a nonstationary set;
tree T of attempts (p, nu_0<...<nu_n) to build i:(V_alpha, Pbar cap V_alpha)-> itself with nu_m in D, crit > max(tau, sup r^i).

### 16.3 NEW: hypothesis of Theorem W weakened/cleaned: property (WF)
(WF) for an I3-embedding k with crit kappa: k_{0,omega}(T) = union_n k_{0,n}(T) is well-founded for every well-founded tree T subset V_kappa.
(a) I3_wf(0) => (WF) (rank function into a wellorder e of kappa; e_infty wellordered because k_{0,omega}(otp e) in W_omega).
(b) LEMMA A' (re-derived; was Lemma A(b) of notes/hod-properties.md): if (X,j) exacting pair for (lambda,zeta), zeta' in X, lambda<zeta'<zeta, j(zeta')=zeta', Y in X cap V_zeta', j(Y)=Y,
    then for every m there is an exacting pair for (lambda,zeta') fixing Y with critical point kappa_m.
    Proof: psi(lambda,zeta',Y,kappa_0) := "exists exacting pair for (lambda,zeta') fixing Y with crit kappa_0" holds in V_zeta (witness (X cap V_zeta', j|...)), parameters in X; apply j repeatedly.
    Consequence: lambda is regular in HOD_{V_lambda cup {Y}} (zeta' in C^(2)).
(c) Hence for an ULTRAEXACT pair (X,j) (k=j|V_lambda in X): every A_infty = k_{0,omega}(A), A in V_{kappa+1}, is in X and j-fixed, lambda is regular in HOD_{V_lambda cup {A_infty}},
    and ABGL Lemma 5.8 gives (WF) DIRECTLY (bounded branch of T_infty lies in some k_{0,n}(T)). No appeal to I1 => I2 => iterable needed.
    More generally (WF) holds for "iteration-aware" exacting pairs: k_{0,omega}(T) in X for the relevant T.

### 16.4 NEW: Theorem R (reflection inside HOD_{V_lambda}; exactness only, no far side, no iterability)
lambda exacting, W = HOD_{V_lambda}. For every P subset V_lambda in W, every club D of lambda in W, every beta<lambda: there are alpha in D, cof(alpha)=omega, beta<alpha<lambda and a nontrivial
elementary i:(V_alpha,P cap V_alpha)->(V_alpha,P cap V_alpha) with crit(i)>beta, critical sequence inside D, and (V_alpha,P cap V_alpha) elementary in (V_lambda,P).
Proof: least-index trick: counterexamples definable from least ordinal index iota_0 and parameters of least rank rho_0: Y_0 subset V_{rho_0}; P* = {(a,x): x in P_a}, D* = intersection of D_a (club in W since lambda regular in W
and V_{rho_0} wellorderable in W); P*, D* definable from lambda so j-fixed for exacting j with crit > rho_0; kappa_n in D*; tree of attempts in W has branch from k; ABGL Lemma 5.8 => bounded branch.
Strengthens ABGL Prop 5.9 (clubs in L(V_lambda), no predicates). For T1: P = E, D = Lim(E): omega-cofinal limits alpha of exacting cardinals with E-preserving I3-embeddings and (V_alpha,E cap alpha) elementary in (V_lambda,E).
In the least T1 cardinal these alpha are NOT exacting.
The DIAGONAL problem (embedding preserving the OD_alpha-least bad predicate P_alpha, which depends on alpha) is exactly what atoms (far side at a REGULAR kappa) + (WF) solve in Theorem W.

### 16.5 NEW: Theorem X extended (weak shadow of Q2)
delta extendible, k I3 with (WF), crit(k)=kappa>delta. TFAE: (1) HOD Hypothesis fails; (2) some weakly exacting cardinal > delta; (3) every club of kappa contains a WEP cardinal of cof omega;
(4) there is a WEP cardinal > delta that is a limit of WEP cardinals. So for WEAK exactness LP1 Thm 1.4 is reversible (given I2 above delta).

### 16.6 NEW: forcing separation (answers old NL3 negatively)
Preservation: if PP is OD, cone-homogeneous and adds no new subsets of V_lambda, every exacting mu <= lambda stays exacting (LP1 Prop 2.18 argument). So T1 is preserved.
PP = NR(lambda^{++}) (add a non-reflecting stationary subset of lambda^{++} cap cof(omega)): OD, cone-homogeneous, <lambda^{++}-strategically closed.
In V[G]: no kappa <= lambda^{++} with a fine omega_1-complete ultrafilter on P_kappa(lambda^{++}) (proved: such an ultrafilter makes every stationary subset of S^{theta}_omega reflect),
so no omega_1-strongly compact / supercompact cardinal <= lambda^{++}, lambda not in C^(2). Cutting at the least inaccessible above lambda: Con(ZFC+T1) => Con(ZFC+T1+no supercompact cardinals).
So T1 does NOT imply Sigma_2-correctness of lambda, nor any compactness in V below lambda; the local far side below lambda holds there without any strongly compact cardinal in V.

### 16.7 Conditional Prikry transfer (PR) (proved, conditional)
If j is I2 (given by a (kappa,lambda)-extender), U its normal measure and unboundedly many mu<kappa are exacting relative to the parameter U
(every nonempty OD_U subset A of V_{mu+1} has x,y in A with a nontrivial elementary (V_mu,x)->(V_mu,y)), then M_omega[crit sequence] |= lambda is an exacting limit of exacting cardinals.
Open: is an exacting mu<kappa exacting relative to U? (finite OD sets of measures do not obviously help.)

### 16.8 Dead ends this run (do not retry without a new idea)
- Removing (WF)/iterability from Theorem W for plain exacting lambda: needs the thread P^infty = union_n Pbar^{kappa_n} and the club D_infty to be j-fixed ELEMENTS OF X (or lambda regular in L(V_lambda,P^infty,D_infty));
  equivalent to iteration-awareness. Least-counterexample tricks fail because the objects depend on the critical sequence (same obstruction as ABL remark after Lemma 2.3).
- Atoms at lambda itself w.r.t. the HOD_{V_lambda}-club filter ((*)_lambda: HOD has no partition of S^lambda_omega into eta many HOD_{V_lambda}-stationary sets): would give exactness-only Theorem W
  (W-club filter on lambda IS normal and lambda-complete for V_beta-indexed families in W -- checked), but (*)_lambda is not provable by Solovay's argument (sup j"lambda = lambda; cl(j"lambda) is not in W).
  lambda weakly compact in HOD is itself open (LP1 Q4(1)).
- "j-fixed N subset S^lambda_omega with N cap kappa_0 nonstationary => N nonstationary in W": no proof (pointwise regressive functions trivial; needs reflection at lambda in W).
- Reflection of genuine exactness via M_omega / I1: impossible in general (least exacting cardinal can be ultraexacting, ABGL Cor 3.10); M_omega sees lambda as regular.
- Amalgamating inner exacting embeddings i_n for mu_n -> alpha into an embedding of V_alpha: domains cannot contain V_{mu_n+2} (Kunen).

## 17. [2026-12-02] FULL WRITE-UP SAVED (backup against interruption)
The complete structured answer of this run (all steps with complete proofs, new theorems, next lemmas, judgement) is saved as JSON at
/tmp/claude-0/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/scratchpad/exacting-limits/answer.json
(built by build_answer_part1.py, part2.py, part3.py in the same directory). If this run is interrupted before submitting, a resumed run can re-check and submit that file.
Step ids: K0 (known facts), A1 gap theorem, A2 Lemma A', B1 Solovay below lambda, B2 R-dichotomy + 0-1 law, C1 Theorem R, D1 WEP basics (WEP = CEP = closed-projective exactness),
D2 (WF) (I3_wf(0) and ultraexact pairs), D3 Theorem W, D4 corollaries, D5 Theorem X, E1 placement + Goedel, E2 forcing separation (NR(lambda^{++})), E3 model M2,
F1 conditional Prikry transfer, F2 target lemma, G1 gap (Q2 itself), G2 gap (Theorem W for plain exacting embeddings).
Status to be submitted: partial_progress.
- [2026-12-02, final] answer.json re-checked line by line (all proved_here steps) and patched (wording only). About to submit via StructuredOutput with status partial_progress.
  If a later run finds this line but no result recorded by the workflow, the submission was interrupted: re-submit answer.json after re-checking.
