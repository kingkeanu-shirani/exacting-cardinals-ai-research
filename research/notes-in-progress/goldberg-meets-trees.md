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
