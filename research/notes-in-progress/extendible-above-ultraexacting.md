# Route Q4: ABGL Question 7.1 (extendible above ultraexacting vs HOD Hypothesis) and the 'basic question'

Notes file started (no earlier notes existed for this route). Format: dated entries, each self-contained.

## Entry 0 (start)
- Task: (b) basic question: given alpha, is there a forcing extension V[G] preserving V_alpha, not changing OD subsets of V_alpha, with V[G] |= 'every set is OD from parameters in V_{alpha+omega}'?
- (a) does ZFC + 'extendible above an ultraexacting' refute the HOD Hypothesis?
- Plan: read L2 (ABGL) Sections 4, 5, 7 first; then attack (b).

## Entry 1 (after reading ABGL Sec 3, 4, 7; Goldberg uniqueness Sec 4)
### O1 (obstruction to the hinted 'homogeneous coding with a key'), PROVED
Claim. Let P be a forcing (set, or class forcing with the forcing theorem) definable from a set parameter p and weakly/cone homogeneous, so HOD^{V[G]} ⊆ HOD_{p}^V. If V[G] |= 'V = HOD_x for a set x' then V |= 'V = HOD_y for a set y' (so V already satisfies the HOD Hypothesis by R12(d)).
Proof. W := HOD^{V[G]} ⊆ HOD_p^V ⊆ V ⊆ V[G] = W[x'] (Vopenka: HOD_{x} is a set-generic extension of HOD). Intermediate model theorem (Grigorieff): V = W[A], A ∈ V a set. Elements of W are OD_p in V, so V = HOD_{A,p}. QED.
Consequence: a homogeneous OD coding can answer the basic question positively only over V of the form HOD_y; useless for Q7.1 over a far-side model.
### Structural remark
Any solution of the basic question has V[G] = M[y0], M = HOD^{V[G]}, y0 ∈ V_{α+ω+2}^{V[G]}, V ⊆ M[y0]. If V is not HOD_y for a set y then M ⊄ HOD^V: new OD sets must appear.
### Inner-model variant (N[G]) -- works but loses control of the extendible
If λ ultraexacting, N := HOD_{V_{λ+1}} |= ZF + DC_λ, λ is ZF-ultraexacting in N (OD^N ⊆ OD^V, embeddings are coded in V_{λ+1}); forcing a wellorder G of V_{λ+1} with <λ^+-closed cone-homogeneous OD forcing gives N[G] |= ZFC + V = HOD_{G} + λ ultraexacting + HOD Hypothesis. (Same as ABL's L(V_{λ+1})[G].) OPEN: is κ (extendible > λ in V) extendible in N[G]?
### Idea under test
'Uniqueness on ordinals' (Goldberg Thm 3.5) for extendibility embeddings V_γ → V_γ' would give: extendibles are extendible in HOD_{V_{λ+1}} regardless of the side. Check whether the proof of 3.5 adapts to set-sized embeddings.
