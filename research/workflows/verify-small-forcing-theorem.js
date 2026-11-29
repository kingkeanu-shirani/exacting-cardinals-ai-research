export const meta = {
  name: 'verify-small-forcing-theorem',
  description: 'Two independent hostile referees check the claimed ZFC proof that small forcing cannot create exacting cardinals, before it is emailed to the authors',
  phases: [
    { title: 'Referee', detail: 'proof check with counter-model tests, and literature/statement check against the primary source' },
  ],
}

const CLAIM = `CLAIM TO CHECK (produced by an AI research agent; checked once informally; it is about to be emailed to the authors of the paper whose open questions it claims to answer).

Background definitions. λ is exacting iff for every ordinal ζ > λ there are X ≺ V_ζ with V_λ ∪ {λ} ⊆ X and an elementary j: X → V_ζ with j(λ) = λ and j↾λ ≠ id; (X, j) is an exacting pair for (λ, ζ). Known facts used: (F1) if (X, j) is an exacting pair and κ_0 = crit(j), κ_{n+1} = j(κ_n), then sup κ_n = λ, cf(λ) = ω, λ is a strong limit, and j has no fixed point in [κ_0, λ) (Aguilera–Bagaria–Lücke, arXiv:2411.11568). (F2) For every ζ > λ and α < λ there is an exacting pair for (λ, ζ) with crit(j) > α (ABL Lemma 2.3). (F3) Ground-model definability (Laver 2007; Woodin; also used by Lücke–Poveda): if P is a poset of size < δ, δ regular, and G is P-generic over V, then V is definable in V[G] from the parameter P(δ)^V (uniformly, by a first-order formula).

LEMMA C (ZFC). Let λ be exacting and let W be an inner model of ZF definable from a parameter p ∈ V_λ. Then cf^W(λ) is ω or λ.
Proof. Suppose ρ = cf^W(λ) is uncountable and below λ. Choose ζ > λ with V_ζ sufficiently elementary in V that W ∩ V_ζ is defined in V_ζ from p by the same formula. By F2 pick an exacting pair (X, j) for (λ, ζ) with crit(j) > rank(p); then p ∈ X and j(p) = p, so j maps X ∩ W into W. ρ is definable in V_ζ from λ and p, so ρ ∈ X and j(ρ) = ρ; by F1, ρ < κ_0. By elementarity pick c ∈ X ∩ W with W ⊨ 'c: ρ → λ is normal (increasing, continuous) and cofinal'. Then j(c) ∈ W has the same property, and for ξ < ρ, j(c)(ξ) = j(c)(j(ξ)) = j(c(ξ)). In W, ρ is regular and uncountable, so {ξ < ρ : c(ξ) = j(c)(ξ)} is club in ρ. Pick such ξ with c(ξ) ≥ κ_0. Then j(c(ξ)) = c(ξ) ∈ [κ_0, λ), contradicting F1.

THEOREM B (ZFC). Let P ∈ H(λ) and let G be P-generic over V. If λ is exacting in V[G], then cf^V(λ) = ω.
Proof. In V[G], λ is a strong limit of cofinality ω (F1). By F3, V is definable in V[G] from P(δ)^V with δ = |P|⁺ < λ, a parameter in V[G]_λ. Since |P| < λ, λ cannot be regular in V (it would stay regular in V[G]). Apply Lemma C in V[G] to W = V: cf^V(λ) ∈ {ω, λ}, so cf^V(λ) = ω.

CLAIMED CONSEQUENCES. Combined with Lücke–Poveda (arXiv:2609.32338) Theorem 1.6 (1)(a) and (2)(a) (the countable-cofinality case), no poset in H(λ) creates (or destroys) an exacting or ultraexacting cardinal. This would answer their Question 5 negatively and their Question 3 negatively, and would make their Theorem 1.7 (which they prove assuming the Weak HOD Conjecture) a theorem of ZFC. Compatibility with Laver's observation that Col(ω, ω1) can create an I3 embedding j: V_λ → V_λ at a λ of uncountable ground cofinality: an I3 embedding has no ground-model club of λ in its domain, while an exacting embedding acts on X ≺ V[G]_ζ, where the ground is definable from a parameter fixed by j.`

const SOURCES = `PRIMARY SOURCES (local, read-only; do not modify):
- Lücke–Poveda, The effects of forcing on exacting and ultraexacting cardinals: text /tmp/claude-0/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/scratchpad/papers/2609.32338.txt (mathematics as LaTeX between dollar signs; some displayed formulas are elided as an empty '$$'). The HTML original, which contains every formula in alttext attributes, is /tmp/claude-0/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/scratchpad/papers/2609.32338/paper.html (large: use Grep with context, not Read of the whole file). Another text copy made from the PDF: /tmp/claude-0/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/scratchpad/txt/forcing_exacting.txt.
- Aguilera–Bagaria–Lücke: /tmp/claude-0/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/scratchpad/papers/2411.11568.txt
You may also fetch from arxiv.org with curl through the session proxy (at most 3 attempts) and run at most 4 web searches. Write no files except in a new subdirectory of the scratchpad named after your lens. Plain text with Unicode symbols, no LaTeX.`

const SCHEMA = {
  type: 'object',
  required: ['lemma_c_verdict', 'theorem_b_verdict', 'consequences_verdict', 'problems', 'repairs', 'exact_statements_from_source', 'novelty', 'safe_to_send', 'summary'],
  properties: {
    lemma_c_verdict: { type: 'string', enum: ['correct', 'correct_with_minor_repair', 'flawed', 'false'] },
    theorem_b_verdict: { type: 'string', enum: ['correct', 'correct_with_minor_repair', 'flawed', 'false'] },
    consequences_verdict: { type: 'string', enum: ['correct', 'overstated', 'wrong', 'unverifiable'] },
    problems: { type: 'array', items: { type: 'string' }, description: 'every error, gap or overstatement found, each precise' },
    repairs: { type: 'array', items: { type: 'string' }, description: 'precise repairs for the problems, or corrected statements' },
    exact_statements_from_source: { type: 'string', description: 'verbatim (de-LaTeXed) statements of LP Questions 3 and 5, Theorems 1.6 and 1.7, recovered from the source including elided displays, with location' },
    novelty: { type: 'string', description: 'is the result, or the argument, already in the LP paper or elsewhere (e.g. their own proof of Thm 1.6(1)(b))? what does LP Thm 1.6(1)(b) say, and is it now vacuous?' },
    safe_to_send: { type: 'boolean', description: 'true only if you would sign off on emailing the statement and proof to the authors as a claimed answer to their questions' },
    summary: { type: 'string' },
  },
}

const COMMON = `You are a hostile but fair referee in set theory (large cardinals, forcing, ground-model definability). Below is a short claimed proof that answers open questions in a recent paper. It will be emailed to that paper's authors only if it survives you. A false claim reaching them is the worst outcome; assume there is an error and look for it. If after real effort you find none, say so plainly.\n\n`

const LENS_PROOF = `YOUR LENS: PROOF AND COUNTER-MODELS. Redo every line. In particular: (1) Is F3 stated correctly (which parameter, of what rank; does it need P(δ)^V or more; is the definition uniform so that it relativizes to V_ζ^{V[G]} for suitable ζ)? (2) In Lemma C, is it legitimate that c ∈ X ∩ W and that j(c) ∈ W (elementarity of j: X → V_ζ for the formula defining W from p)? Is the club of agreement correctly computed in W, and is 'ρ regular uncountable in W' right? Is j(ξ) = ξ for ξ < ρ justified? Does the contradiction really use F1? (3) In Theorem B, is 'λ singular in V' justified, and does Lemma C apply in V[G] with W = V (V is an inner model of V[G] definable from a parameter in V[G]_λ)? (4) Test against concrete situations: Laver's Col(ω, ω1) example creating an I3 embedding at a λ of uncountable ground cofinality; Prikry forcing (not small, but check the argument does not wrongly apply); the I2/I0 models where exacting cardinals exist; and the case where λ has uncountable cofinality in V and the forcing collapses that cofinality to ω (is this even possible with |P| < λ: yes when cf^V(λ) ≤ |P|; make sure the argument handles it). Try seriously to build a counterexample.`

const LENS_LIT = `YOUR LENS: STATEMENTS AND LITERATURE. (1) Recover from the HTML the exact statements of Lücke–Poveda Questions 3 and 5, Theorem 1.6, Theorem 1.7, and Lemma 2.11 (or whichever lemma gives preservation of exactness by small forcing), including the elided displayed formulas, and quote them. (2) Decide whether the CLAIMED CONSEQUENCES follow exactly as stated from Theorem B plus their Theorem 1.6, with the right quantifiers (some condition versus the trivial condition forces; exacting versus ultraexacting; countable cofinality case), and whether Theorem 1.7 then holds in ZFC exactly as stated. (3) Read their proof of Theorem 1.6 (1)(b) and their discussion of Laver's example and of Questions 3 and 5: do they already have this argument, or something that conflicts with it? Is there any remark in the paper suggesting they believe the answer could be positive, and why? (4) Search briefly for any later paper or version settling these questions. (5) Check F3 against the literature (Laver, Certain very large cardinals are not created in small forcing extensions, 2007; Woodin; Hamkins approximation and cover properties) for the exact parameter and hypotheses.`

const lenses = [ ['proof', LENS_PROOF], ['literature', LENS_LIT] ]
const reports = await parallel(lenses.map(([k, lens]) => () =>
  agent(COMMON + CLAIM + '\n\n' + SOURCES + '\n\n' + lens, { label: 'referee-' + k, phase: 'Referee', schema: SCHEMA, effort: 'xhigh' })))
return { reports: lenses.map(([k], i) => ({ lens: k, report: reports[i] })) }
