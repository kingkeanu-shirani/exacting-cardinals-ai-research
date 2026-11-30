# Route B8: reduction to canonical grounds -- progress notes

(Started fresh 2026-11-29; notes dir was empty, so no earlier notes for this route existed.
 Existing downloads from an earlier interrupted run: B8_grounds/goldberg_usuba.txt, B8_grounds/usuba_ext.txt,
 B5_uniqueness/uniq.txt.)

## Log
- [start] Plan: (1) read LP1 Thm 1.6, Goldberg notes Thm 3.7/3.8, uniq.txt Prop 4.11/Thm 4.14/4.15, usuba_ext, goldberg_usuba.
  (2) determine what survives in N=HCD and the mantle. (3) aim for a theorem "Con(CONF) -> Con(CONF + Phi)" or "CONF + Phi inconsistent".

## Sources read so far (primary text)
- L5 CoverExact.txt (all). L3 LP1: Thm 1.6 statement+proof (sec.5), Lemma 2.11, Prop 2.16-2.18, Thm 2.19-2.22, Lemma 4.1.
- B5_uniqueness/uniq.txt (Goldberg, Uniqueness of elementary embeddings): sec 3 (Thm 3.4,3.5,3.7), sec 4.1-4.2 (Prop 4.1-4.2, Thm 4.3,
  Lemma 4.4, Thm 4.5 Kunen, Cor 4.6, Prop 4.7, Thm 4.8-4.14, Lemma 4.16, Thm 4.19), sec 5.2 (Thm 5.8, Cor 5.10-5.11, Thm 5.12-5.20 Weak UA).
- B8_grounds/usuba_ext.txt (Usuba, Extendible cardinals and the mantle) all; B8_grounds/goldberg_usuba.txt (Goldberg, Usuba's extendible cardinal) all.

## Verified facts (from the primary texts) -- setting CONF: delta extendible < lambda exacting, N = HCD(delta) = HCD
F1 (uniq Thm 4.3, 4.9, 4.10, 4.13, 4.14) N |= ZFC; N is a ground of V by a poset of size <= 2^{2^delta}; N has the delta-cover and
   delta-approximation properties; N is a weak extender model for the supercompactness of delta (so delta is supercompact in N);
   every U in UF_delta(Ord) has U cap N in N. Prop 4.7: if V_delta subseteq CD(delta)_x then V = HCD(delta)_x.
F2 (LP1 Thm 1.6(1)(a), proof read: stationary tower; statement is "if P in H(lambda) forces lambda exacting and cf(lambda)=omega then lambda exacting")
   + U1 (re-verified by me: argument with normal cofinal c, j(c) agreeing on a club of rho gives fixed points of j below lambda)
   ==> lambda is exacting in N and cf^N(lambda)=omega. Same for every ground W of V by a poset in H(lambda) that is definable from a parameter in V_lambda.
F3 (Usuba) mantle M = delta-mantle is a ground. (Goldberg-Usuba Prop 2.2) delta is extendible OVER a ground W iff W is a delta-ground.
   Goldberg's Thm 3.1 model: V[G], G for Easton product of Add(lambda_eta^+,1), eta<delta: delta extendible in V[G], V not a delta-ground.
   So the restriction of extendibility embeddings does NOT witness extendibility of delta in N or in the mantle when these are not delta-grounds.
F4 (uniq Thm 5.8-5.16) Weak UA + extendible kappa ==> every kappa-complete ultrafilter on an ordinal is OD ==> HCD = HOD ==> V generic ext of HOD.
   Hence CONF + Weak UA is inconsistent (given R4/R12(d)); this is in the literature implicitly.

## Dead ends / observations
D1 HCD(delta) is NOT idempotent in general: W |= GA + V=HOD + delta supercompact, c Cohen real over W, h generic for the homogeneous
   coding forcing R_c (GCH pattern at aleph_{n+1} iff n in c). Then HCD(delta)^{W[c][h]} = W[c] but HCD(delta)^{W[c]} = W. So "N |= V = HCD(delta)" can fail;
   criterion: HCD(delta)^N = N iff V_delta^N subseteq CD(delta)^N (Prop 4.7 in N).
D2 In W[g0], g0 subseteq delta Cohen over W (delta indestructible supercompact, W = HOD^{W[g0]}), V = HCD(delta) holds although g0 is not OD:
   by the delta-approximation property of HCD(delta), HCD(delta) = V iff V_delta subseteq HCD(delta).
D3 Could not prove delta extendible (or even measurable) in the mantle; Kunen-style resurrection (Add(delta,1) = Suslin tree * branch) shows
   non-small forcing can create large cardinals at delta in general, so no soft argument. Left as gap.
D4 Could not decide whether V_lambda |= "delta is extendible" (lambda, kappa_0 need not be Sigma_2-correct).
