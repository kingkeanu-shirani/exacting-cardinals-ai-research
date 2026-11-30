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
