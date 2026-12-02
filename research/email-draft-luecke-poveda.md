Sent on 29 November 2026. This is the text as sent; only the sender's name is omitted here.

To: philipp.luecke@uni-hamburg.de, alejandro.poveda@cunef.edu

Subject: A possible ZFC answer to Questions 3 and 5 of "The effects of forcing on exacting and ultraexacting cardinals"

Dear Professor Lücke and Professor Poveda,

I am writing about your paper "The effects of forcing on exacting and ultraexacting cardinals" (arXiv:2609.32338).

I should say up front how this came about. I am not a set theorist. I have been running an experiment in which AI models attack open questions from recent papers on exacting cardinals, with separate AI referees checking every claimed proof. The short argument below came out of that experiment. Two independent AI referee passes, each told to look for an error and to test the argument against known models (including Laver's Col(ω, ω₁) example), found none and suggested only the expository additions included below. No human expert has checked it yet, so I would be very grateful to know whether it holds up, or whether you already know it.

The observation is that small forcing cannot make a cardinal of uncountable cofinality exacting, in ZFC.

Theorem. Let P ∈ H(λ) and let G be P-generic over V. If λ is exacting in V[G], then cf^V(λ) = ω.

Together with your results, this gives the following.

1. For every cardinal λ and every P ∈ H(λ), λ is exacting (resp. ultraexacting) in V^P if and only if it is exacting (resp. ultraexacting) in V. Non-destruction is your Lemma 2.11. For non-creation, take a condition p ∈ G forcing that λ is (ultra)exacting. The theorem gives cf^V(λ) = ω, using that ultraexacting cardinals are exacting. Your Theorem 1.6 (1)(a), resp. (2)(a), applied to P below p, then shows that λ is (ultra)exacting in V.

2. Question 3 therefore has a negative answer for exacting and ultraexacting cardinals. For Question 5, ZFC refutes the configuration asked about, so no consistency proof of that kind can exist.

3. Theorem 1.7 holds in ZFC as stated, without the Weak HOD Conjecture, and the hypotheses of Theorem 1.6 (1)(b) and (2)(b) can never be satisfied. Nothing here bears on Theorem 1.4 or on Questions 1 and 2.

The proof uses a lemma. It is a variant of the proof of Aguilera–Bagaria–Lücke, Theorem 2.10, with club agreement in place of a canonical choice of cofinal function.

Lemma (one instance for each formula ψ). Let λ be exacting, let p ∈ V_λ, and let W = {x : ψ(x, p)} be an inner model of ZF. Then cf^W(λ) is either ω or λ.

Proof. Suppose ρ = cf^W(λ) satisfies ω < ρ < λ, where "ω < ρ" is computed in W; ρ may be countable in V. Note that ρ is regular in W.

1. By reflection, choose ζ > λ such that V_ζ defines W ∩ V_ζ by ψ from p and computes correctly that ρ = cf^W(λ) and that W contains a normal cofinal map from ρ to λ.

2. By Lemma 2.3(iii) of Aguilera–Bagaria–Lücke, take an exacting pair (X, j) for (λ, ζ) with p ∈ X, j(p) = p and crit(j) > max(rank(p), ρ). Then j maps X ∩ W into W and fixes every ξ ≤ ρ.

3. Let κ_0 = crit(j) and κ_{n+1} = j(κ_n). Then λ = sup κ_n, and j has no fixed point in [κ_0, λ): if κ_n ≤ α < κ_{n+1}, then j(α) ≥ κ_{n+1} > α.

4. By elementarity, pick c ∈ X ∩ W such that, in W, c is a normal cofinal map from ρ to λ. Then d = j(c) ∈ W is also normal and cofinal, and d(ξ) = j(c(ξ)) ≥ c(ξ) for every ξ < ρ.

5. Club agreement, computed in W. Choose ξ_0 < ρ with c(ξ_0) ≥ κ_0, and let ξ_{n+1} be the least ξ > ξ_n with c(ξ) > d(ξ_n). This sequence lies in W, so ξ_ω = sup ξ_n < ρ, because ρ is regular and uncountable in W. By continuity, c(ξ_ω) = sup c(ξ_n) ≥ sup d(ξ_n) = d(ξ_ω) ≥ c(ξ_ω). So c(ξ_ω) = d(ξ_ω) = j(c(ξ_ω)).

6. This is a fixed point of j in [κ_0, λ), contradicting step 3.

Proof of the theorem.

1. In V[G], λ is exacting, so cf^{V[G]}(λ) = ω.

2. If cf^V(λ) > |P|, it would remain regular in V[G], a contradiction. So cf^V(λ) ≤ |P| < λ. The substantive case is when P collapses cf^V(λ) to ω, as Col(ω, ω₁) does when cf^V(λ) = ω₁.

3. By ground-model definability (Laver 2007, using Hamkins's argument, and independently Woodin; see Fuchs–Hamkins–Reitz, "Set-theoretic geology", Theorems 5 and 6), a fixed formula defines V in V[G] from the parameter P(δ)^V, where δ = |P|⁺. This parameter lies in V[G]_λ. You use the same fact in the proof of Theorem 1.6.

4. Applying the lemma in V[G] with W = V gives cf^V(λ) ∈ {ω, λ}. Since cf^V(λ) < λ, we get cf^V(λ) = ω.

Laver's example. Col(ω, ω₁) can create an I3 embedding at a λ with cf^V(λ) = ω₁, and this does not contradict the theorem. For an I3 embedding, the image of a ground-model club need not lie in V. For an exacting pair, j(c) ∈ V by elementarity, because V is defined over V[G]_ζ from a parameter that j fixes. The club agreement in step 5 then takes place inside V, where ω₁^V is still regular. In particular, λ is not exacting in Laver's model.

You already had every ingredient: ground-model definability from a small parameter in the proof of Theorem 1.6, and the template of Theorem 2.10 of Aguilera–Bagaria–Lücke. So I would not be surprised if you have already noticed this, or if I have missed something.

The same experiment also produced a sketch of a positive answer to Question 9. The idea is to force a wellorder of P(λ) over your symmetric model by an ordinal-definable, weakly homogeneous poset, so that exactness passes up by homogeneity. That sketch is longer and has not been independently checked, and I can send it if it would be of interest.

The full write-up, including all the AI attempts and referee reports, is at https://github.com/kingkeanu-shirani/exacting-cardinals-ai-research/tree/main/research.

Thank you very much for your time, and for the paper.

Best regards,
[sender's name omitted]
