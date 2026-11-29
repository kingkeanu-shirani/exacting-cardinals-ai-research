export const meta = {
  name: 'iterability-supercompact-attack',
  description: 'Round 1: three deep attacks on an iterability theorem at the level of a supercompact cardinal, each hostilely refereed',
  phases: [
    { title: 'Attack', detail: 'three independent strategies at maximum reasoning effort' },
    { title: 'Referee', detail: 'hostile line-by-line check of every claimed step' },
  ],
}

const RULES = `You are a research mathematician in set theory (inner model theory, iteration trees, large cardinals). You are making a genuine research attempt on a famous open problem. A previous round (Round 0) already mapped the obstacles; your job is to go beyond it.

RULES
1. A false claim of proof is the worst possible outcome. Never label a step proved unless you have written a complete argument and re-checked it line by line. If you come to believe you have settled the open problem, assume first that you have made an error and hunt for it: test the argument against every SANITY CONSTRAINT below and against every counterexample listed. Report a full solution only if it survives, and then say exactly which step carries the new idea.
2. Label every step: known (published; give the reference and say if you cite it from memory), proved_here (complete proof in the justification field), or gap (not proved).
3. Do not re-prove Round 0 results. Cite them as 'Round 0' and build on them.
4. Your result must contain at least one of: (a) a precisely stated theorem with a complete proof that goes beyond Round 0 and, as far as you can tell, beyond the literature (a special case, a weaker version, a reduction, an equivalence); (b) an obstruction theorem: a proved statement showing that a specific natural approach cannot work; (c) a counterexample or consistency argument against the target. Heuristics do not count as results; put them in the judgement field.
5. Give 1 to 3 next lemmas: precise statements you could not prove but judge both plausible and decisive, with what each would yield.
6. Depth over breadth. Spend most of your effort on mathematics, not on surveying. Think for as long as you need.
7. Sources. You may run at most 6 web searches. You may also try to open primary sources directly with WebFetch, or with curl through the session proxy. Network access to arxiv.org, math.berkeley.edu, www.math.uni-hamburg.de and link.springer.com may be switched on while you work: if a fetch is refused, do mathematics first and retry once later; at most 3 attempts per host. arXiv papers are easiest to read at https://arxiv.org/html/<id> or https://arxiv.org/abs/<id>. Say plainly in sources_read what you actually read and what you only know from memory or from the snippets quoted below.
8. Do not write files in the repository. Temporary downloads may go only in your scratchpad directory. Return only the structured result. Write mathematics in plain text with Unicode symbols, no LaTeX.`

const BACKGROUND = `CONTEXT
The Ultimate-L Conjecture (Woodin) asks, from an extendible cardinal δ, for a canonical inner model N ⊆ HOD that is a weak extender model for the supercompactness of δ and satisfies 'V = Ultimate-L'. (N is a weak extender model for the supercompactness of δ iff N is an inner model of ZFC and for every γ > δ there is a δ-complete normal fine ultrafilter U on P_δ(γ) with N ∩ P_δ(γ) ∈ U and U ∩ N ∈ N.) Every known way to build canonical inner models needs iterability of countable hulls of the levels of a background-certified construction. By the standard lifting of iteration trees to the background universe, this reduces to iterability of countable elementary hulls of V itself for trees that use V's own strong, closed extenders. Unconditional inner model theory stops near a Woodin cardinal that is a limit of Woodin cardinals.

TARGET A. An iterability theorem at the level of a supercompact cardinal, provable in ZFC. You may assume large cardinals in V when useful: a supercompact or extendible cardinal δ (an extendible gives a proper class of Woodin cardinals).

PRECISE FORMS OF THE TARGET (prove any one, or the strongest special case you can)
 (I) Coarse iterability. For every limit ordinal θ, every countable transitive M and every elementary π: M → V_θ, player II has a winning strategy in the iteration game of length ω1 + 1 on M for normal trees with nice extenders.
 (U) Uniqueness of realizable branches. For such M and π: if T is a countable normal nice tree on M of limit length such that for every limit β < lh(T) the branch [0,β)_T is π-realizable, then T has at most one cofinal π-realizable branch. (A branch b is π-realizable iff there is an elementary σ: M_b → V_θ with σ ∘ i_b = π.) Together with the Martin–Steel theorem K1(b), (U) gives the countable-length part of (I): play the unique cofinal realizable branch; if the Martin–Steel maximal realizable branch were not cofinal, an earlier stage would have had two cofinal realizable branches.
 (UBH-nn) Steel's conjecture. Every countable normal nice iteration tree on V of limit length has at most one cofinal wellfounded branch.
 (S) Any strategy-existence statement strong enough to run a fine-structural construction (a strategy with strong hull condensation that normalizes well) at the level of one supercompact cardinal.

DEFINITIONS
- Extenders are short (κ,λ)-extenders E over a model M: crit(E) = κ, lh(E) = λ, strength(E) = the largest α with V_α^M ⊆ Ult(M,E).
- E is nice in M iff M ⊨ 'lh(E) = strength(E) is strongly inaccessible'. Then Ult(M,E) is closed under crit(E)-sequences in M, in particular under ω-sequences (check this, and check how nice relates to the Martin–Steel notions 'plus n' and '2^ℵ0-closed').
- An iteration tree T on M: a tree order <_T on lh(T), models M_α, extenders E_α ∈ M_α; M_{α+1} = Ult(M_β, E_α) where β = T-pred(α+1) and M_β, M_α agree past crit(E_α); direct limits along [0,γ)_T at limit γ. T is nice iff each E_α is nice in M_α. T is normal iff lh(E_α) is strictly increasing in α and T-pred(α+1) is the least β with crit(E_α) < lh(E_β).
- For T of limit length: δ(T) = sup lh(E_α); M(T) = the union of the V_{lh(E_α)}^{M_α} (the common part). A branch b is cofinal iff unbounded in lh(T), and wellfounded iff the direct limit M_b is wellfounded.
- UBH: at most one cofinal wellfounded branch. CBH: at least one.

KNOWN RESULTS (from memory unless marked; restate with care and verify where you can)
 K1 Martin–Steel, Iteration trees (J. AMS 1994). (a) If b ≠ c are cofinal wellfounded branches of T then δ(T) is Woodin with respect to every function f: δ(T) → δ(T) lying in M_b ∩ M_c, witnessed by extenders of the tree; so cf(δ(T)) = ω in V while δ(T) is Woodin in L(M(T)) and in every inner model contained in M_b ∩ M_c that contains M(T). (b) If M is countable, π: M → V_θ is elementary and T is a countable 2^ℵ0-closed tree on M, then T has a maximal branch b such that M_b is π-realizable. (Maximal: b is cofinal in lh(T), or b is a branch of T↾β, cofinal in β < lh(T), different from [0,β)_T.) (c) Hence such trees of length ω have a cofinal wellfounded branch.
 K2 Failures of UBH and CBH. Woodin: UBH fails for certain trees in the presence of supercompact cardinals (reported in the literature as 'UBH can fail for tame trees', and as the reason Steel restricts to nice trees). Neeman–Steel, Counterexamples to the unique and cofinal branches hypotheses (J. Symb. Logic 71 (2006) 977–988; math.ucla.edu/~ineeman/cbh.pdf; math.berkeley.edu/~steel/papers/cbhcounter.pdf; arXiv math/0602482): assuming slightly less than a cardinal that is strong past a Woodin cardinal, there is an iteration tree on V with exactly two cofinal branches, both wellfounded; and an iteration tree of length ω·ω with exactly one cofinal branch, which is illfounded. These are reported to be 'plus two' trees that are not normal (an extender followed by a tree on the ultrapower that uses shorter extenders). Exactly which of normality and niceness each counterexample violates is something to determine, not assume.
 K3 Steel, Normalizing iteration trees and comparing iteration strategies (drafts 2016–2019 at math.berkeley.edu/~steel/papers/strategycompare.*.pdf; book 2022). Steel writes that UBH for nice normal trees on V is quite plausible. If V is normally iterable by the strategy of choosing the unique cofinal wellfounded branch, then V is iterable for stacks of normal trees by a unique-branch strategy (embedding normalization: a stack (T,U) of normal trees has a normal companion W(T,U), and the last model of the stack embeds elementarily into the last model of W(T,U)). Reported: a failure of UBH for normal trees implies there is an inner model with infinitely many Woodin cardinals.
 K4 Sargsyan–Trang, Non-tame mice from tame failures of the unique branch hypothesis (arXiv:1211.0761): states that it is an important open problem whether UBH holds for trees whose extenders are 2^ℵ0-closed in the models they are chosen from.
 K5 Blue–Larson–Sargsyan, Nairian models (arXiv:2501.18958; preprint): the Iterability Conjecture for the Mitchell–Schindler K^c construction (ω-complete background certificates), and for a variant with more complete backgrounds, consistently fails below a Woodin limit of Woodin cardinals. The positive result is known only when there is no inner model with a cardinal that is a limit of Woodin cardinals and of strong cardinals.
 K6 Woodin (Suitable extender models I, II): fine structure for extender models with long extenders at finite levels of supercompactness, assuming iteration hypotheses; reported: pure (Mitchell–Steel) extender hierarchies cannot accommodate a supercompact cardinal, which forces strategic extender models. Woodin, The AD+ duality program, the HOD conjecture, and the Ultimate-L conjecture, Japan. J. Math. 21 (2026), open access at link.springer.com/article/10.1007/s11537-026-2541-4.
 K7 Schlutzenberg; Siskind–Steel (math.berkeley.edu/~steel/papers/fullnormalization.07.20.2022.pdf): for fine-structural premice, normal iterability with condensation gives iterability for stacks; full normalization for mouse pairs.

ROUND 0 (refereed line by line; build on it)
 R1 Transfer lemma. If a countable tree T on V of limit length has two distinct cofinal wellfounded branches b, c, then there are a countable transitive M_0, a limit θ with cf(θ) = ω, an elementary π_0: M_0 → V_θ and the collapsed tree T' on M_0 (normal and nice if T is) such that b and c are both π_0-realizable cofinal branches of T'. So uniqueness of realizable branches for a class of trees implies UBH on V for that class.
 R2 Diagnosis of the realizability argument. Existence of a realizable maximal branch is never the problem (K1b). What fails is coherent selection: if T has been played by choosing cofinal realizable branches and the Martin–Steel branch of T is not cofinal, then some earlier T↾β had two cofinal realizable branches, and nothing promises that the one chosen earlier remains extendible.
 R3 Referee corrections. The hypothesis 'δ is supercompact' is idle in (I): (I) is the general iterability of countable hulls of V for nice normal trees. The Q-structure method breaks at a Woodin limit of Woodin cardinals (the non-domestic level), not only at a supercompact. Canonicity of the target model cannot come from 'N is the unique weak extender model satisfying a sentence': if N is a weak extender model for δ and μ ∈ N is an N-normal measure on some κ < δ, then Ult(N, μ) is again a weak extender model for δ, a proper inner model of N elementarily equivalent to N.

SANITY CONSTRAINTS
 SA1 Any proof of (UBH-nn) or (U) must use normality essentially (counterexamples for non-normal trees, K2) and must use the strength and closure of the extenders essentially (Woodin's counterexamples; the Nairian failures for weakly certified constructions, K5).
 SA2 For countable models wellfounded branches are not unique in general; uniqueness must concern realizable branches, or trees on V.
 SA3 Two cofinal wellfounded branches make δ(T) Woodin only relative to M_b ∩ M_c; that contradicts nothing in a universe with Woodin cardinals.
 SA4 An argument that derives iterability from the mere existence of realizable maximal branches, with no selection principle, is wrong (R2).
 SA5 If your argument would also prove UBH for stacks of two normal trees, it is wrong (K2).`

const ROUTES = [
  { key: 'ubh-uniqueness', prompt: `YOUR ROUTE: A1, prove uniqueness.
Attack (UBH-nn) and (U) directly. Work out, with proofs, the finest structure you can for a countable normal nice tree T (on V, or on a countable hull) with two cofinal wellfounded (respectively realizable) branches b ≠ c: the zipper pattern of extenders overlapping δ(T); what niceness gives (each E_α is strong to its inaccessible length in M_α; closure of the ultrapowers); what normality gives (lengths increase, each extender is applied to the earliest possible model, M(T) = V_{δ(T)}^{M_b} = V_{δ(T)}^{M_c}); what countable closure gives (Martin–Steel realizability). Then try, in this order:
(a) The case lh(T) = ω completely (alternating chains and general trees of length ω): is (UBH-nn) provable there? What do two wellfounded branches of a normal nice alternating chain on V force?
(b) A rank or continuous-illfoundedness argument in the Martin–Steel style, adapted to two branches: can the two branch embeddings i_b, i_c and the two realizations be played against each other to produce an infinite descending sequence?
(c) A coarse comparison of M_b and M_c using their agreement up to δ(T), in a universe with a supercompact (so with sharps, universally Baire sets and generic absoluteness available): for instance a canonical inner model over M(T) that both branches must compute the same way.
(d) Restricted classes: trees all of whose extenders have critical point above a fixed κ and length below the next Woodin cardinal; trees based on V_η with η below the least Woodin cardinal of V; trees whose extenders are all of supercompactness type (ultrapower closed under lh-sequences); trees for which δ(T) is not Woodin in a canonical inner model over M(T) so that a Q-structure exists in V.
Prove the strongest uniqueness theorem you can, and locate exactly where the general case escapes, as a precise statement.` },
  { key: 'counterexample-normalization', prompt: `YOUR ROUTE: A2, is the target even true? Counterexample hunt and normalization.
Reconstruct in detail the Woodin and the Neeman–Steel counterexamples to UBH and CBH (from the sources if you can open them, otherwise from first principles: an extender E followed by an alternating chain on Ult(V,E) built from extenders below a Woodin cardinal that E is strong past). Determine precisely which of 'normal', 'nice', '2^ℵ0-closed' each one violates. Then:
(i) Apply Steel's embedding normalization to the stack and analyse the normalized tree W: its length, its tree order, the branches of W that correspond to the two branches of the stack, and whether their direct limits are wellfounded. Either produce a normal nice tree on V (or on a countable hull, with both branches realizable) with two cofinal wellfounded branches, which would refute (UBH-nn) and (U) and show that Target A is false in these forms from the stated large cardinals; or prove that for this construction at least one normalized branch is illfounded (or that the normalized tree has a unique cofinal branch), isolating the mechanism as a precise lemma.
(ii) Independently, examine whether the stronger hypotheses available here (a supercompact or extendible cardinal) permit a counterexample to (UBH-nn) by a different design, for instance using supercompactness-type extenders, or by reflecting a putative failure.
(iii) Examine CBH for normal nice trees: can the Neeman–Steel tree of length ω·ω with a unique, illfounded cofinal branch be made normal and nice?
(iv) Whatever the outcome, state the consequences: which exact forms of Target A can still be true, and what any proof must therefore use.` },
  { key: 'strategy-without-uniqueness', prompt: `YOUR ROUTE: A3, a strategy without uniqueness.
Try to obtain (I) without first proving uniqueness of branches. Lines:
(a) Selection with invariants. Choose at each limit stage a cofinal realizable branch together with a realization, optimizing a suitable invariant, so that the Martin–Steel maximal realizable branch of any later extension is forced to be cofinal. Determine exactly which property of a selection rule suffices ('coherent realizability'), and whether the closure of nice extenders provides it.
(b) Backtracking and long games. Suppose player I has a winning strategy τ in the normal nice iteration game of length ω1 (or ω1 + 1) on a countable hull M. Put τ into a countable hull and try to derive a contradiction by a Martin–Steel style continuous-illfoundedness argument run against τ. The game of length ω1 with moves coded by reals is closed for player II; investigate whether its determinacy (Neeman's long-game determinacy, or universally Baire sets and generic absoluteness from a proper class of Woodin cardinals and a supercompact) can be used without circularity.
(c) Generic absoluteness. With a proper class of Woodin cardinals and δ supercompact: is there a definable notion of 'right branch' whose graph is universally Baire, and can uniformization of universally Baire relations, the stationary tower, or derived-model arguments produce a strategy that remains a strategy in all generic extensions (so that trees of length ω1 get branches by homogeneity)?
(d) Supercompactness pull-back. Use j: V → N with crit(j) = δ and N closed under long sequences, together with elementary chains of countable hulls, to transfer a strategy between V and N or between a hull and its image.
For each line give the exact statement that would suffice, and prove what you can. In particular prove or refute, under the large cardinals available in V: 'ω1-iterability of M by a realizable-branch strategy implies (ω1 + 1)-iterability'; and determine the weakest selection principle that implies (I).` },
]

const ATTEMPT_SCHEMA = {
  type: 'object',
  required: ['claimed_status', 'main_claim', 'steps', 'first_gap', 'why_gap_is_hard', 'attempts_on_gap', 'new_theorems', 'next_lemmas', 'sources_read', 'judgement'],
  properties: {
    claimed_status: { type: 'string', enum: ['target_proved', 'target_refuted', 'partial_progress', 'no_progress'] },
    main_claim: { type: 'string', description: 'The strongest statement you claim to have fully established, stated precisely' },
    steps: { type: 'array', items: { type: 'object', required: ['id', 'statement', 'status', 'justification'], properties: {
      id: { type: 'string' }, statement: { type: 'string' },
      status: { type: 'string', enum: ['known', 'proved_here', 'gap'] },
      justification: { type: 'string', description: 'Reference for known steps; complete proof for proved_here steps; what is missing for gaps' } } } },
    first_gap: { type: 'string' },
    why_gap_is_hard: { type: 'string' },
    attempts_on_gap: { type: 'array', items: { type: 'object', required: ['idea', 'outcome'], properties: { idea: { type: 'string' }, outcome: { type: 'string' } } } },
    new_theorems: { type: 'array', items: { type: 'object', required: ['statement', 'proof_steps', 'novelty_note'], properties: {
      statement: { type: 'string' }, proof_steps: { type: 'string', description: 'ids of the steps that prove it' }, novelty_note: { type: 'string' } } } },
    next_lemmas: { type: 'array', items: { type: 'object', required: ['statement', 'why_plausible', 'what_it_yields'], properties: {
      statement: { type: 'string' }, why_plausible: { type: 'string' }, what_it_yields: { type: 'string' } } } },
    sources_read: { type: 'string' },
    judgement: { type: 'string' },
  },
}

const REFEREE_SCHEMA = {
  type: 'object',
  required: ['step_verdicts', 'main_claim_established', 'gap_diagnosis_correct', 'gap_notes', 'theorem_verdicts', 'next_lemma_verdicts', 'best_surviving_result', 'overall'],
  properties: {
    step_verdicts: { type: 'array', items: { type: 'object', required: ['id', 'verdict', 'note'], properties: {
      id: { type: 'string' }, verdict: { type: 'string', enum: ['sound', 'flawed', 'misstated', 'unverifiable'] }, note: { type: 'string' } } } },
    main_claim_established: { type: 'boolean' },
    gap_diagnosis_correct: { type: 'boolean' },
    gap_notes: { type: 'string' },
    theorem_verdicts: { type: 'array', items: { type: 'object', required: ['claim', 'verdict', 'significance', 'note'], properties: {
      claim: { type: 'string' },
      verdict: { type: 'string', enum: ['correct_and_known', 'correct_possibly_new', 'wrong', 'unverifiable'] },
      significance: { type: 'string', enum: ['none', 'minor', 'real_progress', 'major'] },
      note: { type: 'string' } } } },
    next_lemma_verdicts: { type: 'array', items: { type: 'object', required: ['statement', 'verdict', 'note'], properties: {
      statement: { type: 'string' },
      verdict: { type: 'string', enum: ['plausible_open', 'known_true', 'known_false', 'likely_false', 'ill_posed'] },
      note: { type: 'string' } } } },
    best_surviving_result: { type: 'string' },
    overall: { type: 'string' },
  },
}

const REFEREE_RULES = `You are a hostile but fair referee in set theory (inner model theory, iteration trees, large cardinals). Below is a research attempt on a famous open problem by another mathematician, as JSON. Your job is to find every error. The author was told that a false claim of proof is the worst outcome; hold them to it.

WHAT TO DO
1. Every step labelled known: is it a real theorem, correctly stated, with the right hypotheses? Say whether you rely on memory or on a source you opened.
2. Every step labelled proved_here: redo the argument yourself, line by line. Verdict sound, flawed, misstated or unverifiable, with a specific note: where exactly it breaks, and whether a repaired or weaker statement is true (give the repair).
3. If the attempt claims to prove or refute the target: assume it is wrong and find the error. Test it against every sanity constraint and every counterexample in the background. Set main_claim_established to true only if you verified every step of the main claim yourself and it passes every constraint. For a partial main claim, apply the same standard to that claim.
4. Judge each new theorem: correct_and_known (give the reference), correct_possibly_new, wrong or unverifiable; and its significance: none (trivial restatement), minor (short corollary of known results), real_progress (a new idea or a non-obvious reduction that narrows the problem), major.
5. Judge each proposed next lemma: is it plausible and open, already known true, already known false, likely false (say why, ideally with a counterexample sketch), or ill posed?
6. State the single best surviving result in one precise sentence.
7. You may run at most 5 web searches and may try to open primary sources (WebFetch, or curl through the session proxy; arxiv.org, math.berkeley.edu, www.math.uni-hamburg.de and link.springer.com may be reachable; at most 3 attempts per host). Say what you could not check.
8. Write no files in the repository. Plain text with Unicode symbols, no LaTeX.`

const results = await pipeline(
  ROUTES,
  route => agent(RULES + '\n\n' + BACKGROUND + '\n\n' + route.prompt, { label: 'attack:' + route.key, phase: 'Attack', schema: ATTEMPT_SCHEMA, effort: 'max' }),
  (attempt, route) => attempt
    ? agent(REFEREE_RULES + '\n\nBACKGROUND GIVEN TO THE AUTHOR\n' + BACKGROUND + '\n\nROUTE ASSIGNED TO THE AUTHOR\n' + route.prompt + '\n\nTHE ATTEMPT (JSON)\n' + JSON.stringify(attempt), { label: 'referee:' + route.key, phase: 'Referee', schema: REFEREE_SCHEMA, effort: 'xhigh' })
        .then(referee => ({ route: route.key, attempt, referee }))
    : null
)
const done = results.filter(Boolean)
const dropped = ROUTES.map(r => r.key).filter(k => !done.some(d => d.route === k))
if (dropped.length) log('Dropped routes (agent failed or was skipped): ' + dropped.join(', '))
return { routesCompleted: done.map(d => d.route), dropped, results: done }
