# Route Q8: Goldberg's Problem 5.1 (refute homogeneously Berkeley cardinals in ZF)

Notes file created at start of run (no earlier notes existed for this route).

## Log
- [start] File created. Plan: read L5 (dl/CoverExact.txt) Def 2.12, Prop 2.13, Remark 2.4; then work on mathematics.

## Setup and first observations (all ZF, proofs easy; re-verify when writing up)
Def (L5 2.12): delta homogeneously Berkeley (HB) iff for all transitive M >= P(delta), all beta<delta, exists A in [delta]^delta
s.t. for all B in [A]^delta exists elementary j:M->M, beta<crit(j)<delta, j(A)=B.
Notation: e_X = increasing enumeration of X; E^M(X,Y) = {j:M->M elem, crit in (beta,delta), j(X)=Y}.

O1. Parameter trick: for any set p, applying HB to M' = trcl({<M,p>}) u P(delta)-ish gives A with all j also fixing p (p definable
    in M' as part of the unique max-rank element). So HB => Berkeley, and can always demand j(p)=p for finitely many set params.
O2. delta is regular (delta -> (delta)^2 fails for singular), j(delta)=delta, j(e_A)=e_B i.e. j(a_xi)=b_{j(xi)}.
    min A > beta necessarily; crit(j) <= min(A \ B).
O3. Type-homogeneity: all B in [A]^delta have the same M-type over parameters in V_{beta+1} (indeed any F:[delta]^delta -> V_{kappa}
    fixed by the j's is constant on [A]^delta). Increasing sequences from A of any fixed length <= delta are M-indiscernible over V_{beta+1}.
    "Remarkability": if tau(a) < a' < a (a',a in A) for an M-definable term then tau is constant on A above a' (else a delta-sequence
    of ordinals strictly monotone below a').
O4. Level trick: if A is homogeneous for (V_{alpha+omega},beta) then every B in [A]^delta is homogeneous for (V_alpha,beta).
O5. WLOG A discrete (no element is a limit point of A): pass to successor-indexed elements. WLOG all elements have cofinality omega
    (pass to Gamma_A = {sup_n a_{omega xi+n}}; then only "weak" homogeneity: every Delta in [Gamma]^delta is j(Gamma) for some j).
O6. Fix(j) cap delta is omega-closed unbounded; for xi in Fix(j): j(a_xi)=b_xi, so a_xi fixed iff a_xi=b_xi.
O7. Cocycle: for j with j(A) subset A put f_j in Inc(delta) with j(e_A)=e_A o f_j. Then f_{i o j} = f_i o i(f_j). HB says j |-> f_j is onto Inc(delta).
O8. Final segments T_a = A \ a (a in A): c(a,a') := min crit E^0(T_a,T_a') <= a does not depend on a' (remarkability); either c constant
    (Case 1) or strictly increasing with sup(A cap a') <= c(a') <= a' (Case 2); in Case 2 every j in E^1(T_a,T_a') has crit exactly c(a), j(c(a))=c(a').

## Dead ends so far
D1. Linear-order argument of L5 Remark 2.4 needs a tournament on [delta]^delta / ~ (blockwise tail equivalence); a j-invariant linear order on a
    quotient where A_even, A_odd are swapped by j_B (B = successor-indexed elements of A: j(A_even)=A_odd, j(A_odd) ~ A_even) would refute HB,
    but ZF gives no such tournament (and partition properties kill them, cf. E_0 under Baire property). Definable linear orders can't have
    period-2 points. So need to use more than one B / the embeddings themselves.
D2. Cardinality diagonalisation against {j(A)} impossible (E(M) is huge).

## Session 2 (resumed 2026-12-02). Re-verified O1-O8; new findings.
Conventions: E_al = {j: V_al -> V_al elementary, beta<crit(j)<delta, j(delta)=delta} (al limit). A is (al,beta)-homogeneous
if every B in [A]^delta is j(A), j in E_al. T_a = A \ a. For T in [A]^delta: sigma^al(T) = min{crit j : j in E_al, j(T)=T}.

N1 (ZF, proved). Application: for limit al and k,j in E_al, k[j] := union_g k(j|V_g) is in E_al, crit = k(crit j),
   k[j](k(x)) = k(j(x)). (Elementarity via satisfaction sets S_{phi,g}; no choice.) Hence k"K(T,T) subset K(k(T),k(T)): only an inequality
   sigma^al(k(T)) <= k(sigma^al(T)) for k in E_al; EQUALITY needs k in E_{al+omega}.
N2 (WARNING, restriction). j in E_al' need NOT fix al < al' (Berkeley embeddings move ordinals above delta). Only al' = al+omega*n
   (or al made definable / a parameter) restricts. So "A homogeneous for all al simultaneously" is NOT available by the naive
   decreasing-sequence argument. Level trick O4 is fine (al+omega -> al).
N3 (KEY CONDITIONAL). "Stable Lemma 2": IF sigma is an invariant with (a) k(sigma(T)) = sigma(k(T)) for all k in a family K for which
   A is hereditarily homogeneous, and (b) for each T some j* in K with j*(T)=T, crit(j*) = sigma(T), THEN sigma(T) >= sup(A cap min T)
   for all T in [A]^delta. Proof: else theta_2: sigma(B\{min B}) < min B for all B in [A]^delta; a |-> sigma(T_a) nondecreasing below a_0,
   so eventually = sigma*; j* in K with j*(T_a)=T_a, crit sigma*, maps T_a' to T_{j*(a')} so sigma* = j*(sigma*) > sigma*.
   AND this conclusion REFUTES HB: j in E(A, A\{a_0}) fixes T_{a_omega} (e_B = e_A above omega) but crit(j) <= a_0 < sup_n a_n.
   So: HB is refuted as soon as stability (a)+(b) can be arranged for one family K. With K = E_{al+omega}, sigma = sigma^al, (b) fails
   in general: what the argument really proves is
N4 (ZF, proved; "critical point drift"). If A is hereditarily homogeneous for E_{al+omega}, then for all large a in A:
   sigma^{al+omega}(T_a) > sigma^al(T_a)  [in case theta_2^al], i.e. min crit of the stabiliser of a tail strictly increases with the level,
   OR sigma^al(T) >= sup(A cap min T) for all T, which is impossible by the shift embedding. Hence theta_2^al(A) ALWAYS holds:
   sigma^al(T) < min A for every T in [A\{a_0}]^delta, and sigma^{al+omega}(T_a) > sigma^al(T_a) for all large a.
   (Sanity: in a sharp-like picture with a club I_al of level-al indiscernibles this is "min I_{al+omega} > min I_al"; consistent.)
N5 Sharp-like sanity picture: club I of indiscernibles, j_f for order preserving f: I -> I; homogeneous sets = discrete subsets of I.
   Any proposed refutation must fail in (or exploit a specific defect of) this picture. Defect candidates: (i) full E_al is definable in
   V_{al+omega}, so level-(al+omega) embeddings fix min I_al etc.; (ii) terms with infinitely many indiscernibles.
N6 (ZF, proved) Every map h: delta -> V_{beta+1} is constant on an omega-club (all cof-omega limit points of a homogeneous set for
   (V_al, h)); the omega-club filter is an ultrafilter mu, "V_gamma-complete" for all gamma<delta; no surjection V_gamma -> delta.
   More generally every invariant F: [delta]^delta -> V_{beta+1} is constant on [A]^delta ("partition property past the continuum").
N7 Homogeneous sets are discrete (contain none of their limit points), hence nonstationary; A not in OD_x for x in V_{beta+1}
   (else P(delta) subset HOD_x, wellorderable, contradiction with the partition property).

### CORRECTION to N3/N4 (same session)
N3 is VACUOUS: (a) and (b) contradict each other outright (j* fixes T hence fixes the level-definable ordinal sigma(T), so it cannot
have crit = sigma(T)). All that survives is the trivial "drift": any ordinal definable from T at level al is fixed by every level
(al+omega) embedding fixing T; so sigma^{al+omega}(T) > sigma^al(T) for every T. No refutation from this. Do not pursue "stability of
min-crit invariants": it is impossible in principle (N3'), unless the invariant is NON-INCREASING in the level (see gamma below).

## New PROVED results (ZF), with full proofs sketched here
Notation: E^g_al = {j: V_al->V_al elem., g<crit j<delta, j(delta)=delta}; H^al_g = {A in [delta]^delta: all B in [A]^delta are j(A), j in E^g_al};
H^al_g(p): same with j(p)=p. HB => H^al_g(p) nonempty for all limit al>delta+omega, g<delta, p in V_al (code p by the top element trick O1).

LEMMA T (tightness / automatic diagonal homogeneity). Let al be a limit ordinal > delta+omega, beta<delta, A in H^{al+omega}_beta.
Then for EVERY B in [A]^delta:  B \ {min B} is in H^al_{min B}.
Proof. a_0=min A. Take A' in H^al_{a_0}(A) (HB with parameter A). min A' > a_0. pi(x) := min(A \ (x+1)) for x in A'; pi is definable
from A, so k(pi(x)) = pi(k(x)) for the witnesses k (they fix A). Pairs from A' are indiscernible (send (a'_0,a'_1) to any (x<y) by a
witness k), so pi is constant or injective on A'; constant is impossible (pi(x)>x, A' unbounded). So A'' := pi"A' is in [A]^delta,
min A'' > a_0, and A'' in H^al_{a_0}: for B'' in [A'']^delta put B' = A' cap pi^{-1}B''; a witness k for (A',B') has k(A'') = pi"B' = B''.
Let F(X)=1 iff X\{min X} in H^al_{min X}; F is definable in V_{al+omega} from delta. F({a_0} u A'')=1, {a_0} u A'' in [A]^delta, and
every B in [A]^delta is j(A) with j in E^beta_{al+omega}, j(F)=F. So F=1 on [A]^delta. QED
COR T1. A as above; C subset B in [A]^delta, a in A with B cap (a+1) = C cap (a+1). Then some k in E_al has crit(k) > a, k(B)=C.
   In particular (tight shift) for every a in A with A-successor a+: some k in E_al, a < crit(k) <= a+, k(A) = A\{a+}, k|(a+1)=id.

GAMMA-INVARIANT. gamma^al(T) := sup{g : T in H^al_g} (<= min T). Facts (A in H^{al+omega*2}_beta, T in [A]^delta):
 (g1) gamma^al(T) > a for every a in A cap min T (Lemma T).  (g2) gamma^{al'}(T) <= gamma^al(T) for al' = al+omega*n: NON-INCREASING
 in the level, hence stabilises after finitely many steps (no drift!); the stabilisation index is the same for all T in [A]^delta.
 (g3) k(gamma^al(T)) = gamma^al(k(T)) for k in E_{al+omega}.
 Dichotomy on [A]^delta: Case I gamma(T) = min T for all T; Case II gamma(T) < min T for all T.
 In Case II (at a stable level): gamma(T) depends only on min T (g(a) := gamma(T), pred_A(a) < g(a) < a), every shift k in E(T,T^-)
 has crit(k) <= g(min T), and A^ := g"A is again homogeneous (A^ = Gamma(A), Gamma definable) and A^ is in Case I.
 [Proof that gamma(T)=gamma(T') when T' subset T have the same min: T^- in H_{t_0} gives k with crit>t_0>gamma(T), k(T)=T'.]
 So WLOG Case I: T in H_g for every g < min T, all T in [A]^delta ("fully tight" homogeneous set).
 Sub-cases of Case I: I-a: min T is itself the critical point of a shift k in E(T,T^-) (then every increasing omega-sequence from A,
 followed by a tail, is the critical sequence of an embedding); I-b: shift critical points are cofinal in min T but never equal to it.
