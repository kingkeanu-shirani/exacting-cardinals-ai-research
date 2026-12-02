# Route B10: ABL Conjecture 6.9 (converse to the choiceless construction) -- progress notes

Started 2026-11-29 (fresh start: notes file did not exist; partial/abl-conjecture-6-9.txt from an earlier interrupted
run contains only a list of tool calls and no mathematics; B10_choiceless_dump.txt is the Round 1 result behind P6).

Conjecture 6.9 (ABL): ZFC + 'lambda ultraexacting, kappa < lambda extendible' ==> there is a set model of ZF with a rank-Berkeley cardinal.

## Log
- [start] Plan: (1) read L1 (ABL) Sections 3 and 6 in the primary text; re-verify P6 (dump file).
  (2) candidates for M: L(V_{lambda+1}), L(V_{lambda+1},E), HOD_{V_{lambda+1}} levels; test internalization.
  (3) prove strongest partial version; (4) consequences for Target B.

## 1. Sources read so far (primary text)
- ABL (papers/2411.11568.txt) Sections 2.1, 3.1-3.7, 5, 6 read in full. Key tools:
  * Lemma 3.7: (X,j) 1-ultraexact => k^+ := (j|V_lambda)_+ is an I1 embedding in X, agrees with j on V_{lambda+1} cap X.
  * Lemma 3.8: gamma in X, surjection s: V_{lambda+1} -> gamma in X with j(s) in X  => unique j_gamma: gamma -> j(gamma) in X agreeing with j on X cap gamma;
    j_gamma(s(x)) = j(s)(k^+(x)).  (The condition j(s) in X is essential.)
  * Lemma 3.10-3.12: for E in V_{lambda+2} cap X with j(E)=E, Theta_E := Theta^{L(V_{lambda+1},E)} is fixed; for each gamma < Theta_E there is SOME ultraexact j (depending on gamma!) with gamma, s, j(s) in X, j(gamma)=gamma.
  * Thm 3.17 (HOD-Theta_E-Berkeley; embeddings k = b o j_gamma o b^{-1} live in X, i.e. in V, NOT in HOD).
  * Lemma 3.23/3.24, Thm 3.22: if (V_{lambda+1},E)^# exists, j 2-ultraexact, j(E)=E, then there is i: L(V_{lambda+1},E) -> L(V_{lambda+1},E), i|V_lambda = j|V_lambda, i(E)=E ("strong Icarus").
    Cor 3.25: every F in OD_{V_lambda u {E}} cap V_{lambda+2} with a sharp is strong Icarus.
  * Cor 3.28: extendible delta below ultraexacting => all sets have sharps, delta limit of ultraexactings.
  * Thm 6.5/6.6/Lemma 6.7: source model. V |= NBG-AC, j: V -> V, lambda = kappa_omega(j) in C^(3), delta > lambda supercompact.
    Q = P * R, P subset V_{lambda+1} homogeneous, forces lambda-DC, j[G_0] subset G_0 below a condition; R is <lambda^+-closed, homogeneous.
    ZFC model is V[G]_delta, and V[G_0] has the same V_{lambda+1} as V[G].
    OBSERVATION (mine): j lifts to V[G_0] (j(P)=P, j[G_0] subset G_0), so in the ABL model the witness for Conj 6.9 is the inner model V[G_0]_delta:
    ZF + lambda-DC + V_{lambda+1}^{V[G_0]} = V_{lambda+1}^{V[G]} + lambda rank-Berkeley (even Reinhardt), and V[G] is a homogeneous lambda^+-closed-ish extension of it.
    So the conjectured model should be an inner model M with V_{lambda+1}^M = V_{lambda+1} but V_{lambda+2}^M a SMALL subset of V_{lambda+2}.
- Schlutzenberg, "On the consistency of ZF with an elementary embedding from V_{lambda+2} into V_{lambda+2}" (B10_abl69/schlutz.txt, arXiv 2006.01077v4), read Sections 1-4, 7-9 and skimmed 5-6:
  * Thm 4.2: (L, lambda, j) relevant triple (L = L(V_{lambda+1}^L), j: L -> L, crit < lambda, j|V_lambda in L), k = j|V_{lambda+2}^L  => V_{lambda+2}^{L[k]} = V_{lambda+2}^L; if j proper then L[k] = L[j] = L[j|Theta].
    So L[j] |= ZF + (lambda-DC if V has it) + "k: V_{lambda+2} -> V_{lambda+2} elementary" + "V_{lambda+1}^# does not exist" + Theta regular.
  * Lemma 5.1: in L(V_{lambda+1}) there is no Sigma_1-elementary k: L_Theta(V_{lambda+1}) -> L_Theta(V_{lambda+1}) (derive mu_k, ultrapower = L(V_{lambda+1}), Suzuki).
  * Section 7 remark: L[j] does not satisfy "j: L(V_{lambda+3}) -> L(V_{lambda+3})" since j|Theta is coded in V_{lambda+3}.
  * QUESTION 2 of Section 9 (open as of March 2024): "What is the consistency strength of ZF + 'there is an elementary j: V_{lambda+3} -> V_{lambda+3}'? Are there ZFC-compatible large cardinals beyond this level?"
    Goldberg (Even ordinals..., Cor 6.11, cited there): k: V_{lambda+3} -> V_{lambda+3} Sigma_1-elementary (lambda even) => A^# exists for all A in V_{lambda+2}.
  => A set model of ZF + "j: V_{lambda+3} -> V_{lambda+3}" from ZFC + CONF_ultra would already be new (answering the second half of that question modulo Con(CONF_ultra)).

## 2. First structural observations (proved, easy)
(O1) No exacting embedding fixes an I3 embedding: if (X,j) exacting at lambda, k': V_lambda -> V_lambda nontrivial elementary, k' in X, then j(k') != k'.
     Proof: j(k') = (j|V_lambda) . k' (application). If = k' then crit(k') = j(crit k'), so crit(j|V_lambda) > crit(k') and j fixes crit(k');
     j(k'(x)) = j(k')(j(x)) = k'(j(x)), so j fixes every point of the critical sequence of k', which is cofinal in lambda (Kunen in ZFC), contradicting R1
     (no ordinal in [crit j, lambda) is fixed).  Consequence: the measures U_k (k an I0-embedding restricted to V_lambda) are never fixed; "strong Icarus" for L(V_{lambda+1})[U_k] is impossible.
(O2) Hence in ZFC (or whenever V_lambda |= Kunen) lambda is never "Berkeley for transitive sets in H(Theta)": N = V_{lambda+1} u {V_{lambda+1}, {V_{lambda+1},k'}} has no
     nontrivial self-embedding with critical point < lambda. Rank-Berkeleyness (no parameters fixed) is the right target.
(O3) Obstruction to canonical candidates (known technique, Schlutzenberg Lemma 5.1): if M |= ZF + V = L(V_{lambda+1},E), E subset V_{lambda+1}, then M has no elementary
     j: V_{lambda+2} -> V_{lambda+2} with j(E) = E (ultrapower by mu_j is M itself and definable: Suzuki). So L(V_{lambda+1}), L(V_{lambda+1}, E) for E OD (iterated sharps etc.)
     cannot be the model of Conj 6.9; neither can the minimal sharp-closed model over V_{lambda+1}.  The model must contain "generic" objects: the measures mu_k.

## 3. Analysis of the level lambda+3 (thinking log, 2nd block)
- Goldberg notes (dl/CoverExact.txt) read in full. Sec 4.1: "Perhaps j: V_{lambda+3} -> V_{lambda+3} is consistent relative to a reasonable ZFC-large cardinal.
  Maybe this pattern persists up to a rank Berkeley cardinal."  So lambda+3 from ZFC-compatible hypotheses is OPEN (also Schlutzenberg Question 2).
- REDUCTION via Schlutzenberg Thm 4.2 at the even ordinal lambda+2 (his theorem is for arbitrary even ordinals, ZF background):
  (H3) a transitive class L* |= ZF with L* = L(V_{lambda+3}^{L*}) and an elementary i: L* -> L*, crit(i) < lambda, with i|V_{lambda+2}^{L*} in L*
  ==> V_{lambda+4}^{L*[i']} = V_{lambda+4}^{L*} for i' = i|V_{lambda+4}^{L*}, so L*[i'] |= "there is an elementary V_{lambda+4} -> V_{lambda+4}".
  So it suffices to find a "relevant triple at lambda+2" inside a ZFC universe with CONF_ultra: D = V_{lambda+2}^{L*} subset V_{lambda+2}, P = V_{lambda+3}^{L*} subset P(D).
- OBSTRUCTIONS found (Suzuki-type; each is a short proof, see final report):
  (S1) L* cannot be of the form L(V_{lambda+1}, A) with A a set such that i(A)=A... more precisely if L* = L(V_{lambda+1},E,UU) with E subset V_{lambda+1}, UU a family of
       D-ultrafilters indexed by V_{lambda+1}, i(E)=E, i(UU)=UU and the measure U_i derived from i (seed i|V_lambda) is in L* and V_{lambda+2}^{L*}=D, then Ult(L*,U_i)=L*
       with a definable ultrapower map: contradiction with Suzuki. Hence: for the full OD family UU of Icarus measures of L(V_{lambda+1},E), the model L(V_{lambda+1},E)[UU]
       must ADD subsets of V_{lambda+1} (presumably it contains (V_{lambda+1},E)^#), or the measure is not in it.
  (S2) single-measure models: Ult(L[U_k],U_k) = L[U_{k.k}] is a proper submodel; L[U_k] has no elementary V_{lambda+3} -> V_{lambda+3}.
  (S3) In a true relevant triple at lambda+2: P = V_{lambda+3}^{L*} is NOT a surjective image of Ord x V_{lambda+1} in L*; L* does not satisfy V = HOD_{V_{lambda+1} u {a}}.
- FACT (from Schlutzenberg Prop 3.3(2) + Cor 4.3): in L[j] = L(V_{lambda+1})[j|Theta], Theta is regular so j|L_Theta is the UNIQUE elementary self-map of L_Theta(V_{lambda+1})
  extending k = j|V_lambda; hence L[j] |= "V = HOD_{V_{lambda+1}}" (every set definable from ordinals and elements of V_{lambda+1}), and still has j: V_{lambda+2}->V_{lambda+2}.
  So "V = HOD_{V_{lambda+1}}" does not obstruct lambda+2; the question is lambda+3.
- Uniqueness => internalization idea: if V = M[G], G generic for a weakly homogeneous poset in M adding no elements of V_{lambda+1}, and in V the elementary embedding of
  V_alpha^M extending k is UNIQUE, then it is in M. Uniqueness at odd->even steps is exactly what fails (GS periodicity), so this is not enough by itself.

---------------------------------------------------------------------------------------------------
## RESUMED 2026-12-02 (new run; previous run was interrupted after Section 3 above)

Re-read in primary text: ABL Sec 3.1-3.6 (Lemmas 3.7-3.12, Thms 3.14, 3.17, 3.19, 3.22-3.24), Sec 6 in full; Round-1 dump (P6 = Theorem A of dump: proof re-read, OK);
Schlutzenberg Thm 4.2 proof (Claims 5-11), Sec 7-9; Goldberg notes Sec 2, 4, 5.
Checked: O1/O2/O3 of the earlier notes are correct. S3 of the earlier notes ("V_{lambda+3} of a relevant triple at lambda+2 is not an image of Ord x V_{lambda+1}")
has NO recorded proof and I could not reconstruct one: treat as UNPROVED.

### 4. New basic tool: total extensions along OD_{V_{lambda+1}} surjections (generalizes ABL 3.8/3.23)
Notation: H = HOD_{V_{lambda+1}}, F: Ord x V_{lambda+1} -> H canonical OD surjection, Theta* = Theta^H (sup of OD_{V_{lambda+1}} prewellorders of V_{lambda+1}),
"small" = surjective image of V_{lambda+1} by a map in H. (X,j) ultraexact for (lambda,zeta), zeta in C^(n) large, k = j|V_lambda in X, k^+ in X agrees with j on V_{lambda+1} cap X.
(T1) If z in X, sigma: V_{lambda+1} -> trcl{z} surjection, sigma in X, j(sigma) in X, then j_sigma(sigma(x)) := j(sigma)(k^+(x)) is a well defined total map in X,
     agrees with j on X cap trcl{z}, and is elementary trcl{z} -> trcl{j(z)}  (proof = ABL Lemma 3.8 + the argument of ABL Thm 3.17, done inside X).
(T2) If z is OD (definable in V_zeta from lambda and ordinals fixed by j) and small in H, then such sigma exists: sigma = F(nu,a) with nu least for a, a in X cap V_{lambda+1};
     then j(sigma) = F(nu, k^+(a)) in X.  And j_sigma is definable from (nu, a, k): so j_sigma in OD_{V_{lambda+1}}, j_sigma subset of H, hence j_sigma IN H.
==> THEOREM A (internal Theta*-Berkeleyness of HOD_{V_{lambda+1}} for OD sets). lambda ultraexacting. For every OD transitive M in H with lambda in M, M small in H,
    and every alpha<lambda, there is a nontrivial elementary i: M -> M with alpha<crit(i)<lambda and i IN H.   (ABL Thm 3.17 has HOD, |M|^HOD < Theta^{L(V_{lambda+1},E)}, embeddings NOT in HOD.)
    H |= ZF + DC_lambda (checked: DC_lambda by reducing to DC_lambda on V_{lambda+1} with least-ordinal choice).
    Under I0 the same statement for L(V_{lambda+1}) is just "j|L_alpha(V_{lambda+1}) in L(V_{lambda+1}) for alpha<Theta". So Theorem A = "level-by-level I0 for HOD_{V_{lambda+1}}".
(T3) Limitation (O2): non-OD small M need not be self-embedded (M = trcl{V_{lambda+1},k'}); so "OD" cannot be dropped.

### 5. Reduction of Conj 6.9 to a fixed-point statement
If T is transitive, T |= ZF, lambda in T, T OD and small in H, and for the ultraexact pairs (X,j) with j(T)=T the map j_T (=j_sigma, independent of sigma) is AMENABLE to T
(j_T|x in T for x in T), then T |= "lambda is rank-Berkeley" (least alpha without embedding is definable, hence fixed).  For level lambda+3 only: enough that the measure
mu^j_T = {A in V_{lambda+2}^T : k in j_T(A)} is in T (then j_T|V_{lambda+3}^T is the ultrapower map by mu, definable in T).
Natural OD hierarchy N_alpha (add at stage beta+1 all j_{N_alpha}: N_alpha -> N_beta, alpha <= beta): every N_gamma with j(gamma)=gamma limit has j_{N_gamma} amenable.
PROBLEM = STABILIZATION: does P(V_{lambda+1}) cap N_alpha stop growing below Theta*?  If not, N_{Theta*} is only a ZF^- model in which V_{lambda+2} does not exist (I0-like picture L_Theta(V_{lambda+1})).
With sharps for all subsets of V_{lambda+1}: Gamma_OD = V_{lambda+2}^H is a directed union of pointclasses P(V_{lambda+1}) cap L(V_{lambda+1},E_xi) with no top; Theta* regular in H, limit of Theta^{L(V_{lambda+1},E)}.
So H looks like the I0-analogue of an "AD_R + Theta regular" model; the missing object is a total j_{Theta*} in X  (equivalently a total measure on Gamma_OD in X).

### 6. Obstructions proved so far in this run (details to go in final report)
(Ob1) square roots: ZF + i: V_{lambda+3} -> V_{lambda+3} elementary  ==> mu_i has a square root nu (nu(nu)=mu_i) with i_nu^+ Sigma_n-elementary on V_{lambda+3} (any fixed n).
(Ob2) hence NO model of ZF + DC of the form L(V_{lambda+2})[mu] (mu in V_{lambda+3}) satisfies "the ultrapower map of mu is an elementary V_{lambda+3} -> V_{lambda+3}":
      a square root nu in M gives M = L(Gamma)[nu] = Ult(M,nu) with definable ultrapower map, contradicting Suzuki. (Los for Ult(M,nu): via Sigma_1-elementarity of i_nu^+ on V_{lambda+3}.)
(Ob3) If Theta* = (2^lambda)^+ then no ultraexact (X,j) has a total e in X on Theta* extending j|(X cap Theta*): Woodin-style argument with an OD_{V_{lambda+1}} stationary partition
      of S^kappa_omega obtained from the OD_{V_{lambda+1}} surjections onto ordinals < kappa (Fodor).
(Ob4) no wellorder w of V_{lambda+1} in X has j(w) in X (else ABL 3.8 + OD_w partition of S^{lambda^+}_omega contradicts Kunen/Woodin).

### 7. (2026-12-02, later) Theorem A re-verified line by line. Details that matter:
- work in V_zeta, zeta in C^(n) (n ~ 4) so that "least counterexample (M,alpha)" is definable in V_zeta from lambda; then M, alpha in X, fixed by j (X elementary in V_zeta).
- nu := least index with F(nu,a) a surjection V_{lambda+1} -> M for some a; nu definable from M so nu in X, j(nu)=nu; pick a in X. sigma=F(nu,a), j(sigma)=F(nu,k^+(a)) in X.
- i(sigma(x)) := j(sigma)(k^+(x)): well defined / total / = j on M cap X / elementary: all by "true for parameters in X, all parameters of the statement in X, X elementary in V_zeta".
- crit(i)=crit(j) because lambda+1 subset of M; i is definable from (nu,a,k): i in OD_{V_{lambda+1}}, i subset of H, so i in H.
COROLLARIES: (a) every regular kappa in (lambda,Theta*) is omega-strongly measurable in HOD (ABL 3.14 argument with the least counterexample kappa, surjection of minimal index);
(b) lambda is HOD-Theta*-Berkeley with all witnessing embeddings in HOD_{V_{lambda+1}} (extends ABL 3.17 from Theta^{L(V_{lambda+1},E)} to Theta*);
(c) no wellorder of V_{lambda+1} and no omega-Jonsson function for lambda is OD_{V_{lambda+1}}; V != HOD_{V_{lambda+1}} (analogue of R3);
(d) Round-1 embedding J^: N' -> N' (N' = V_{lambda^+} cap HOD_{V_lambda}) is an element of HOD_{V_{lambda+1}}.
NOTE: Theorem A uses NO extendible and no sharps. Under I0-type ZFC hypotheses (Woodin's beyond-I0 hierarchy) the same picture is expected, so Theorem A alone cannot give Conj 6.9.

### 8. Self-embedded hull (ultraexact analogue of P6(3)), proved:
D := elements of H_zeta = HOD_{V_{lambda+1}}^{V_zeta} definable in V_zeta from (V_{lambda+1} cap X) u {ordinals fixed by j}. Then D subset X, j[D] subset D, D elementary in H_zeta,
D = { j(g)(k) : g in D }, so with pi: D -> Dbar the collapse, ibar = pi j pi^{-1}: Dbar -> Dbar is fully elementary, Dbar = Ult(Dbar, mubar), ibar = ultrapower map,
V_{lambda+1}^{Dbar} = V_{lambda+1} cap X.  By Suzuki mubar is NOT in Dbar:  no m in D has m cap D = {A in D : k in j(A)}.
=> (Ob5) the "top" extension of j to Gamma_OD is never definable in V_zeta from elements of V_{lambda+1} cap X and j-fixed ordinals; whereas (Thm A) all its restrictions to small OD pieces are.

### 9. KEY OBSTRUCTION (ZF theorem, complete proof found; this is the main new obstruction)
THEOREM O (ZF). T transitive model of ZF, i: T -> T elementary, lambda = kappa_omega(i), V_{lambda+3}^T in T, k_i = i|V_lambda, mu_i = {A in V_{lambda+2}^T : k_i in i(A)} in T.
Then mu_i is NOT of the form i(g)(k_i) with g in T.   (So mu_i not in dcl^T(ran(i) u V_{lambda+2}^T); in particular i|V_{lambda+2} is not definable in T from k_i and i-fixed parameters;
T |= "k_i^+ has at least two extensions to elementary V_{lambda+2} -> V_{lambda+2}" within any class definable from i-fixed parameters that contains i|V_{lambda+2}.)
Proof sketch: f_y(k') = k'^{-1}[y], y = i(f_y)(k_i); e_nu(A) := {y : {k' : f_y(k') in A} in nu}; e_{mu_i} = i|V_{lambda+2}^T. If mu_i = i(g)(k_i), then for B in V_{lambda+3}^T,
g_B(k') := {A : e_{g(k')}(A) in B} has i(g_B)(k_i) = B. So R := {i(h)(k_i) : h in N}, N = L(V_{lambda+3})^T, contains V_{lambda+3}^T, is closed under N-definable functions, R elementary in N
(least ordinal index, any witness B), collapse of R is N itself, and c o i|N: N -> N is the ultrapower map by mu_i, definable over N from mu_i. Suzuki. QED.
COROLLARY O1: if V_{lambda+2}^T subset L(V_{lambda+1},E) and i(E)=E then mu_i not in T. (In T: cof(Theta_E) > omega by uniform surjections, so by Schlutzenberg Prop 3.3(2) (Zipper)
the Icarus measure with seed k' fixing E is unique, hence W(k') := that measure is definable from E and fixed.)  So NO model whose V_{lambda+2} is an L(V_{lambda+1},E)-pointclass can be the
V_{lambda+3}-level witness for a self-embedding fixing E: the pointclass must be a sharp-closed limit pointclass.
COROLLARY O2 (ZFC, ultraexact): for T OD, small in H, T |= ZF, mu^j_T in T is impossible if T contains the OD indexing WW(k',a') -> mu^{(k',a')} (or any j_T-fixed function g with j_T(g)(k) = mu^j_T).
In particular models of the form L(Gamma, W) with W the indexed OD family of all measures are excluded twice (they even add subsets of V_{lambda+1}: "Stab fails", proved in Section 9').

### 9'. "Stab fails" (proved): Gamma(xi) = P(V_{lambda+1}) cap L(V_{lambda+1},E_xi), W(xi) = indexed OD family of all measures mu^{(k,a)}. If T = V_{lambda+3}^{L(Gamma(xi),W(xi))} is small in H
(true with sharps) then P(V_{lambda+1}) cap L(Gamma(xi),W(xi)) != Gamma(xi). (Else j_T exists, Los holds for Ult(M,mu), i_mu(W)=j(W)=W, Ult = M, Suzuki.)

### 10. Other things checked
- Theta* = (2^lambda)^+ would give an OD_{V_{lambda+1}} partition of S^{kappa}_omega (kappa=(2^lambda)^+) into kappa stationary sets (Fodor argument); then no total extension at Theta* (Ob3).
- With sharps for subsets of V_{lambda+1}: Gamma_OD is not of the form P(V_{lambda+1}) cap L(V_{lambda+1},E); Theta* is a limit of the Theta(E), E OD; Theta* regular in H.
- Goldberg uniqueness paper (Thm 3.5, 4.19): about embeddings V -> M; no direct transfer to j: X -> V_zeta found.
- What the extendible adds beyond sharps: far side; for regular kappa > 2^{2^lambda} each HOD-atom of the omega-club filter is an atom for all OD_{V_{lambda+1}} sets, so H |= kappa measurable via
  the club filter (the "atomic club filter" feature of rank-Berkeley models, Goldberg notes Thm 2.10). No way found to convert this into the top measure.
PLAN for the rest: (1) write final report: Theorem A (+cor), Theorem O (+cor), reduction lemma, Stab-fails, Ob3/Ob5; (2) next lemmas; (3) item (iii) discussion.
