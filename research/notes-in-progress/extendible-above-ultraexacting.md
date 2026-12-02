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

## Entry 2 (resumed run, Dec 2) -- re-verification of Entry 1 and new results. Self-contained.

Re-verified O1 (correct; uses: V[G]=HOD_x is a set-generic extension of M=HOD^{V[G]} by Vopenka; Grigorieff intermediate model theorem; M ⊆ HOD_p^V).

### O2 (PROVED) homogeneous forcing cannot switch sides
Let κ be extendible in V, P weakly (cone) homogeneous, definable from ordinals and p ∈ V_κ, G generic, V[G] |= ZFC.
Assume V is on the FAR side at κ. Then V[G] fails the HOD Hypothesis provided (a) κ is still extendible in V[G], or (b) P adds no new ω-sequences of ordinals, [or (c) |P|<κ: R9].
Proof (a): H_p:=HOD_p^V=HOD^V[G_p] (Vopenka, small). HOD^{V[G]} ⊆ H_p ⊆ V ⊆ V[G]. If V[G] were near at κ, take ν>κ singular strong limit of V[G], cof ω.
Near side cover property gives ν^{+HOD^{V[G]}} = ν^{+V[G]} (else η=ν^{+HOD^{V[G]}} has V[G]-cof <ν, a cofinal set of size <ν is covered by a HOD-set of size <ν, contra η regular in HOD).
So ν^{+H_p}=ν^{+V}. But ν^{+V} is V-regular ≥κ, hence measurable in HOD^V (far side), hence inaccessible in H_p. Contradiction.
Proof (b): for V-regular γ≥κ, γ>|B_p|^+: γ ω-s.m. in HOD^V via μ; put μ'=max(μ,|B_p|^+); no partition of S^γ_ω into μ' V-stationary sets lies in H_p (pull back along the small Vopenka forcing); (2^{μ'})^{H_p}<γ since γ is measurable in H_p. In V[G]: S^γ_ω is the same set, V[G]-stationary ⟹ V-stationary, HOD^{V[G]} ⊆ H_p. So γ is ω-s.m. in HOD^{V[G]}. All regular cardinals of V[G] above are V-regular. QED.
Moral: ANY forcing answering Q7.1 negatively over a far-side model must be non-homogeneous / not OD from small parameters.

### Basic question needs class forcing (PROVED, easy)
V = L[H], H generic for the Easton product of Add(γ,1), γ regular: no set-forcing extension V[G] satisfies V=HOD_x (x ∈ V[G] has a name in L[H|γ0]; the tail product is homogeneous and definable over L[H|γ0][G]).

### R11 of Round 0 is VACUOUS (PROVED) -- tell coordinator
There is no transitive M |= ZFC with an (external) elementary J: M → M, crit(J) < λ = J(λ), J|V_λ^M ∈ M.
Proof: let k0 = J|V_{λ0}^M where λ0 = sup of critical sequence (κ_n) (the sequence is definable from k0, so in M; J(λ0)=λ0, J(λ0^{+M}) = λ0^{+M}).
J|λ0^{+M} ∈ M: J(ξ) = otp(k0^+(c)) for any code c ⊆ λ0×λ0 of ξ in M (J(c)=∪_n k0(c ∩ V_{κ_n})).
In M: take a partition <S_α:α<κ_0> of S^{λ0^+}_ω into stationary sets, T = J(S), C = {α: J"α ⊆ α} club in M.
Pick α ∈ C ∩ T_{κ_0}; cf^M(α)=ω so J(α)=sup J"α=α; α ∈ S_β (β<κ_0) ⟹ α=J(α) ∈ T_β, contradiction.
So LP1 Thm 2.22 with X_0=X_1=N is only applicable to choiceless N; ultraexactness is never witnessed by one total self-embedding of a ZFC model.

### THEOREM III (PROVED): every ultraexacting cardinal is ultraexacting in a small generic extension of HOD, with the same V_{λ+1}
Let λ be ultraexacting [same proof for exacting]. N := HOD_{V_{λ+1}} (hereditarily OD from parameters in V_{λ+1}).
(1) N = L(V_{λ+1}, R)[E] where HOD = L[E] (E ⊆ Ord OD) and R = {(a,ξ): a ∈ b_ξ}, <b_ξ:ξ<ρ> the canonical enumeration of OD subsets of V_{λ+1}.
  [⊇ clear. ⊆ by ∈-induction: x ⊆ N_0, x OD_a; x' = {(ξ,b): F_0(ξ,b) ∈ x} is OD_a, x' = {(ξ,b): (pair(b,a), f(ξ)) ∈ R}, f ∈ HOD.]
(2) Q := all functions f: η → V_{λ+1}, η<λ^+, ordered by end-extension. Q ∈ L(V_{λ+1}), definable from λ, cone homogeneous (Q|p ≅ Q by shifting), <λ^+-closed in V.
  y := V-generic for Q (a surjection λ^+ → V_{λ+1}). Then V_{λ+1}^{V[y]}=V_{λ+1}, N[y] = L[E][z] |= ZFC for a set of ordinals z coding (V_{λ+1},R,y).
(3) OD^{N[y]} ∩ P(V_{λ+1}) ⊆ OD^N ∩ P(V_{λ+1}) (homogeneity) ⊆ OD^V (N is a definable class). So every OD^{N[y]} subset A of V_{λ+1} has a nontrivial elementary self-embedding of (V_{λ+1},A) (ABGL Thm 3.1 in V); it is determined by its restriction to V_λ ∈ V_{λ+1}, so it is in N[y]. By ABGL Thm 3.1 in N[y]: λ is ultraexacting in N[y].
(4) N[y] = HOD^V[h], h generic over HOD^V for a poset D ∈ HOD^V with |D|^V ≤ beth_4(λ).
  [z0 ∈ V a set of ordinals coding (V_{λ+1},R). Vopenka: HOD[G_{z0}] ⊇ N, generic over HOD for B_0, |B_0| ≤ 2^{2^{μ0}}, μ0 = 2^{2^λ}. y is Q-generic over HOD[G_{z0}]. HOD ⊆ N[y] ⊆ HOD[G_{z0}][y], N[y] |= ZFC. Intermediate model theorem.]
Consequences: (i) HOD |= "some poset of size ≤ beth_4(λ) forces λ to be ultraexacting".
(ii) every small-forcing-invariant property of cardinals > beth_4(λ) holds in N[y] iff in HOD^V.
  FAR side at extendible κ>λ: all V-regular γ≥κ measurable in N[y]. NEAR side: κ supercompact in N[y] (weak extender model).
(iii) N[y] = HOD^V[h]; HOD^{N[y]} ⊆ HOD^V. If HOD^V |= V=HOD_s then N[y] |= V=HOD_{(r,s,h)} (r defines the ground HOD^V).

### THEOREM VII (PROVED modulo standard facts about CCA/McAloon coding): inner-model answer to the basic question
For any α (written for α=λ+1): let H=HOD^V, P := the canonical CCA-coding class forcing as defined in H, starting above θ0 ≥ |D|, |V_{λ+2}|^{N[y]}, ≤θ0-closed in H, H[G] |= V=HOD with every set coded unboundedly often in the continuum pattern. G generic over W*:=N[y]=H[h].
(i) Easton's lemma: P is ≤θ0-distributive over H[h]; so U := W*[G] = H[G][h] has the same V_{λ+1}, P(V_{λ+1}).
(ii) U |= V = HOD_h (sets of H[G] are OD in U since the pattern above θ0 is unchanged by the small forcing D); indeed V=HOD_x with x=(V_{λ+1},R,y) ∈ V_{λ+ω}^U.
(iii) OD^U ∩ P(V_{λ+1}) ⊆ OD^V: A decided by some p ∈ G; A = {a: p ⊩^{W*}_P φ(a,β)} is definable in (N[y],∈,H) from p,β; by homogeneity of Q definable in (N,∈,H) from p,β; N,H definable in V; p ∈ H=HOD^V is OD in V.
(iv) Hence λ ultraexacting in U. U is a forcing extension of the inner model N=HOD_{V_{λ+1}} of V, not of V.
NOT established: OD^V ∩ P(V_α) ⊆ OD^U (would need R to be OD in U).

### Reduction of Q7.1 (consequence)
If Con(ZFC + λ ultraexacting + HOD |= "κ>λ extendible") and the CCA forcing preserves extendibles (Bagaria–Poveda? to verify), then Con(ZFC + extendible above ultraexacting + V=HOD_x), i.e. Q7.1 has a negative answer.
Converse direction (near side ⟹ κ extendible in HOD) NOT proved: target correctness problem: for the least extendible κ, extendibility targets V_β are eventually not Σ_2-correct (least extendible is not C^(2)-extendible), so i|HOD_α maps into HOD^{V_β} ≠ HOD ∩ V_β possibly.

### Observation (PROVED)
κ extendible. If for unboundedly many α there is an elementary i: V_α → V_β, crit κ, i(κ)>α with i|α ∈ HOD, then near side (the derived normal fine U on P_κ(γ) has i"γ ∈ HOD... needs target correctness for 'P_κ(γ)∩HOD ∈ U'; careful). On the far side i"γ ∉ HOD for large γ.

### Dead ends
- Lifting ultraexact j through non-homogeneous OD closed forcing: fails (needs p compatible with j(p)); must fail since lottery/CCA coding over V would give V=HOD + exacting.
- Prikry-type creation of ultraexacting from I2: J|V_λ=k ∉ M_ω[κ-seq] (k ∉ M_1), and by the vacuity result no total J works.
- j-fixed parameters: tail-invariant objects of the sequence k_n (k_{n+1}=k_n(k_n)), e.g. Comm(k)={i: some iterate of i is some k_m}, are in P={p: λ ultraexacting relative to p}; but all have rank <κ, so HOD_p is a small extension of HOD: same side.

## Entry 3 (Dec 2, later) -- preservation facts read in primary sources; inheritance; equivalences. Self-contained.

Sources read this run (extendible-above-ultraexacting/dl2/bp.txt = Bagaria–Poveda arXiv 1810.09195v4; reitz_thesis.txt):
- B–P Thm 1.1 (= BHTU): nontrivial strategically <κ-closed SET forcing destroys extendibility of κ. So coding must be class-length and "reflecting".
- B–P Thm 2.4/Rem 2.5: δ C^(n)-extendible iff Σ_{n+1}-supercompact iff C^(n)+-extendible (for λ ∈ C^(n) there is j: V_λ → V_θ with θ ∈ C^(n), j(δ) ∈ C^(n)).
- B–P Thm 8.2: Jensen's GCH iteration preserves C^(n)-extendibles. Cor 9.7: Reitz's CCA forcing (non-homogeneous, forces V=HOD) preserves C^(n)-extendibles (n≥1; extendible = C^(1)).
- Reitz Def 8 (CCA), Thm 9 (shifting trick: codes appear above any given cardinal), Thm 10/12 (CCA forcing may start at any regular δ, <δ-closed).
  CAVEAT: I use the iterations started above θ0<κ (definable from the parameter θ0 ∈ V_κ); B–P state parameter-free versions; proofs relativize (embeddings have crit κ>θ0) but I did not re-check every line.

### Thm XI (PROVED modulo Woodin's universality thm, cited from memory): near side + C^(2)-extendible ⟹ extendible in HOD
κ C^(2)-extendible, HOD Hypothesis. For μ ∈ C^(2) take j: V_μ → V_η, crit κ, η ∈ C^(2). HOD^{V_μ}=HOD∩V_μ, HOD^{V_η}=HOD∩V_η, so j|(HOD∩V_{α+1}) : HOD∩V_{α+1} → HOD∩V_{j(α)+1} elementary, crit κ. HOD is a weak extender model for κ supercompact (near side), so by universality j|(HOD∩V_{α+1}) ∈ HOD. Hence HOD |= κ extendible.
For a merely extendible κ the targets η are only in C^(1) (least extendible is not C^(2)-extendible) and HOD^{V_η} may be smaller than HOD∩V_η: OPEN whether κ is extendible in HOD.
### Thm XI' (PROVED modulo universality + 'weak extender models have κ-approximation'): two extendibles
κ0<κ' extendible, HOD Hypothesis ⟹ κ' extendible in HOD. For i: V_μ → V_η, crit κ', μ ∈ C^(2): N' := i(HOD∩V_μ) = HOD^{V_η} ⊆ HOD∩V_η; N' has κ0-approx (elementarity, i(κ0)=κ0), agrees with HOD below κ'; so every set of ordinals A ∈ HOD∩V_η has all its <κ0-approximations in N', hence A ∈ N'. So N' = HOD∩V_η; universality at κ0.
Same argument with HCD in place of HOD needs NO side assumption (Goldberg 4.13: HCD(κ0) is a weak extender model for κ0 supercompact): κ' is extendible in HCD.

### General transfer theorem (PROVED modulo cited preservation facts)
Let H be an inner model of ZFC definable in V from ordinals with HOD ⊆ H or more generally such that (i) H(V_{λ+1})[y] = H[h] for a set-generic h (true for H=HOD by Vopenka, for H=HCD(κ) by Goldberg's Thm 4.8), (ii) every subset of V_{λ+1} that is OD from an element of H has a nontrivial elementary self-embedding. Let G be generic over H[h] for the (GCH then CCA) class forcing of H started above θ0 ≥ |D|^H, λ^+.
Then U = H[G][h] |= ZFC + V = HOD_x (x ∈ V_{λ+6}) + λ ultraexacting, V_{λ+1}^U = V_{λ+1}; every extendible of H above θ0 is extendible in U.
(ii) is automatic for H=HOD. For H=HCD(κ), (ii) says: λ is "κ-completely ultraexacting" (every κ-completely definable subset of V_{λ+1}, in Goldberg's sense, is embeddable) =: property (F).

### Cover ⟹ (F) (PROVED, uses Goldberg's notes Prop 3.4 and proof of Thm 3.7 in the 'ultra' version)
If κ>λ is extendible (supercompact suffices) and λ is γ-cover ultraexacting for some γ<κ, then (F): each x ∈ HCD(κ) is OD in (V_α,σ) for club many σ ∈ P_{γ^+}(V_α); cover ⟹ λ ultraexacting relative to some such σ ⟹ relative to x.

### Equivalences (all with a proper class of extendibles, to avoid counting)
(A) λ ultraexacting + HOD Hypothesis;  (E) λ ultraexacting + HOD |= proper class of extendibles above λ;
(B) V=HOD + some poset in V_κ (κ extendible) forces an ultraexacting λ<κ;
(C) λ ultraexacting + V = HOD_x for some x ∈ V_κ (κ least extendible above λ) [then x ∈ V_{λ+6} can be arranged];
(D) λ γ-cover ultraexacting for some γ<κ;   (F) λ κ-completely ultraexacting.
Con(A) ⟹ Con(E) [Thm XI'] ⟹ Con(B) ⟹ Con(C) [(B)⟹(C): M[h]=HOD_{(r,h)}]; (C) ⟹ (A), (C) ⟹ (D) [prewellorder by least rank over the OD set of keys], (C) ⟹ (F) in the same model [κ-complete ultrafilters are generated by their OD restrictions to HOD when V=HOD[small]]; (D) ⟹ (F) in the same model; Con(F) ⟹ Con(C) [transfer theorem with H=HCD].
So Q7.1 has a negative answer (for class-many extendibles) iff any of these is consistent.

### Observation (PROVED): OD in the ultrapower is OD
W a κ-complete ultrafilter on an ordinal, κ > 2^{2^λ}. Every subset of V_{λ+1} that is ordinal definable in Ult(V,W) is ordinal definable in V (Los + κ-completeness: A' = lim_W A_ξ with A_ξ ∈ OD, at most 2^{2^λ} values). Likewise any A of the form {a : B_a ∈ W'} with a ↦ B_a OD and W' ∈ OD_W... The hard case for (F) is definitions that use W∩HOD as a set (not in HOD on the far side).

### Decisive open lemma
(NL-F) If λ is ultraexacting and κ>λ is extendible, then every subset of V_{λ+1} definable from ordinals and one κ-complete ultrafilter on an ordinal has a nontrivial elementary self-embedding. Would give Con(ext above ultraexacting) ⟹ Con(same + V=HOD_x): full negative answer to Q7.1. Fails if V = HCD (e.g. under GA): so at best consistent, or needs extra hypothesis; (NL-F) holds whenever V is a small generic extension of HOD.

## Entry 4 (Dec 2, final for this run) -- verified details and status
- (C)⟹(F) check: if V=HOD[g], |B|<κ inaccessible, every κ-complete ultrafilter W on an ordinal is generated by W∩HOD ∈ HOD (Levy–Solovay: choose in HOD for each b a set Y_b not decided by b; the atom of the partition generated by {Y_b} that lies in W is forced into W by some b* ∈ g, which then decides Y_{b*}; contradiction). So W is OD, CD(κ)=OD.
- (C)⟹(D) check: ultraexacting ⟹ ultraexacting relative to every OD set Y (least counterexample (α,Y) is fixed by an ultraexact j: X → V_ζ, and j|(X∩V_α) is an embedding relative to (V_α,Y)); with V=HOD_x the levels of the prewellorder 'least rank over the OD set D of keys' are OD of size ≤ |D|.
- Extendibles of V above κ are extendible in HCD(κ) simply because HCD(κ) is a ground of V by a forcing of size <(2^{2^κ})^+ (Goldberg Prop 4.10) -- no universality theorem needed for Con(F) ⟹ Con(C).
- x in U = HOD[G][h]: x=(y*,R*) with y* the wellorder of V_{λ+1} induced by y and R* the wellorder of {b_ξ}; rank ≤ λ+5.
- General α (basic question, inner-model form): for α=β+1 use Q_β = functions η → V_{β+1}, η<|V_β|^+; get U with V_{β+1}^U=V_{β+1}, OD^U∩P(V_{β+1}) ⊆ OD^V, U |= V=HOD_x, x ∈ V_{β+ω}. For limit α apply to α+1.
- Next lemmas recorded: (NL-F); single-extendible inheritance (κ extendible + HODH ⟹ κ extendible in HOD); choiceless-source version: in the ABL model V[G]_δ from ZF + Reinhardt + extendible κ>λ, every κ-complete ultrafilter on an ordinal is OD from a parameter in V_λ (would give (F), hence a negative answer to Q7.1 relative to choiceless cardinals).
- STATUS: partial progress. Q7.1 not settled. Results: O1, O2, set-forcing example, R11 vacuity, Theorem III, transfer theorem, inheritance theorems, equivalence (A)-(F), OD-in-ultrapower observation.
