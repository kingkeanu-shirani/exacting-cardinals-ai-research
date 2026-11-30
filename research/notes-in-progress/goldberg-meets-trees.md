# Route A11: Woodin–Goldberg uniqueness of elementary embeddings applied to iteration trees
(Progress notes. Started 2026-11-29. No earlier notes file existed: this is a fresh start.)

## 0. Plan
1. Read Goldberg, uniq.txt (B5_uniqueness/uniq.txt): Thm 3.4, 3.5, 4.19 with proofs.
2. Prove/correct G1, G2. Check against Neeman–Steel (dl/cbh.txt) and Woodin's examples in sc2019.txt.
3. Local uniqueness theorem (targets agree up to delta(T) only).
4. Consequences for UBH.


## 1. Source reading (done)
- Read B5_uniqueness/uniq.txt (Goldberg) in full. Key facts used:
  * Thm 3.4 (Woodin): definable j0,j1: V -> M (same M) agree on Ord. Proof = "least alpha moved differently is parameter-free definable".
  * Thm 3.5: same for arbitrary class embeddings (NBG). Thm 3.7: reduction to almost-ultrapower embeddings through hull H^M(j0[V] u j1[V]) -- needs a COMMON target.
  * Lemma 4.16: j0,j1: V->M given by extenders in V_delta agree on CD(delta) (NO hypothesis on crit!). Thm 4.9/4.10: kappa strongly compact => HCD(kappa) is a ground of V by a poset of size < (2^(2^kappa))^+. Thm 4.14: kappa extendible => HCD(kappa)=HCD.
  * Thm 4.19: uniqueness of embeddings above least extendible. Thm 4.18: GA + proper class of strongly compacts => uniqueness outright. Thm 5.2: UA => uniqueness. Thm 3.3 (Woodin) V=HOD => uniqueness.
- Read dl/cbh.txt (Neeman-Steel) in full. In the NS tree U = <F> ^ (alternating chain on N_1=Ult(V,F)):
  both branches pass through N_1; Claims 2.2+2.3 show N_odd = Ult(V,F_odd) AND k_{0,odd} = ultrapower map of V by F_odd (elements are k_{0,odd}(f)(a), measure one sets match). Same for even; F_odd = F_even = F_omega.
  HENCE in the NS tree the two branch embeddings OF V are literally EQUAL: k_{0,odd} = k_{0,even} = i^V_{F_omega}. (So G1 and Goldberg 4.19 are satisfied trivially; the two maps k_{1,odd}, k_{1,even}: N_1 -> N differ on ordinals (different crits) but they are external to N_1.)
  Also: delta is Woodin in N_1 (NS, proof of Claim 3.5) while cof^V(delta)=omega, so T is not in N_1 nor in any set-generic extension of N_1.
- Steel L7 p.153-154: Woodin's stack example (I^<F>, alternating chain on Ult(V,F), i_b(F)=i_c(F)) again has M_b = M_c = Ult(V, i_b(F)), and by the same NS computation both total embeddings of V equal the ultrapower map by i_b(F). Steel: "exactly one of Ult(V,E_b), Ult(V,E_c) is wellfounded" (one-step method).

## 2. G1, G2 (proved; see final report for full proofs)
G1 (ZFC): T any iteration tree on V (set), b,c cofinal wellfounded, M_b = M_c => i_b|Ord = i_c|Ord. Proof: i_b,i_c definable from parameters (T,b),(T,c); Woodin 3.4.
Lemma A (normal trees): T normal, extenders short with lh(E) < i_E(crit E) [Steel-nice], b != c cofinal branches (wellfounded or not, need M_gamma etc wellfounded). Let gamma = max(b cap c), xi+1 = succ_b(gamma), eta+1 = succ_c(gamma), xi<eta. Then
  (1) M_gamma = { i_{0,gamma}(f)(a) : a in [nu_gamma]^{<omega} }, nu_gamma = sup{lh E_beta : beta+1 <=_T gamma} <= crit(E_xi), crit(E_eta);
  (2) so i_b = i_c  =>  i_{gamma,b} = i_{gamma,c};
  (3) E_xi = extender of length lh(E_xi) derived from i_{gamma,b}; E_eta likewise from i_{gamma,c}; so equality gives E_xi = E_eta | lh(E_xi) in M_eta, hence in V_{lh(E_xi)+1}^{M_eta} = V_{lh(E_xi)+1}^{M_{xi+1}}, i.e. E_xi in Ult(M_gamma,E_xi): impossible (compute i_E(kappa) inside the ultrapower: has size <= lh(E)*2^kappa < i_E(kappa), but i_E(kappa) is inaccessible there).
  Conclusion: i_b != i_c; in fact i_{gamma,b} and i_{gamma,c} differ on P(kappa) cap M_gamma or have different crits.
G2: if uniqueness of elementary embeddings holds above eta (Goldberg: eta = least extendible; eta=0 under UA, V=HOD, GA+class of strongly compacts) and all extenders of T have crit > eta then M_b != M_c.

## 3. NEW: generic-multiverse version of Woodin's theorem (Theorem C) -- proof checked twice
Statement (ZFC): V[g] set-generic extension (maybe trivial), W_0, W_1 grounds of V[g], E_e in V[g] a W_e-extender with wellfounded M_e = Ult(W_e,E_e) (e=0,1). If M_0 and M_1 have a common ground (by Usuba's DDG: iff same generic multiverse, iff common set-generic extension), then i_{E_0}(alpha) = i_{E_1}(alpha) for all ordinals alpha.
Proof sketch: P(alpha) := "some poset forces: exists configuration (r_0,r_1,E_0,E_1,s_0,s_1) with W_{r_e} grounds, E_e a W_{r_e}-extender, wellfounded ultrapowers M_e, (W_{s_0})^{M_0} = (W_{s_1})^{M_1}, i_{E_0}(alpha) != i_{E_1}(alpha)". 
 Invariance: P^V(alpha) <=> P^{V[k]}(alpha) for every set-generic k (=> : force with the same poset over V[k]; V[g] is a ground of V[k][g]; grounds of grounds are grounds; the configuration survives. <= : two-step iteration.)
 So alpha* = least alpha with P is defined by the same parameter-free formula psi in every model of the generic multiverse. For a witnessing configuration: W_e |= psi(alpha*), so M_e |= psi(i_{E_e}(alpha*)); M_0, M_1 share a ground N, invariance inside M_e gives N |= psi(i_{E_0}(alpha*)) and N |= psi(i_{E_1}(alpha*)); psi defines at most one ordinal. Contradiction.
 (Extender embeddings are used so that configurations are SETS and the definition has fixed complexity; no Sigma_n bookkeeping.)
Corollary: tree T on V (even T in V[g]), b,c wellfounded cofinal; if M_b, M_c have a common ground then i_b|Ord = i_c|Ord. So for an alternating chain on V with two wellfounded branches (crits differ) M_b and M_c lie in DIFFERENT generic multiverses.
Sanity: with E_1 trivial this gives "no Ult(V,E) is in the generic multiverse of V" (definable case of Hamkins-Kirmayer-Perlmutter). NS: k_{1,odd},k_{1,even}: N_1 -> N disagree on Ord and are definable in V, so V is not a set-generic extension of N_1 -- consistent (delta Woodin in N_1, cof omega in V).

## 4. NEW: Theorem D (above an extendible, different mantles)
Assume an extendible. Usuba: mantle MM is a ground, V = MM[G*], G* subset P*, P* in MM. Let T be normal Steel-nice with all crits > max(|P*|, least extendible). If b != c cofinal wellfounded then M_b, M_c have no common ground.
Proof: common ground => equal mantles (mantle is generic-multiverse invariant) ; M_b = i_b(MM)[i_b(G*)] = MM^{M_b}[G*], same for c; so M_b = M_c; contradiction with G2.
Moreover mantles agree up to delta(T) (ground definability is local), so (T restricted to MM) is a UBH counterexample on MM lying in MM[G*].

## 5. Re-verification log (all checked line by line)
- Lemma A details: (a) nu_gamma <= crit(E_xi): normality says gamma = least beta' with crit(E_xi) < lh(E_beta'), so lh(E_beta') <= crit(E_xi) for beta' < gamma. (b) later extenders on b have crit >= lh(E_xi), so crit(i_{xi+1,b}) >= lh(E_xi). (c) generator claim by induction on gamma (successor: M_gamma = Ult(M_beta*,E_beta), g = i_{0,beta*}(f)(c), c < crit(E_beta); limit: take successor beta in branch). (d) E_xi not in Ult(M_gamma,E_xi): same functions kappa^n -> kappa in M_gamma, M_xi, M_{xi+1}; so M_{xi+1} computes kappa* = i_E(kappa) as an order of size max(lh E, 2^kappa) < kappa* (Steel-nice: lh E < i_E(kappa)), contradiction with kappa* strong limit in M_{xi+1}.
- G2+ (refined): kappa_e least extendible, eta = (2^(2^kappa_e))^+. If first extenders after the split gamma have crit >= i_{0,gamma}(eta), then M_b != M_c. Proof: M_b=M_c => (Goldberg 4.16, any delta with E_b,E_c in V_delta; HCD subset CD(delta)) i_b|HCD = i_c|HCD; V = HCD[G], G in V_eta (4.10, 4.14); i_b(G) = i_{0,gamma}(G) = i_c(G); so i_b = i_c; contradicts Lemma A.
- Theorem C definability: configurations are sets (r_0,r_1,E_0,E_1,s_0,s_1); "Ult(W_r,E) wellfounded" = for all theta Ult(V_theta^{W_r},E) wellfounded; M = union of collapses; "M |= Gamma(x,s)" via Los. Fixed formula, no truth predicate.
- Theorem C+ : under the same hypotheses j0|gHOD = j1|gHOD (generic HOD), using the wellorders <_lambda of HOD^{V^Col(omega,lambda)} for lambda large (absorption makes them multiverse-invariant for large lambda).

## 6. Local analysis (what the Woodin argument gives when targets agree only to rank delta(T))
(LW) Zipper + definability. T normal Steel-nice, b != c, gamma = max(b cap c), kappa = min of the two crits after gamma. Zipper: ran(i_{gamma,b}) cap ran(i_{gamma,c}) cap delta(T) = kappa. If delta(T) in ran(i_{gamma,b}) cap ran(i_{gamma,c}) then the common range R is closed under definability in M(T), hence every ordinal definable in M(T) from parameters in V_kappa is < kappa; as M(T) |= ZFC (Martin-Steel Woodinness), V_kappa^{M(T)} is an elementary substructure of M(T). (Essentially implicit in Martin-Steel's proof that delta(T) is Woodin in L(M(T)); recorded for completeness.)
More generally the common range of i_{n,b}, i_{m,c} is closed under every function computed identically in M_b and M_c from M(T) (L(M(T)), sharps, ...). Agreement set of ordinals: contains Hull, but misses [kappa, delta(T)).
DEAD ENDS (with reasons):
 (d1) Least-counterexample with witnesses inside M(T): fails, because the image configuration (i_b(T),b,c) lives above delta(T) in M_b, and T itself is not on M_b (E_n not in M_b).
 (d2) Generic Sigma^1_2 version (quantify over all countable W with V_eta^W = V_theta and W-extender pairs with equal ultrapower of V_theta): gives i_b(alpha*)=i_c(alpha*) for alpha* = least ordinal moved differently by SOME such generic pair; but alpha* < least disagreement of (i_b,i_c): NS-type pairs exist (NS chain: j_even|V_delta, j_odd|V_delta: V_delta -> M(T) both elementary, crits differ). So the notion is too weak; any stronger notion must mention V_{theta+1}, whose images V_{delta+1}^{M_b} != V_{delta+1}^{M_c} differ.
 (d3) Canonical inner models K(V_theta) (L(V_theta), sharps, mice over V_theta): NS's N_1 = Ult(V,F) contains them all and both branches are wellfounded on N_1; so no test via canonical inner models excludes NS pairs.
 (d4) Goldberg's Thm 3.7 (hull of j0[V] u j1[V], common fixed points) does not localize: needs |A| many common fixed points; below delta(T) the common fixed points are exactly kappa (zipper).
 (d5) Goldberg's canonical action on complete ultrafilters (Kunen commuting) needs the ultrafilter's completeness above all generators of the embedding; inside V_theta the tree overtakes every W. Above the tree it gives: i_b(W) = W* cap M_b with W* a V-ultrafilter depending only on i_b([id]_W).
 (d6) Naive profile "i_b(alpha)=i_c(alpha) or one image >= agreement rank" is FALSE for finite stages of alternating chains (M_1=Ult(V,E_0), M_2=Ult(V,E_1) agree to lh(E_1) > i_{E_0}(kappa_0), while i_{0,2}(kappa_0)=kappa_0).
 (d7) Common target: if k_b: M_b -> K, k_c: M_c -> K with crit >= delta(T) then E_b, E_c are derived from k_b i_b, k_c i_c with identical seeds; Goldberg 3.5 gives agreement on Ord, so profile holds and (zipper) crits equal; under V=HOD/UA/above extendible E_b = E_c, impossible. So M_b, M_c cannot be compared above delta(T).
 (d8) Covering asymmetry: if rho regular, i_b(rho) < i_c(rho), i_c continuous at rho, X any set of rho many common fixed points: X is covered in M_b by i_b(X) of M_b-size i_b(rho) but every cover in M_c has M_c-size >= i_c(rho). Hence M_b not subset of M_c when crit(i_c) < crit(i_b) (rho = crit(i_c)^+). No contradiction found.

## 7. Literature check (done)
- Downloaded arXiv:1106.1951 (Hamkins-Kirmayer-Perlmutter, Generalizations of the Kunen inconsistency) to scratchpad/goldberg-meets-trees/hkp.{pdf,txt}. Section 6 (definable case): Thm 32 (Suzuki), Thm 33 (no definable j: M -> V for M inner model of V[G]), Cor 34 (no definable j: V -> V[G], V[G] -> V). Thm 8/10: no class embedding between two grounds (stationary correctness). They do NOT have the two-embedding "agree on ordinals when targets share a ground" statement. So Theorem C looks new (a routine but apparently unrecorded merge of Woodin 3.4 with multiverse invariance). Ultrapowers are not stationary correct, so HKP Thm 10 says nothing about M_b, M_c.
- Sargsyan-Trang (st.txt l.861) use the common-range fact "eta in rng(pi_b) cap rng(pi_c) => split above eta": the zipper is standard.
- Woodin's SEM I normal-tree example (non-omega-closed extenders): NOT available in library; one web search gave no construction details. Not checked.

## 8. More proved statements
(Zipper, full proof for arbitrary limit length) T normal Steel-nice, b != c cofinal, gamma = max(b cap c), kappa = min(crit E_{xi_0}, crit E_{eta_0}). For xi+1 in b above gamma put I_xi = [crit E_xi, lh E_xi); same for c. Claim 1: ran(i_{gamma,b}) misses I_xi (ran(i_E) misses [crit, i_E(crit)) and lh E <= i_E(crit E), later crits >= lh E_xi). Claim 2: union of all I's = [kappa, delta(T)). Proof: given zeta in [kappa,delta), take least xi in Z (indices of b- or c-extenders) with zeta < lh(E_xi); if crit(E_xi) <= zeta done; else say xi+1 in b with pred beta: (beta = gamma) then kappa = crit(E_{eta_0}) <= zeta < crit(E_xi) < lh(E_gamma) <= lh(E_{eta_0}), so zeta in I_{eta_0}; (beta > gamma) all lh(E_beta') <= crit(E_xi) for beta' < beta, and by leastness zeta >= sup{lh E_beta' : beta' < beta, beta'+1 in b or beta' in Z}... take eta = least c-index >= beta; its pred beta_c < beta, so crit(E_eta) < lh(E_{beta_c}) <= zeta < crit(E_xi) < lh(E_beta) <= lh(E_eta): zeta in I_eta.
 Hence ran(i_{gamma,b}) cap ran(i_{gamma,c}) cap delta(T) = kappa.

(LWT = local Woodin theorem) W, M_0, M_1 transitive class models of ZFC with the same ordinals, j_e: W -> M_e elementary, j_0(theta) = j_1(theta) = lambda, V_lambda^{M_0} = V_lambda^{M_1} = Q. For transitive P let D(P) = { alpha in P : forced by Col(omega,P): exist transitive Q' and elementary j',j'': P -> Q' with j'(alpha) != j''(alpha) } (Sigma^1_2 in a code, so absolute: D(Q)^{M_0} = D(Q)^{M_1}). Then j_0(D(V_theta^W)) = D(Q) = j_1(D(V_theta^W)); with d = increasing enumeration of D = D(V_theta^W): j_0(d(xi)) = j_1(d(xi)) whenever j_0(xi) = j_1(xi); every alpha < theta with j_0(alpha) != j_1(alpha) is in D; so the least such alpha-bar satisfies d(alpha-bar) = alpha-bar, i.e. D cap alpha-bar has order type alpha-bar. (Same for any absolutely defined subclass of pairs satisfied by the real pair.) NS pairs satisfy the same conclusion, so nothing stronger follows softly.

(Theorem F' = no amalgamation over delta(T)) T normal Steel-nice on V, b != c cofinal wellfounded. Suppose K transitive class, k_b: M_b -> K, k_c: M_c -> K elementary, k_b|delta(T) = k_c|delta(T). Then j_b = k_b i_b and j_c = k_c i_c agree on Ord (Goldberg 3.5 / Woodin 3.4), so
 (a) if i_b(alpha), i_c(alpha) < delta(T) then equal (k injective); with the zipper: for every alpha, i_b(alpha) = i_c(alpha) < kappa, or one image is >= delta(T);
 (b) for A ordinal definable and a in [delta(T)]^{<omega}: a in i_b(A) iff a in i_c(A) (j_b(A) = j_c(A));
 (c) if V = HOD: E_b = E_c, so M_b = M_c, i_b = i_c, contradiction with Lemma A. Same contradiction if there is an extendible and T is above eta = (2^(2^kappa_e))^+ (Goldberg 4.16: j_b|HCD = j_c|HCD; Levy-Solovay: E_b generated by E_b cap HCD).
 So branch models of a counterexample cannot be compared by maps agreeing on delta(T) (under V=HOD or above an extendible).

(Obstruction O, from NS) W = N_1 = Ult(V,F): k_even, k_odd: W -> N same target, crit differ, both fix delta, V_delta subset of W, delta Woodin in W, cof^V(delta)=omega. So: Woodin's theorem fails for external embeddings of an inner model; every canonical inner model K(V_delta) is inside W, so no wellfoundedness test on canonical models over V_delta separates genuine from fake pairs; by Theorem C the chain T lies in no set-generic extension of W.

## 9. Open (candidates for next lemmas)
 NL1: scenario (II) [i_b|Ord = i_c|Ord for distinct cofinal wellfounded branches of a normal Steel-nice tree] is impossible. Consequences already proved under (II): ran(i_b) cap [kappa, delta(T)) empty; alpha_0 = least alpha with i_{0,gamma}(alpha) >= kappa has uncountable cofinality and i_b(alpha_0) = i_c(alpha_0) >= delta(T).
 NL2: mantle reduction (Woodin's stationary tower argument, L7 Thm 4.30, for trees in a small generic extension).
 NL3: Case A (i_b(delta(T)) = i_c(delta(T)) = delta(T)) impossible.

## 10. FINAL THEOREM LIST (all proofs re-checked; this is what goes in the report)
T1  G1 (ZFC, any tree): M_b = M_c => i_b|Ord = i_c|Ord; G1+: agree on CD(delta) for T in V_delta (Kunen commuting for branch embeddings verified through Goldberg Lemma 4.33). Correction: "different critical points" must mean crit(i_b) != crit(i_c); an alternating chain can have equal root crits.
T2  Lemma A (normal Steel-nice): b != c => i_{gamma,b} != i_{gamma,c} and i_b != i_c.
T3  G2/G2+: UEE(eta) + crits > eta => M_b != M_c; with extendible kappa_e and eta=(2^(2^kappa_e))^+: enough that the split happens above i_{0,gamma}(eta).
T4  NS tree and Woodin's stack (L7): i_b = i_c = ultrapower of V by F_omega. (So equal models there are no failure of uniqueness; Lemma A needs normality.) Remark: NS say "in fact ... they are equal!" as a special feature; for Woodin's non-overlapping SEM I tree the paper is not available; G2 PREDICTS M_b != M_c there if it is normal/strictly short and placed above an extendible. W3's sentence "known examples certify through equal models" is unverified for that example.
T5  Theorem C (ZFC): W_0,W_1 grounds of V[g], E_e W_e-extenders in V[g], M_e = Ult(W_e,E_e) with a common ground => i_{E_0}|Ord = i_{E_1}|Ord, and (C+) agreement on gHOD.
T6  Zipper (re-proved, any limit length): ran(i_{gamma,b}) cap ran(i_{gamma,c}) cap delta(T) = kappa. Total disagreement: i_{gamma,b}(alpha) != i_{gamma,c}(alpha) whenever alpha >= kappa and both images < delta(T).
T7  Profile: common ground => e = i_b|Ord = i_c|Ord and ran(e) cap [kappa,delta) empty; gamma=0 => equal root crits kappa and e(kappa) >= delta(T). So alternating chains with different root crits: M_b, M_c in different generic multiverses.
T8  Theorem D (extendible; crits > max(rho*, kappa_e)): no common ground. Equivalences: b=c iff i_b=i_c iff M_b=M_c iff common ground iff equal mantles iff common generic extension iff (above eta) amalgamable over delta(T).
T9  Theorem F' (ZFC): K, k_b, k_c with k_b|delta = k_c|delta => (a) i_b(alpha)=i_c(alpha) or one image >= delta(T); for gamma=0: the branch with the smaller root crit kappa sends kappa >= delta(T) ... (b) E_b, E_c agree on OD sets; (c) impossible if V=HOD or (extendible, tree above eta).
T10 LW / LWT: local Woodin theorem (fixed point of the enumeration of D).
T11 Obstruction O from NS; dead ends d1-d8.
Profile fact used in T9(a): for gamma=0 the task's profile "equal or one image >= delta(T)" is equivalent to: i_b(kappa) >= delta(T) or i_c(kappa) >= delta(T) (kappa = smaller root crit); one-step-lemma chains (i(delta)=delta) violate it.

## 11. Late additions (proved, checked)
(COV = localized tightness) For every successor cardinal rho of V, i_b and i_c are continuous at rho (images of successor cardinals are successor cardinals, never critical points; extender ultrapowers are continuous at regular cardinals other than the critical point). For any set X of rho many common fixed points (e.g. strong limit cardinals of cofinality > |V_{delta(T)+1}|): cov_{M_b}(X) = i_b(rho), cov_{M_c}(X) = i_c(rho) (cov_M = least M-cardinality of a cover in M). Proof: i_b(X) covers; if Y in M_b covers with smaller size then B = i_b(h^{-1})[Y cap i_b(X)] (h: rho -> X bijection) is a small cofinal subset of the regular cardinal i_b(rho). Hence i_b(rho) != i_c(rho) iff the two models assign different covering numbers to the same V-set; if i_b(rho) < i_c(rho) then M_b is not contained in M_c[g] for any M_c-generic g for a poset of M_c-size < i_c(rho). With gamma=0, crit(i_c) < crit(i_b): M_b not subset of M_c.
(Goldberg 3.7 does not localize) needs |A| many common fixed points; below delta(T) there are only kappa.
(Equal ordinal action, scenario II) consequences: ran(e) misses [kappa,delta); least alpha_0 with i_{0,gamma}(alpha_0) >= kappa has uncountable cofinality and e(alpha_0) >= delta(T).

## 12. STATUS: analysis complete; final report = structured output. claimed_status = partial_progress.
Next lemmas proposed: NL1 (scenario II impossible), NL2 (mantle reduction via Woodin's stationary tower argument), NL3 (Case A: delta(T) fixed by both branch embeddings is impossible).
