# Route Q2 (hod-properties): HOD in the presence of an exacting cardinal
# LP1 = papers/2609.32338.txt, Questions 4, 6, 7, 8.

## Log
- [start] Notes file did not exist; starting fresh. Plan: read LP1 Thm 1.8, Sec 6, Sec 7 exactly; then attack Q4(1) (weak compactness of lambda in HOD), Q7/Q8 (I3 in HOD).

## 1. Sources read so far (exact statements)
- LP1 (dl/forcing_exacting.txt, PDF-text; better than papers/2609.32338.txt which drops formulas): Q4, Q6, Q7, Q8, Thm 1.8,
  Sec 6.1 (Prop 6.1 subtle in HOD; Thm 6.2; Cor 6.3 stationary limit of HOD-measurables; Cor 6.4; Thm 6.5), Sec 7.
- LP1 Cor 2.20 (ZF): j: V -> M elementary, lambda first nontrivial fixed point, N subset of M transitive ZF model, V_lambda in N,
  cof^N(lambda)=omega, wellorder of V_lambda in N, j|N : N -> N elementary  ==> lambda exacting in N.
- LP1 Prop 2.5: for I2 j with iteration (M_n, j_{m,n}), j|M_omega : M_omega -> M_omega, j(j_{0,omega}(x)) = j_{0,omega}(x).
- ABGL Thm 3.4 (ZF+DC_lambda): lambda exacting iff every nonempty OD A subset V_{lambda+1} has x,y in A with elementary (V_lambda,x)->(V_lambda,y).

## 2. LEMMA A (internal exacting embeddings) -- PROVED, re-checked once
Setting: lambda exacting. zeta'' < zeta' < zeta, each lower one definable from lambda in the next V_zeta (e.g. successive elements of C^(3) above lambda).
(X,j) exacting pair for (lambda,zeta), k = j|V_lambda, crit seq kappa_n.
(a) For every n there is an exacting pair (X',j') for (lambda,zeta') with (X',j') IN X and j'|V_{kappa_n+1} = j|V_{kappa_n+1}.
    Proof: (X cap V_zeta', j|(X cap V_zeta')) is an exacting pair for (lambda,zeta') lying in V_zeta (j(zeta')=zeta'); so
    V_zeta |= "exists exacting pair for (lambda,zeta') extending p", p = j|V_{kappa_n+1} in V_lambda subset X; X elementary in V_zeta.
(b) j(j') is an exacting embedding for (lambda,zeta'), crit = kappa_1, and j(j')|V_{kappa_{n+1}+1} = (k.k)|V_{kappa_{n+1}+1}
    (k.k = union_m k(k|V_{kappa_m}), crit seq kappa_1,kappa_2,...). Iterating (pick j'' in X approximating j(j'), apply j) gives for all m,n
    an exacting embedding for (lambda,zeta') with crit kappa_m sending kappa_i -> kappa_{i+1} for m <= i <= m+n.
(c) CONSEQUENCE: if A subset lambda is definable in V_zeta'' from lambda and ordinals < kappa_m, then either kappa_i in A for all i>=m or for no i>=m.
    Hence F_j := {A in P : kappa-seq almost contained in A} is an ULTRAFILTER on P := P_lambda^{zeta''} := {A subset lambda: definable in V_zeta'' from lambda and ordinals<lambda};
    P is in HOD, |P|^HOD = lambda; F_j is HOD-<lambda-complete and HOD-normal on P (closure points: an ordinal <lambda fixed by an exacting embedding is below its crit).
(d) So lambda is weakly compact in HOD  <==  for the HOD-least bad lambda-sized family, SOME F_j (restricted) is OD.
    Code x_j = {xi<lambda : e(xi) in F_j}; x_j cap kappa_m = y_{kappa_m} := {xi<kappa_m : kappa_m in e(xi)} is in HOD: x_j is a cofinal branch of a lambda-tree of HOD. (So this is circular unless uniqueness/OD-selection is proved.)

## 3. Status of uniqueness (**) "all exacting embeddings with crit above the parameters of A agree on crit in A"
- NOT proved. Evidence it can FAIL: in V[g] (g Prikry for U from an I2 j) exacting embeddings (minimal form) = elementary self-maps of (V_kappa0, Th_U) lying in V[g].
  If j' is another I2 embedding, same crit kappa0, measure U' != U, then j' preserves j'_{0,omega}(Th_U) (Prop 2.5(2)), so Prikry_{U'} adds a self-embedding of (V_kappa0,Th_U) with crit seq inside any Z in U';
  by absoluteness through V[g x g'] the tree of approximations (in V[g]) is illfounded, so V[g] has such an embedding too. E.g. Z = {alpha<kappa0: V_kappa0 |= alpha is crit of an I2 embedding}.
  (Caveat: gives a Th-preserving k, i.e. an embedding of the definable closure; official exacting pair needs Osinski-type extension. Not yet checked.)
- Least-splitting-index trick: if some A splits the zeta'-exacting ultrafilters, the least index of such A is definable from lambda, hence below crit of every zeta-exacting embedding. No contradiction (two levels).

## 4. Counter-model attempts for Q4(1) (lambda not weakly compact in HOD)
- Reduction: for I2 j with measure U, N = M_omega[kappa-seq]: HOD^N = j_{0,omega}(HOD^{V[g]}), so lambda w.c. in HOD^N iff kappa0 w.c. in HOD^{V[g]}.
- Kunen-style ground V = W0[b0] (T0 homogeneous kappa0-Suslin tree in W0, b0 generic branch, kappa0 measurable in V):
  * no normal measure (indeed no kappa0-complete uniform ultrafilter) of V is OD from W0-parameters in V (its limit branch b^U_f would be).
  * but in V[g], every d in PL_{W0} (W0-Prikry-like omega-sequences) has U_d in V (stem argument), and V[g] contains no Prikry sequence for another normal measure;
    heuristic: U cap W0 is the unique W0-normal W0-ultrafilter induced by sequences of V[g] ==> U cap W0 is OD_{W0} in V[g] ==> branch in HOD^{V[g]}. So Kunen-style model probably does NOT work (not fully proved; gap: diagonal sets in W0).
  * products of Prikry forcings for the conjugate measures add Cohen reals / generic patterns; no symmetric singularization found.
