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
