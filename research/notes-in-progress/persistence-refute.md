# Route A4' (Persistence / RW: REFUTE it) -- progress notes

Started 2026-11-29. No earlier notes file existed for this route: fresh start.

Statement under attack (Q3):
 RW: for countable transitive M, elementary pi: M -> V_theta, T a countable normal (Steel-)nice tree on M of limit length,
     a pi-realizable cofinal branch c of T is wellfounded in the copied tree piT.
 Goal: build M, pi, T of length omega and c cofinal, pi-realizable, but illfounded in piT.

## Log
- [start] Plan: (1) read cbh.txt (Neeman-Steel) section 3, Steel sc2019 defs of nice, Martin-Steel-style realizability; earlier-round
  files on Q2/Q3/W2 (allres/, w2/, ref_a2_*). (2) analyze the fiber criterion precisely. (3) attempt construction / or prove Persistence.

# ===== RUN 2 (2026-12-02): resumed. The earlier run left only the plan above (no mathematics). Fresh start on the math. =====
- [run2 start] Reading: dl/cbh.txt (Neeman-Steel) in full; allres/*ubh-uniqueness* (Q2,Q3) + referee reports (W2);
  ref_ubh_as/as.txt (Andretta-Steel) for realizability definitions; sc2019.txt for Steel-nice.

## [run2 entry 1] Structural facts established so far (all re-derived by me; proofs short)
F1 (necessity of two realizable branches). For a countable plus-two (e.g. normal Steel-nice lifted) tree T of length omega on a hull
   (M,pi): piT has a cofinal wellfounded branch b (Martin-Steel), which is pi-realizable (Fact R = S8). So a length-omega
   counterexample (c realizable, copy-illfounded) to RW ALWAYS comes with a second realizable branch b != c: every length-omega
   counterexample to RW is a counterexample to (U).
F2 (Observation / square lemma, generalizing W2). Let pi0: M -> V_theta, T on M with cofinal branches b, c (M_b wellfounded).
   Let i_bT be the copy of T to M_b, P = its c-branch model, g = i^{i_bT}_c o i_b = (i_b)^c o i_c : M -> P (copy square).
   If there is rho: P -> V_theta elementary with rho o g = pi0, then BOTH b and c are pi0-realizable
   (sigma_b = rho o i^{i_bT}_c, sigma_c = rho o (copy map M_c -> P)).  So: if P is merely elementarily embeddable in V_theta by rho,
   then b, c are both (rho o g)-realizable.  [W2's refutation of (U) is the case M = Ult(Q,Fbar), NS chain.]
F3 (dead end, verified). The "obvious" hull does NOT work: with j: V_Theta -> V_Theta' (extendible-type), F = E_j|delta satisfying NS (A1),(A2),
   k: Ult(V_Theta,F) -> V_Theta' the factor map (k|V_delta = id), hull pi' : Q -> V_Theta'' containing everything, M = pi'^{-1}(Ult(V_Theta,F)),
   pi = k o pi'|M : M -> V_Theta'.  Then pi Tbar = T (the NS chain on V), but the V-illfounded branch c is NOT pi-realizable:
   realizability depends only on (V_deltabar^M, pi|V_deltabar^M) (height independence, cof-omega/ZFC heights), and that pair is the
   restriction of the hull (Q,pi') which contains Tbar and sees c illfounded.
   MORAL: if (V_eta^M, pi|V_eta^M) is the restriction of a hull that contains the tree, the copy-illfounded branch is not realizable.
F4 (reformulation). c is pi-realizable iff the tower E_c^{piT} restricted to generators in ran(pi_infty) and sets in ran(pi) has a fiber.
   A counterexample needs a T-closed countable X_0 (E_n in (X_0)_n for all n) for which that countable subfamily has a fiber though the
   full tower is not countably complete.
F5 (transfer). If W is a transitive model, W |= "not RW via (M,pi,T,c)", pi: M -> V_theta^W, and e: V_theta^W -> V_theta' is elementary
   (V_theta^W correct about illfoundedness of c in piT, e.g. cof^W(theta) > omega large), then (M, e o pi, T, c) refutes RW in V.
PLAN: (1) verify normal+Steel-nice form of the NS chain (W2's unverified step); (2) decide illfoundedness in the copy:
   need an instance of UBH for the copied tree (Q-structure region, or a model where nice-UBH is a theorem).
