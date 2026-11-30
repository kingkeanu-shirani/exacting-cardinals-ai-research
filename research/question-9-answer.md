# A ZFC version of Theorem 1.9 of Lücke–Poveda (a positive answer to their Question 9)

## 1. Status

The argument in this note was produced by an AI research agent and checked line by line by two independent AI referee agents, who found it correct and listed repairs; the note is a rewrite with those repairs applied, except that the textbook citations could not be replaced by checked references (see below). No human expert has checked it; it is a claimed proof awaiting verification. Three passages were written after that refereeing: the formulation of Lemma 1 through the tail class e and Boolean values (the refereed proof is the same stem-swapping argument), the automorphisms in 4(b) (the refereed text used cone isomorphisms), and 4(f), which writes out sketches made by the referees. A third AI referee agent then re-derived the finished text line by line, these three passages included, and compared the quotations and theorem numbers of LP, ABGL and [ABL24] with the sources; it found no mathematical error, corrected some citations and wording, and added a few one-line justifications. The following cited results were not re-verified by any of the agents and are used on the authority of the sources. (i) Kafkoulis [Kaf94], which none of the agents could consult: the two facts LP quote from it that the proof needs are re-proved in Lemma 2 below, its DC result is used only in an alternative argument on which nothing depends, and possible overlap of Lemmas 1–3 with [Kaf94] could not be checked. (ii) Friedman's theorem [Fri06, Theorem 2] and the details of the proof of LP Lemma 2.6: they enter only in Corollary B, exactly as they enter LP's Theorem 1.9. (iii) Gitik's handbook chapter [Git10, §1], for the Mathias criterion and the basic properties of supercompact Prikry forcing, used exactly as in LP. (iv) Lévy's theorem that DC below a singular cardinal gives DC at it (alternative argument only). (v) Reitz's paper [Rei07], to whose formulation of CCA §2 appeals: it was not consulted, and the formulation is quoted from memory. Textbook facts (Jech, Set Theory, Theorem 13.9 and Lemma 15.43; the Lévy–Solovay argument for extendible cardinals) are quoted with numbering from memory, not checked against the books. LP and ABGL are themselves preprints; the results of LP and ABGL used here (LP Proposition 2.5, Lemma 2.7 = [ABL24, Lemma 2.3], Theorem 2.9 = ABGL Theorem 3.4, Proposition 2.18, Corollary 2.20, Theorem 6.6(2)) were re-read by the referees. Novelty was checked only against the arXiv record of LP (version 1) and a few web searches.

LP denotes Lücke–Poveda, The effects of forcing on exacting and ultraexacting cardinals (arXiv:2609.32338v1); ABGL denotes Aguilera–Bagaria–Goldberg–Lücke, Large cardinals beyond HOD (arXiv:2509.10254). Bracketed keys such as [Kaf94], [Git10], [Fri06], [Mer11] are those of LP's bibliography.

## 2. Statement

**Hypothesis (H)** (the hypothesis of LP Theorem 6.6). j : V → M is an I2-embedding with least non-trivial fixed point λ, and the CCA holds in V_λ.

Here CCA is the Continuum Coding Axiom of LP §2.1: for every set of ordinals a ⊆ α there is an ordinal ϑ with a = {β < α : 2^(ℵ_{ϑ+β+1}) = ℵ_{ϑ+β+2}}. (We read the exponent in LP's display as ℵ_{ϑ+β+1}, as in Reitz's formulation.)

**Theorem A.** Assume (H), and let M̄, x⃗, μ̄ and N be as in the proof of LP Theorem 6.6 (recalled in §3). Let P = P(λ)^N, and let Q ∈ N be the set of all injections q : ξ → P with ξ < μ̄ that belong to N, ordered by end-extension (q′ ≤ q iff q ⊆ q′). Then:

1. In N, μ̄ = λ⁺, the poset Q is definable from λ and weakly homogeneous (for all q_1, q_2 ∈ Q some automorphism σ of Q makes σ(q_1) compatible with q_2), and every function from λ into N that lies in a Q-generic extension of N lies in N.
2. If H is Q-generic over N, then N[H] is a transitive model of ZFC of height j_{0,ω}(λ) with the same V_{λ+1} as N, in which 2^λ = λ⁺ = μ̄, λ is an exacting cardinal, and λ⁺ is extendible in HOD_x for every x ⊆ λ. Moreover HOD^{N[H]} = M̄.
3. Some Q-generic filter over N lies in V. So V contains a transitive set model of ZFC as in 2.

**Corollary B.** If there exists an I2-embedding, then there exists a countable transitive model of ZFC with an exacting cardinal λ such that 2^λ = λ⁺ and λ⁺ is extendible in HOD_x for every x ⊆ λ.

LP Theorem 1.9 asserts the same with "transitive model of ZF" in place of "countable transitive model of ZFC" and without 2^λ = λ⁺. LP Question 9 reads:

> Is there a version of Theorem 1.9 where N is a model of ZFC?

Corollary B is such a version, so it answers Question 9 positively. The route is not the one suggested in LP §7 (replacing supercompact Prikry forcing by the poset of [Mer11] and showing that λ is exacting in M_ω[G], for which LP want j to restrict to an elementary embedding of M_ω[G] into itself, for instance via M_ω[G] = M_ω[j(G)]). We keep the model N of LP Theorem 6.6 and add over it a generic wellorder of P(λ)^N; exactness passes to N[H] by LP Proposition 2.18, and j is never applied to H. We make no claim about the poset of [Mer11], about M_ω[G], or about j mapping N[H] to itself.

## 3. Setup

Assume (H). The objects are those of the proof of LP Theorem 6.6, in LP's notation; items marked (+) are abbreviations added here.

- As in LP we may assume that j is given by a (κ, λ)-extender E, κ = crit(j). ⟨M_α, j_{α,β}⟩ is the iteration of V and E (LP §2.2) and ⟨κ_n : n < ω⟩ is the critical sequence; so λ = sup κ_n, crit(j_{n,ω}) = κ_n and j_{n,ω}(κ_n) = λ.
- μ is a cardinal with κ < μ < j(κ) that is extendible in V_λ; U is the normal fine <κ-complete ultrafilter on P_κ(μ) induced by j.
- x_n = j_{n,ω}[j_{0,n}(μ)] and x⃗ = ⟨x_n : n < ω⟩.
- (+) θ = j_{0,ω}(λ). M̄ = V_θ ∩ M_ω, the V_θ of M_ω; so M̄ = j_{0,ω}(V_λ). μ̄ = j_{0,ω}(μ), (+) Ū = j_{0,ω}(U).
- (+) ℙ = j_{0,ω}(P_U), the supercompact Prikry forcing of M̄ for Ū (LP §2.7): conditions are pairs (s, A), s a finite ≺-increasing sequence in P_λ(μ̄), A ∈ Ū, and s_{n−1} ≺ x for all x ∈ A, where y ≺ x iff y ⊆ x and otp(y) < otp(x ∩ λ); (s, A) ≤ (t, B) iff s end-extends t, A ⊆ B and the entries of s beyond t lie in B.
- ℛ is the set of M̄-regular cardinals in [λ, μ̄). For α ∈ ℛ: x⃗_α = ⟨x_n ∩ α : n < ω⟩; (+) Ū_α is the projection of Ū to P_λ(α), ℙ_α is the supercompact Prikry forcing for Ū_α, W_α = M̄[x⃗_α] and P_α = P(λ)^{W_α}. (+) Also x⃗_0 = ⟨∅ : n < ω⟩ and W_0 = M̄.
- (+) P = ⋃{P_α : α ∈ ℛ}. N = M̄(P) is the smallest transitive model of ZF of height θ that includes M̄ and has P as an element. (By Lemma 2(b) below, P = P(λ)^N, as in the statement of Theorem A.)

For a finite sequence s write s↾α = ⟨s_i ∩ α : i < |s|⟩, and u ⊑ v if u is an initial segment of v. Clearly W_β ⊆ W_α for β ≤ α.

**Facts used, with sources.**

(F1) x⃗ is ≺-increasing, and G(x⃗) = {(s, A) ∈ ℙ : s ⊑ x⃗ and x_n ∈ A for all n ≥ |s|} is ℙ-generic over M_ω, hence over M̄; M̄[x⃗] is a model of ZFC of height θ. For α ∈ ℛ, x⃗_α is ℙ_α-generic over M̄. (LP, proof of Theorem 6.6: first Claim and the Mathias criterion [Git10, §1].)

(F2) M̄ is a transitive model of ZFC + CCA in which μ̄ is extendible and λ is inaccessible, and V_λ ∈ M̄. (LP, ibid. LP record "ZFC + V = gHOD"; CCA holds in M̄ = j_{0,ω}(V_λ) by elementarity, since it holds in V_λ.) By LP Proposition 2.5(2), j fixes M̄, θ, μ̄, Ū and ℛ; and j(x_n) = x_{n+1} (LP, ibid.).

(F3) Forcing with ℙ or ℙ_α over M̄ adds no bounded subsets of λ (the Prikry property, LP Lemma 2.32(1), together with the <λ-closure of the direct extension order; [Git10, §1]; LP use this fact to prove item (4) of the second Claim in the proof of Theorem 6.6); so V_λ is also the V_λ of M̄[x⃗]. In M̄, |ℙ_α| < μ̄ and |ℙ| = 2^μ̄; so μ̄ is inaccessible in every W_α.

(F4) x_n = j_{n+1,ω}(j_{n,n+1}[j_{0,n}(μ)]) ∈ M̄ for all n, because j_{n,n+1}[j_{0,n}(μ)] ∈ V_λ ⊆ M_{n+1} has size less than κ_{n+1} = crit(j_{n+1,ω}); in particular x_0 = j_{0,ω}[μ] = j_{1,ω}(j[μ]) ∈ M̄. Further x_n ∩ λ = j_{n,ω}[κ_n] = κ_n. Every ordinal below μ̄ is j_{n,ω}(ξ) for some n and ξ < j_{0,n}(μ), so ⋃ x_n = μ̄, while sup x_n < μ̄ (x_n has size less than λ in M̄, where μ̄ is regular); hence cof(μ̄) = ω in V, and for α ∈ ℛ the set α = ⋃ (x_n ∩ α) has size λ in W_α.

(F5) Standard fact (by induction along the L(b)-hierarchy, as for L(ℝ)): for transitive b there is a surjection Φ_b : Ord × b^{<ω} → L(b), definable uniformly in b and absolute for transitive models of ZF containing b. For z ∈ M̄ put b_z = tc({z, P}) = tc({z}) ∪ {P} ∪ P ∪ λ. Then N = ⋃{L_θ(b_z) : z ∈ M̄}. Indeed, the right-hand side is included in every transitive ZF-model of height θ containing M̄ ∪ {P}, and it is a model of ZF: computing in (M̄[x⃗], ∈, M̄), which satisfies ZFC in the language with a predicate for M̄, it is a transitive class containing all ordinals, closed under Gödel operations (the union is directed) and almost universal (if S ⊆ N is a set of M̄[x⃗], replacement gives ξ < θ with S ⊆ L_θ(b_z) for z = V_ξ ∩ M̄, and then γ < θ with S ⊆ L_γ(b_z) ∈ N); apply Jech, Set Theory, Theorem 13.9. (That N is a model of ZF is also LP Theorem 6.6(1).) Consequently N is definable in (M̄[x⃗], ∈, M̄) from P, and every u ∈ N has the form Φ_{b_z}(η, c⃗) with z ∈ M̄, η < θ and c⃗ a finite sequence from tc({z}) ∪ {P} ∪ P ∪ λ.

(F6) j↾N is an elementary embedding of N into N, N ⊆ M, and λ is exacting in N in the sense of LP Definition 2.14. (LP Theorem 6.6(2) and its proof.) In detail: put y⃗ = j(x⃗) = ⟨x_{n+1} : n < ω⟩. By (F2), j(P) = ⋃{P(λ)^{M̄[y⃗_α]} : α ∈ ℛ} with y⃗_α = ⟨x_{n+1} ∩ α : n < ω⟩; this sequence and x⃗_α differ only by the entry x_0 ∩ α, which lies in M̄ by (F4), so M̄[y⃗_α] = W_α and j(P) = P (see Remark 5.1). By the description of N in (F5), which is absolute between M and V, j(N) = N. So N ∈ M and N ⊆ M (this needs saying, as M is not closed under ω-sequences; alternatively, x⃗ = ⟨x_0⟩⌢y⃗ ∈ M). V_λ ∈ M̄ ⊆ N is wellordered in M̄, and cof(λ) = ω in N by Lemma 2(b). Now LP Corollary 2.20 applies.

**Convention.** Generic filters over the set models M̄ and N may be taken in a generic extension of V in which these models are countable; what is proved about them are statements about the forcing relations of M̄ and N.

## 4. Proof

### 4(a) Q adds no λ-sequences over N

**The homogeneity lemma.** Work in M̄. Let B be the Boolean completion of ℙ and ⟦·⟧ Boolean value in B, for the forcing language with a predicate for M̄. Let ẋ⃗ be the canonical name of the generic sequence and ẋ⃗_α the name of its projection ⟨ẋ_n ∩ α : n < ω⟩. For α ∈ ℛ ∪ {0} let B_α be the complete subalgebra of B generated by the elements ⟦ǔ ⊑ ẋ⃗_α⟧, u a finite sequence (so B_0 = {0, 1}), and for b ∈ B let pr(b) be the least c ∈ B_α with c ≥ b. We use three routine facts.

(B1) If G is ℙ-generic over M̄ with generic sequence y⃗, then G ∩ B_α is determined by y⃗_α (it is an M̄-generic filter on B_α, hence determined by its trace on the generators, and ⟦ǔ ⊑ ẋ⃗_α⟧ ∈ G iff u ⊑ y⃗_α), and M̄[G ∩ B_α] = M̄[y⃗_α]. In particular W_α = M̄[G(x⃗) ∩ B_α], and every element of W_α is the value of a B_α-name.

(B2) pr(b ∧ c) = pr(b) ∧ c for c ∈ B_α. Hence, if c ∈ B_α and 0 ≠ c ≤ pr(b), then b ∧ c ≠ 0.

(B3) If (t, D) ≤ pr((s, A)) and |t| ≥ |s|, then s↾α ⊑ t↾α. (The condition (s, A) lies below ⟦(s↾α)ˇ ⊑ ẋ⃗_α⟧ ∈ B_α, so pr((s, A)) and (t, D) do too; and (t, D) forces t↾α ⊑ ẋ⃗_α.)

For an ω-sequence y⃗ of elements of P_λ(μ̄) ∩ M̄ let e(y⃗) be the set of all such sequences that differ from y⃗ in only finitely many entries. Put e = e(x⃗) ∈ M̄[x⃗], with canonical name ė. For every y⃗ ∈ e and α ∈ ℛ we have M̄[y⃗_α] = W_α, because y⃗_α and x⃗_α differ in finitely many entries, all in M̄. So the relation "w ∈ W_α", the sets P_α, P and Q, and (by (F5)) the class N are definable in (M̄[x⃗], ∈, M̄) from e and parameters in M̄.

**Lemma 1.** Let α ∈ ℛ ∪ {0}, let φ be a formula of the language with ∈ and a predicate for M̄, and let τ⃗ be B_α-names in M̄. Then ⟦φ(τ⃗, ė)⟧ ∈ B_α.

Proof. Let b = ⟦φ(τ⃗, ė)⟧. It suffices to show c = pr(b) ∧ pr(¬b) = 0, since then b ≤ pr(b) ≤ ¬pr(¬b) ≤ b. Suppose c ≠ 0 and put d_1 = b ∧ c, d_2 = ¬b ∧ c. By (B2), pr(d_1) = c = pr(d_2), and both are non-zero. Using (B2) twice more, choose conditions of ℙ as follows:

- q⁰ = (t⁰, D⁰) ≤ d_2;
- p = (s, A) ≤ pr(q⁰) ∧ d_1 with k = |s| ≥ max(|t⁰|, 1) (possible, as 0 ≠ pr(q⁰) ≤ c = pr(d_1));
- q¹ = (t¹, D¹) ≤ pr(p) ∧ q⁰ with |t¹| ≥ k (possible, as 0 ≠ pr(p) ≤ pr(q⁰)).

Let t consist of the first k entries of t¹. By (B3) applied to q¹ ≤ pr(p), s↾α ⊑ t¹↾α, so t↾α = s↾α. Since q¹ ≤ q⁰ and k ≥ |t⁰|, t end-extends t⁰ and its entries beyond t⁰ lie in D⁰ (the inequality q¹ ≤ q⁰ holds in B; it says that q¹ forces q⁰ into the generic filter, hence forces t⁰ ⊑ ẋ⃗ and all later entries of ẋ⃗ to lie in D⁰, while q¹ also forces t¹ ⊑ ẋ⃗); so q = (t, {x ∈ D⁰ : t_{k−1} ≺ x}) is a condition below q⁰ (the second coordinate is in Ū by fineness and normality). Thus p ⊩ φ(τ⃗, ė), q ⊩ ¬φ(τ⃗, ė), and the stems s, t have the same length and the same projection to α.

Let C = {x ∈ A ∩ D⁰ : s_{k−1} ≺ x and t_{k−1} ≺ x} ∈ Ū. Then (s, C) ≤ p and (t, C) ≤ q, and (s⌢u, C′) ↦ (t⌢u, C′) is an isomorphism of the cone of ℙ below (s, C) onto the cone below (t, C): the conditions below (s, C) are the (s⌢u, C′) with u a finite ≺-increasing sequence from C, C′ ⊆ C in Ū and all of C′ above the last entry; this description and the ordering do not depend on whether the stem starts with s or with t. If G is generic with (s, C) ∈ G and G′ is the filter generated by the image of the part of G below (s, C), then G′ is generic with (t, C) ∈ G′, M̄[G] = M̄[G′], and the two generic sequences are s⌢u⃗ and t⌢u⃗ for the same u⃗. They agree from k on, so ė has the same value for both; they have the same projection to α, so G ∩ B_α = G′ ∩ B_α by (B1) and every τ_i has the same value for both. Every generic containing (t, C) arises as such a G′. Hence (s, C) ⊩ φ(τ⃗, ė) iff (t, C) ⊩ φ(τ⃗, ė), contradicting (s, C) ≤ p and (t, C) ≤ q. ∎

**Corollary 1′.** Let α ∈ ℛ ∪ {0}, Y ∈ W_α, and let S ⊆ Y be definable in (M̄[x⃗], ∈, M̄) from e and parameters in W_α. Then S ∈ W_α.

Proof. Let S = {a ∈ Y : φ(a, c⃗, e)}. Choose B_α-names τ⃗ for c⃗ and a set T ∈ M̄ of B_α-names whose values include all elements of Y. The map f(σ) = ⟦φ(σ, τ⃗, ė)⟧ on T belongs to M̄ and, by Lemma 1, takes values in B_α. With G_α = G(x⃗) ∩ B_α, S is the set of values σ^{G_α} ∈ Y with σ ∈ T and f(σ) ∈ G_α; so S ∈ M̄[G_α] = W_α. ∎

**Lemma 2.**

- (a) Every set of ordinals of N belongs to W_α for some α ∈ ℛ, and W_α ⊆ N for all α ∈ ℛ.
- (b) P(λ)^N = P; V_λ is the V_λ of N; cof(λ) = ω in N; μ̄ = (λ⁺)^N and μ̄ is regular in N.
- (c) If α ∈ ℛ ∪ {0}, x ∈ W_α, and A is a set of ordinals that is ordinal definable from x in N, then A ∈ W_α.
- (d) For every α ∈ ℛ, P_α is wellorderable of size at most λ in N, and there is a set Z ∈ N, Z ⊆ P ∖ W_α, that N wellorders in order type λ.

The first clause of (a), and the clauses of (b) on cof(λ) and on μ̄ = (λ⁺)^N, are items (2) and (3) of the second Claim in LP's proof of Theorem 6.6, there quoted from [Kaf94, Corollaries 2.1.12 and 2.1.13].

Proof. (a) Let A ∈ N be a set of ordinals. By (F5), A is definable in M̄[x⃗] from P, elements of M̄ and finitely many elements of P, which all lie in P_α for some α ∈ ℛ; and P is definable from e. So A ∈ W_α by Corollary 1′. Conversely, by (F4) W_α contains a wellorder of λ of type α; it and x⃗_α are coded by elements of P_α ⊆ N, so x⃗_α ∈ N, and W_α = M̄[x⃗_α] ⊆ N.

(b) P(λ)^N = P by (a). The statement on V_λ follows from (F3), as M̄ ⊆ N ⊆ M̄[x⃗]. By (F4), ⟨κ_n : n < ω⟩ = ⟨x_n ∩ λ : n < ω⟩ ∈ W_λ ⊆ N. Every α ∈ ℛ has size λ in W_α ⊆ N, and ℛ is cofinal in μ̄. A function from λ into μ̄ in N is coded by a set of ordinals, so it lies in some W_α, where μ̄ is inaccessible; so it is bounded. Hence μ̄ is regular in N and equals (λ⁺)^N.

(c) A is definable in (M̄[x⃗], ∈, M̄) from e, x and ordinals, because N is. Apply Corollary 1′.

(d) P_α has, in W_α ⊆ N, a wellorder of length less than μ̄, so N wellorders it in type at most λ by (b). If P ⊆ W_α, then P(λ)^N = P_α would have size at most λ in N, against Cantor's theorem. Take y ∈ P ∖ W_α and Z = {y ⊕ i : i < λ}, where y ⊕ i = {⟨0, ξ⟩ : ξ ∈ y} ∪ {⟨1, i⟩} via the Gödel pairing on λ. ∎

Write Q_α = Q ∩ W_α for α ∈ ℛ. This is the set of injections, in W_α, from ordinals below μ̄ into P_α (such injections are in N by Lemma 2(a)); so Q_α ∈ W_α has size less than μ̄ in W_α. By Lemma 2(a), Q = ⋃ Q_α.

**Lemma 3 (distributivity).** If ⟨D_i : i < λ⟩ ∈ N is a sequence of dense open subsets of Q, then ⋂ D_i is dense in Q. Consequently, if H is Q-generic over N, every function from λ into N in N[H] belongs to N.

Proof. No choice in N is used: all choices are made in models W_α of ZFC, into which the relevant data are pulled by Corollary 1′. Fix q ∈ Q. By (F5) and Lemma 2(a) there is α_0 ∈ ℛ such that q ∈ W_{α_0} and D⃗ = ⟨D_i : i < λ⟩ is definable in (M̄[x⃗], ∈, M̄) from e and parameters in W_{α_0}.

Step 1. For α ∈ ℛ, α ≥ α_0, let F(α) be the least β ∈ ℛ, β ≥ α, such that every q′ ∈ Q_α has, for every i < λ, an extension in D_i ∩ W_β. It exists: the function g_α on Q_α × λ sending (q′, i) to the least β ∈ ℛ such that D_i ∩ W_β contains an extension of q′ is total (D_i is dense and Q = ⋃ Q_β), it is definable from e and parameters in W_α, and it is a subset of a set in W_α; so g_α ∈ W_α by Corollary 1′, and its range is bounded in μ̄ because |Q_α × λ| < μ̄ and μ̄ is regular in W_α. In the same way F, a subset of μ̄ × μ̄ definable from e and parameters in W_{α_0}, belongs to W_{α_0}.

Step 2. In W_{α_0} define β_0 = α_0, β_{i+1} = F(β_i), and for limit δ ≤ λ let β_δ be the least element of ℛ above all β_i, i < δ. As μ̄ is regular in W_{α_0}, this defines ⟨β_i : i ≤ λ⟩ ∈ W_{α_0}, a non-decreasing sequence in ℛ.

Step 3. Fix in M̄ a wellorder of V_μ̄ ∩ M̄. For β ∈ ℛ let w_β be the wellorder of Q_β that compares the least ℙ_β-names in V_μ̄ ∩ M̄ whose value under the generic filter given by x⃗_β is the element in question (such names exist, as |ℙ_β| < μ̄). The definition is uniform: if ⟨γ_i : i < δ⟩ ∈ W_β is a sequence in ℛ ∩ (β + 1), then ⟨w_{γ_i} : i < δ⟩ ∈ W_β, since x⃗_{γ_i} is computed from x⃗_β.

Step 4. Define q_0 = q; q_{i+1} = the least element, in the wellorder w_{β_{i+1}}, of D_i ∩ Q_{β_{i+1}} extending q_i; q_δ = ⋃{q_i : i < δ} for limit δ. We show by induction on i ≤ λ that q_i is defined and q_i ∈ Q_{β_i}. The successor step is the choice of F: q_i ∈ Q_{β_i} has an extension in D_i ∩ W_{β_{i+1}}. Let δ ≤ λ be a limit and assume the claim below δ. The sequence ⟨q_i : i < δ⟩ is obtained by a recursion whose only inputs are q, ⟨β_i : i < δ⟩, ⟨w_{β_{i+1}} : i < δ⟩ and the set S = {(i, q′) : i < δ, q′ ∈ D_i ∩ Q_{β_{i+1}}}. All of these lie in W_{β_δ}: the first two because they are in W_{α_0}, the third by Step 3, and S by Corollary 1′, being a subset of δ × Q_{β_δ} definable from e and parameters in W_{β_δ}. So the recursion can be run inside W_{β_δ}, and ⟨q_i : i < δ⟩ ∈ W_{β_δ}. Therefore q_δ ∈ W_{β_δ}; it is an injection into P_{β_δ} whose domain is an ordinal below μ̄ (μ̄ is regular in W_{β_δ}). So q_δ ∈ Q_{β_δ}.

Finally q_λ ≤ q, and q_λ ≤ q_{i+1} ∈ D_i for every i < λ; as the D_i are open, q_λ ∈ ⋂ D_i.

For the last sentence, let f = τ^H map λ into N; its range is included in some Y ∈ N. Let q_0 ∈ H force that τ is a function from λ into Y, and let D_i be the set of q ∈ Q that are incompatible with q_0 or extend q_0 and decide τ(i). The sequence ⟨D_i : i < λ⟩ is in N and consists of dense open sets, so H contains some q ≤ q_0 in ⋂ D_i, and f is defined in N from q and τ. ∎

Alternative argument for Lemma 3 (not used). N satisfies DC_{<λ} (LP Theorem 6.6(1), from [Kaf94, Corollary 4.1.13]); λ is singular in N, so N satisfies DC_λ by Lévy's theorem that DC_κ for all κ < λ implies DC_λ when λ is singular (Jech, The Axiom of Choice, Theorem 8.1; quoted from memory). Since μ̄ is regular in N, Q is closed under unions of descending sequences of length at most λ, and DC_λ applied to the tree of descending sequences ⟨q_i : i < γ⟩, γ < λ, with q_{i+1} ∈ D_i and unions at limits, gives Lemma 3. We do not claim that the proof above yields DC_λ in N.

### 4(b) Q is ordinal definable and weakly homogeneous in N

By Lemma 2(b), Q is, in N, the set of injections from ordinals below λ⁺ into P(λ); so it is definable in N from λ.

Let q_1 : ξ_1 → P and q_2 : ξ_2 → P be in Q and ξ = min(ξ_1, ξ_2). We find a permutation g ∈ N of P with g ∘ (q_1↾ξ) = q_2↾ξ. Then σ(q) = g ∘ q defines an automorphism σ ∈ N of Q, and σ(q_1) is comparable with q_2. Let R_i be the range of q_i↾ξ, take α ∈ ℛ with q_1, q_2 ∈ W_α (Lemma 2(a)) and Z as in Lemma 2(d); so Z is disjoint from R_1 ∪ R_2. In N the set R = R_1 ∪ R_2 ∪ Z is wellorderable of size λ, and R ∖ R_1 and R ∖ R_2 both include Z, so both have size λ; let h ∈ N be a bijection between them. Then g = (q_2↾ξ) ∘ (q_1↾ξ)⁻¹ ∪ h ∪ id↾(P ∖ R) is as required.

Weak homogeneity implies cone homogeneity, and, in ZF, that for every formula ψ and all a⃗ ∈ N the trivial condition 1_Q decides ψ(ǎ⃗) over N (automorphisms in N fix check names). This gives Theorem A.1.

### 4(c) N[H] is a model of ZFC + 2^λ = λ⁺

Let H be Q-generic over N. Then N[H] is a transitive model of ZF of height θ. By Lemma 3 it has the same functions from λ into N as N. Hence P(λ) = P in N[H]; since V_λ is wellordered in M̄ in type λ, N[H] and N have the same V_{λ+1}; and μ̄ remains λ⁺.

h = ⋃H is an injection from an ordinal into P, and by density it is a bijection from μ̄ onto P. For ξ < μ̄ the set of q with domain at least ξ is dense: given q : ξ_0 → P with ξ_0 < ξ, take α with q ∈ W_α and Z as in Lemma 2(d); N has an injection of ξ ∖ ξ_0 into Z, and its union with q is in Q. For a ∈ P the set of q with a in the range is dense. So 2^λ = λ⁺ in N[H].

N[H] satisfies AC. Every element of N[H] is a surjective image of a subset of some τ ∈ N, so it suffices to wellorder each u ∈ N in N[H]. By (F5), u ⊆ L_γ(b_z) for some z ∈ M̄ and γ < θ, and L_γ(b_z) is in N a surjective image of a subset of γ′ × b_z^{<ω} for some γ′ < θ. Finally b_z = tc({z}) ∪ {P} ∪ P ∪ λ is wellorderable in N[H]: tc({z}) is wellordered in M̄, and P by h.

### 4(d) λ is exacting in N[H]

By (F6), λ is exacting in N in the sense of LP Definition 2.14. By 4(b), Lemma 3 and the first paragraph of 4(c), Q is in N an ordinal definable, weakly homogeneous poset that adds no subsets of V_λ. LP Proposition 2.18(1), a ZF result applied in N, gives that λ satisfies Definition 2.14 in N[H]: for every non-empty A ⊆ V_{λ+1} that is ordinal definable in N[H] there are x, y ∈ A and a non-trivial elementary embedding of ⟨V_λ, ∈, x⟩ into ⟨V_λ, ∈, y⟩ with critical point below λ. (As in LP's proof: A = {x : 1_Q ⊩ φ(x̌, …)} is in N and ordinal definable there, and the embedding found in N still works, as V_{λ+1} is unchanged.)

Since N[H] satisfies ZFC, λ is exacting in N[H] in the usual sense by LP Theorem 2.9, which is ABGL Theorem 3.4 (proved there in ZF + DC_λ). The form of the criterion used is that of LP Definition 2.14 = ABGL Definition 3.5: A non-empty, embedding non-trivial with critical point below λ. (ABGL Theorem 3.4 as printed does not mention non-triviality, and LP Theorem 2.9 as printed does not mention non-emptiness; the two definitions show that both are intended.) Only the direction from the criterion to exactness is used; ABGL prove it for the least ζ ∈ C^(2) above λ, which suffices, since exactness asks for one such ζ (LP Lemma 2.7).

### 4(e) HOD of N[H]

Let H be Q-generic over N and x ∈ P(λ)^{N[H]} = P; fix α ∈ ℛ with x ∈ P_α. We show M̄ ⊆ HOD_x^{N[H]} ⊆ W_α, as in the last Claim of LP's proof of Theorem 6.6.

Upper bound (uses genericity over N only). Let A be a set of ordinals that is ordinal definable from x in N[H], say A = {ξ : N[H] ⊨ ψ(ξ, x, η⃗)}. By 4(b), A = {ξ : N ⊨ "1_Q ⊩ ψ(ξ̌, x̌, η̌⃗)"}; so A ∈ N, and A is ordinal definable from x in N because Q is. By Lemma 2(c), A ∈ W_α. As HOD_x^{N[H]} is a model of ZFC, each of its elements is coded by a set of ordinals in it; so HOD_x^{N[H]} ⊆ W_α. For x = ∅ the same argument with α = 0 gives HOD^{N[H]} ⊆ M̄.

Lower bound, first for H generic over M̄[x⃗]. In M̄[x⃗] the set Q has size λ, being the union of the sets Q_β, β ∈ ℛ, each of size less than μ̄, and |μ̄| = λ there. Let ν = (2^μ̄)^{M̄} = |ℙ|^{M̄}. Then M̄[x⃗][H] is obtained from M̄ by a forcing of size ν followed by a forcing of size λ ≤ ν. So M̄ and M̄[x⃗][H] have the same cardinals above ν, and (counting nice names) the same value of 2^δ for every cardinal δ > ν. Since M̄ ⊆ N[H] ⊆ M̄[x⃗][H] are models of ZFC with the same ordinals, the same holds for M̄ and N[H]: a cardinal of N[H] above ν is a cardinal of M̄, a cardinal δ > ν of M̄ is one of N[H], and (2^δ)^{M̄} ≤ (2^δ)^{N[H]} ≤ (2^δ)^{M̄[x⃗][H]} = (2^δ)^{M̄}. Let γ_0 and γ_1 be the indices of (ν⁺)^{M̄} in the ℵ-enumerations of M̄ and of N[H]. Then γ_1 ≤ γ_0, and the ℵ of index γ_0 + ζ in M̄ is the ℵ of index γ_1 + ζ in N[H], for all ζ. Put ρ = γ_0·ω. For η ≥ ρ we have γ_0 + η = η = γ_1 + η; so M̄ and N[H] have the same ℵ_η for all η ≥ ρ, these cardinals exceed ν, and the two models agree on 2^(ℵ_η) for η ≥ ρ.

Now let a ⊆ α′ be a set of ordinals in M̄. Apply CCA in M̄ to the padded set {ρ + β : β ∈ a} ⊆ ρ + α′: there is ϑ such that, for β < α′, β ∈ a iff M̄ ⊨ 2^(ℵ_{ϑ+ρ+β+1}) = ℵ_{ϑ+ρ+β+2}. All indices involved are at least ρ, so the same equivalence holds with N[H] in place of M̄. Hence a is ordinal definable in N[H]. As M̄ is a transitive model of ZFC, every element of M̄ is coded by such an a, and M̄ ⊆ HOD^{N[H]} ⊆ HOD_x^{N[H]}.

Lower bound for H generic over N: see 4(f).

Extendibility. M̄ ⊆ HOD_x^{N[H]} ⊆ W_α are transitive models of ZFC of height θ, and W_α is a generic extension of M̄ by ℙ_α, which has size less than μ̄ in M̄ (F1, F3). By the intermediate model theorem (Jech, Set Theory, Lemma 15.43; used at the same point by LP), HOD_x^{N[H]} is a generic extension of M̄ by a complete subalgebra of the completion of ℙ_α, a forcing of size less than μ̄ in M̄. Forcing of size less than μ̄ preserves the extendibility of μ̄ (the Lévy–Solovay lifting argument; this is the final step of LP's proof of Theorem 6.6). So μ̄ = (λ⁺)^{N[H]} is extendible in HOD_x^{N[H]}. Together with the two bounds for x = ∅, HOD^{N[H]} = M̄.

### 4(f) Where genericity is used; a generic filter in V

Genericity of H over N is all that 4(a)–4(d), the upper bound and (once the lower bound M̄ ⊆ HOD_x^{N[H]} is available) the extendibility step of 4(e) use. Genericity over the larger model M̄[x⃗] was used once, in the lower bound of 4(e), to place N[H] inside a generic extension of M̄ by a small forcing. It can be removed. Let H be Q-generic over N and z ∈ M̄. Take, in a generic extension of V, a filter H′ that is Q-generic over M̄[x⃗] (hence over N). By 4(e), N[H′] ⊨ "z ∈ HOD". By 4(b), 1_Q decides this statement over N; so N ⊨ "1_Q ⊩ ž ∈ HOD", and N[H] ⊨ "z ∈ HOD". Thus M̄ ⊆ HOD^{N[H]} for every H that is Q-generic over N. With 4(c)–4(e) this proves Theorem A.2.

**Proof of Theorem A.3.** Work in V. We write N as a countable union of sets E_r ∈ N, each a surjective image of λ in N.

Let Y_r = ⋃{j_{m,ω}[V_{κ_n}] : m, n ≤ r}. For k ≥ max(m, n), the set j_{m,k+1}[V_{κ_n}] belongs to V_λ ⊆ M_{k+1} and has size κ_n < κ_{k+1} = crit(j_{k+1,ω}); so j_{m,ω}[V_{κ_n}] = j_{k+1,ω}(j_{m,k+1}[V_{κ_n}]) is an element of j_{k+1,ω}(V_λ) = M̄ of M̄-size κ_n. Hence Y_r ∈ M̄ has size less than λ in M̄. Every element of M_ω is j_{m,ω}(y) for some m and y ∈ M_m, and it lies in M̄ = j_{m,ω}(V_λ) iff y ∈ V_λ; so M̄ = ⋃ Y_r. By (F4) fix α_0 < α_1 < … in ℛ cofinal in μ̄; then P = ⋃ P_{α_r}. Let E_r be the set of all Φ_{b_z}(η, c⃗) with z ∈ Y_r, η ∈ Y_r an ordinal, and c⃗ a finite sequence from (tc({z}) ∩ Y_r) ∪ {P} ∪ P_{α_r} ∪ λ. Then E_r ∈ N, being defined in N from Y_r, P and P_{α_r}; N has a surjection from λ onto E_r, since Y_r is wellordered in M̄ and P_{α_r} is wellorderable of size at most λ in N (Lemma 2(d)); and N = ⋃ E_r by (F5), since each element of N involves only finitely many elements of M̄ and of P, and the sets Y_r and P_{α_r} increase with r.

For each r choose a surjection f_r ∈ N from λ onto E_r, and let D^r_i be f_r(i) if this is a dense open subset of Q, and Q otherwise. The sequence ⟨D^r_i : i < λ⟩ is in N, so D^r = ⋂{D^r_i : i < λ} is dense by Lemma 3. Choose q_0 ≥ q_1 ≥ … in Q with q_{r+1} ∈ D^r, and let H be the set of q ∈ Q with q_r ≤ q for some r. Then H is a filter, and it meets every dense open subset D ∈ N of Q: D ∈ E_r for some r, so D^r ⊆ D and q_{r+1} ∈ D. Hence H ∈ V is Q-generic over N. ∎

### 4(g) Proof of Corollary B

This is LP's derivation of Theorem 1.9 from Theorem 6.6 (first paragraph of LP §6.2), with Theorem A in place of Theorem 6.6. Given an I2-embedding, [Fri06, Theorem 2] yields a class forcing extension satisfying ZFC + GCH with an I2-embedding, which may be taken to be given by an extender (LP §2.2), and LP Lemma 2.6 yields a further generic extension V′ in which (H) holds. In V′, Theorem A gives a transitive set model of ZFC in which some λ is exacting, 2^λ = λ⁺, and λ⁺ is extendible in HOD_x for all x ⊆ λ; the transitive collapse of a countable elementary submodel is a countable transitive model of the same theory. The existence of a countable transitive model of a given recursive theory is a Σ¹₂ statement, so by Shoenfield absoluteness such a model exists in V (as in the proof of LP Corollary 4.2). Corollary B is therefore exactly as secure as LP Theorem 1.9 as far as [Fri06] and LP Lemma 2.6 are concerned; these were not re-verified. ∎

## 5. Remarks

**5.1 A small slip in LP footnote 12.** In the proof that j(N) = N, footnote 12 of LP justifies the equality of M̄[x⃗_α] and M̄[⟨x_{n+1} ∩ α : n < ω⟩] by "x_0 = x_1 ∩ sup(x_0)". As written this does not hold: κ = j_{1,ω}(κ) ∈ x_1 and κ < λ < sup(x_0), but κ ∉ x_0 = j_{0,ω}[μ], since κ = crit(j_{0,ω}). The conclusion is unaffected, because x_0 ∈ M̄ (F4): the two sequences differ by one entry that lies in M̄. So the slip does not affect LP Theorem 6.6; (F6) uses its proof with this reading.

**5.2 Credit.** The device is LP's own: add a wellorder by an ordinal definable, weakly homogeneous forcing that adds no subsets of V_λ, and transfer (ultra)exactness by Proposition 2.18. LP use it in the proof of Theorem 4.4 (the collapse Col(<δ, V_δ) over the model L(V[G]_δ), where V[G] is a generic extension of a model of ZF), and the same kind of forcing appears in Proposition 6.8 (Add(λ⁺, 1) over L(V_{λ+1}), where LP quote the transfer of ultraexactness from [ABL24, Corollary 3.31] instead of Proposition 2.18); the note applies it to the model N of Theorem 6.6. The one ingredient not in LP is that Q adds no λ-sequences over N, and this also follows from DC_{<λ} in N, which LP quote from [Kaf94], together with Lévy's theorem (the alternative argument in 4(a)). Lemma 1 is the standard homogeneity argument for supercompact Prikry forcing relative to a sub-extension; Lemma 2(a),(b) are due to Kafkoulis [Kaf94] as quoted by LP; compare also Gitik–Merimovich, Some applications of supercompact extender based forcings to HOD (arXiv:1608.00356), Claims 2.4 and 3.1 and Corollary 3.7. We claim no new technique.

**5.3 Novelty.** We found the result neither in LP (where it is Question 9), nor in ABGL, nor by a brief search, but the search was shallow and [Kaf94] was not available. Given how close the argument is to LP §4 and §6, the authors may well already know it.
