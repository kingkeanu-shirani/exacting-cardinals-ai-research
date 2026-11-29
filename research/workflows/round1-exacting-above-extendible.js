export const meta = {
  name: 'exacting-above-extendible-attack',
  description: 'Round 1: four deep attacks on refuting an exacting cardinal above an extendible, each hostilely refereed',
  phases: [
    { title: 'Attack', detail: 'four independent strategies at maximum reasoning effort' },
    { title: 'Referee', detail: 'hostile line-by-line check of every claimed step' },
  ],
}

const RULES = `You are a research mathematician in set theory (large cardinals, ordinal definability, inner model theory). You are making a genuine research attempt on a famous open problem. A previous round (Round 0) already mapped the obstacles; your job is to go beyond it.

RULES
1. A false claim of proof is the worst possible outcome. Never label a step proved unless you have written a complete argument and re-checked it line by line. If you come to believe you have settled the open problem, assume first that you have made an error and hunt for it: test the argument against every SANITY CONSTRAINT below and against every consistency result listed. Report a full solution only if it survives, and then say exactly which step carries the new idea.
2. Label every step: known (published; give the reference and say if you cite it from memory), proved_here (complete proof in the justification field), or gap (not proved).
3. Do not re-prove Round 0 results. Cite them as 'Round 0' and build on them.
4. Your result must contain at least one of: (a) a precisely stated theorem with a complete proof that goes beyond Round 0 and, as far as you can tell, beyond the literature (a special case, a weaker version, a reduction, an equivalence); (b) an obstruction theorem: a proved statement showing that a specific natural approach cannot work; (c) a counterexample or consistency argument against the target. Heuristics do not count as results; put them in the judgement field.
5. Give 1 to 3 next lemmas: precise statements you could not prove but judge both plausible and decisive, with what each would yield.
6. Depth over breadth. Spend most of your effort on mathematics, not on surveying. Think for as long as you need.
7. Sources. You may run at most 6 web searches. You may also try to open primary sources directly with WebFetch, or with curl through the session proxy. Network access to arxiv.org, math.berkeley.edu, www.math.uni-hamburg.de and link.springer.com may be switched on while you work: if a fetch is refused, do mathematics first and retry once later; at most 3 attempts per host. arXiv papers are easiest to read at https://arxiv.org/html/<id> or https://arxiv.org/abs/<id>. Say plainly in sources_read what you actually read and what you only know from memory or from the snippets quoted below.
8. Do not write files in the repository. Temporary downloads may go only in your scratchpad directory. Return only the structured result. Write mathematics in plain text with Unicode symbols, no LaTeX.`

const BACKGROUND = `TARGET B. Prove in ZFC that there are no cardinals δ < λ with δ extendible and λ exacting. Call the configuration 'δ extendible, λ > δ exacting' CONF. A ZFC refutation of CONF is a necessary consequence of Woodin's HOD Conjecture and Ultimate-L Conjecture; the consistency of CONF would refute both.

NOTATION AND DEFINITIONS
- OD = ordinal definable. HOD = the hereditarily OD sets. HOD_a = hereditarily definable from ordinals and a. HOD_{V_λ} = hereditarily definable from ordinals and parameters in V_λ.
- N is a weak extender model for the supercompactness of δ iff N is an inner model (transitive, contains the ordinals, satisfies ZFC) and for every γ > δ there is a δ-complete normal fine ultrafilter U on P_δ(γ) with N ∩ P_δ(γ) ∈ U and U ∩ N ∈ N.
- A regular uncountable κ is ω-strongly measurable in HOD iff there is μ < κ with (2^μ)^HOD < κ such that HOD contains no partition of {α < κ : cf(α) = ω} into μ sets that are stationary in V.
- HOD Hypothesis: there is a proper class of regular cardinals that are not ω-strongly measurable in HOD. HOD Conjecture: ZFC + 'there is an extendible cardinal' proves the HOD Hypothesis. Weak HOD Conjecture: ZFC + 'there is an extendible cardinal with a huge cardinal above it' proves the HOD Hypothesis.
- HOD Dichotomy (Woodin). If δ is extendible, exactly one holds. NEAR SIDE: no regular κ ≥ δ is ω-strongly measurable in HOD, and HOD is a weak extender model for the supercompactness of δ. FAR SIDE: every regular κ ≥ δ is ω-strongly measurable in HOD (hence measurable in HOD).
- Goldberg's strongly compact version (from memory): if κ is strongly compact then either all sufficiently large regular cardinals are ω-strongly measurable in HOD, or every singular cardinal γ > κ is singular in HOD with (γ⁺)^HOD = γ⁺.
- λ is exacting iff for every ordinal ζ > λ there are X ≺ V_ζ with V_λ ∪ {λ} ⊆ X and an elementary j: X → V_ζ with j(λ) = λ and j↾λ ≠ id. Call (X, j) an exacting pair for (λ, ζ).
- λ is ultraexacting iff moreover the pair can be chosen with j↾V_λ ∈ X.
- γ-cover exacting (Blue–Goldberg). The exact definition is NOT available to me: it is Definition 2.3 of arXiv:2611.20299. The fragment I have reads: 'for all ζ > λ and y ∈ V_ζ there are Y of size ≤ γ with y ∈ Y ..., X ≺ V_ζ with V_λ ∪ {λ} ⊆ X, and an elementary j: X → V_ζ ...' (presumably Y ∈ X). Known about it: if λ is γ-cover exacting then γ ≥ λ and cf(λ) = ω; a cover exacting cardinal is consistent relative to I2.

ROUND 0 (refereed line by line; build on it). Here λ is exacting and (X, j) is an exacting pair for (λ, ζ).
 R1 k = j↾V_λ is a nontrivial elementary embedding V_λ → V_λ (an I3 embedding). With κ_0 = crit(j), κ_{n+1} = j(κ_n): sup κ_n = λ, cf(λ) = ω, λ is a strong limit, V_λ ⊨ ZFC, no ordinal in [κ_0, λ) is fixed by j, and V_λ ⊨ 'κ_0 is extendible'.
 R2 For every ζ > λ and every α < λ there is an exacting pair for (λ, ζ) with critical point > α (least counterexample is definable from λ, hence fixed).
 R3 (Aguilera–Bagaria–Lücke) λ is regular in HOD_{V_λ}: no cofinal f: γ → λ with γ < λ is definable from ordinals and a parameter in V_λ. So V ≠ HOD_{V_λ}.
 R4 If N is a weak extender model for the supercompactness of δ then every set of ordinals of size < δ is covered by a set in N of size < δ; so every λ > δ of cofinality ω is singular in N. Hence if δ < λ and λ is exacting, no weak extender model for δ is contained in HOD_{V_λ}; if moreover δ is extendible, the FAR SIDE holds.
 R5 Domain lemma (ζ ≥ λ⁺ + 3). Every x ∈ X with |x| ≤ λ is a subset of X. X ∩ λ⁺ is an ordinal η_X with λ < η_X < λ⁺. There is a countable t ⊆ λ with t ∉ X, and no τ ∈ X of size < λ covers t. For no regular ρ ∈ X with ρ > λ and j(ρ) = ρ is X ∩ ρ an ω-closed unbounded subset of ρ. So the three classical proofs of Kunen's theorem (Woodin's stationary splitting, Zapletal's scale argument, the ω-Jónsson function) are each blocked exactly by the lack of closure of X.
 R6 Two-wellorder characterization. λ is exacting iff for all (equivalently, for unboundedly many limit) ζ > λ there are wellorders ◁, ◁' of V_ζ and a nontrivial elementary k: V_λ → V_λ such that (V_ζ, ∈, ◁) ⊨ φ(a, λ) iff (V_ζ, ∈, ◁') ⊨ φ(k(a), λ) for all formulas φ and all a ∈ V_λ. Then X = the Skolem hull of V_λ ∪ {λ} in (V_ζ, ∈, ◁) and j sends the element defined by a term from (a, λ) under ◁ to the element defined by the same term from (k(a), λ) under ◁'.
 R7 Set-model reduction. If k: V_λ → V_λ is nontrivial elementary, λ a limit ordinal, κ_0 = crit(k), and some λ' with κ_0 < λ' < λ has V_λ ⊨ 'λ' is exacting', then V_λ ⊨ ZFC + 'κ_0 is extendible and λ' > κ_0 is exacting'. So an exacting limit of exacting cardinals, or a Σ_3-correct exacting cardinal, yields (a set model of) CONF.
 R8 Square/pcf. If λ is exacting and some κ < λ carries a fine ω1-complete ultrafilter on P_κ(λ⁺), then (λ⁺)^{HOD_a} < λ⁺ for every a ∈ V_λ. (Uses Džamonja–Shelah/Gitik: if κ is inaccessible in an inner model W, cf(κ) = ω in V and (κ⁺)^W = κ⁺, then □_{κ,ω} holds; and 'weak square at λ implies all scales at λ are good', against Shelah's non-good points above a compact cardinal.) The referee noted that with an extendible below λ this adds nothing beyond the dichotomy for HOD itself.
 R9 Small forcing. If HOD is a weak extender model for the supercompactness of δ, then after any forcing of size < δ there is still a weak extender model for δ inside the new HOD; with δ extendible, the side of the dichotomy is invariant under forcing of size < δ.
 R10 Far-side by-product. In CONF, for suitable ζ, j restricts to a nontrivial elementary embedding of V_{λ+2}^HOD into itself which is not in HOD; λ is inaccessible in HOD and λ⁺ is measurable in HOD.
 R11 Source lemma. If M is a transitive class model of ZFC, λ a cardinal of M, and J: M → M is elementary (not necessarily a class of M) with J(λ) = λ, crit(J) < λ, J↾V_λ^M ∈ M and unboundedly many fixed ordinals, then M ⊨ 'λ is exacting'.
 R12 Facts about ω-strong measurability (κ regular, S = {α < κ : cf(α) = ω}). (a) If stationarily many α ∈ S have the same HOD-cofinality μ < κ then HOD contains κ many pairwise disjoint stationary subsets of S, so κ is not ω-strongly measurable in HOD. (b) (Woodin) If κ is ω-strongly measurable in HOD then the club filter restricted to HOD splits into fewer than κ OD atoms on S, each inducing a normal HOD-ultrafilter; κ is measurable in HOD and club many α ∈ S are regular (indeed inaccessible) in HOD. (c) If an OD set of size ≤ ρ with ρ⁺ < κ, consisting of κ-sequences of pairwise disjoint subsets of κ, contains one sequence all of whose entries are stationary in S, then κ is not ω-strongly measurable in HOD. (d) If V = HOD_x for a set x then the HOD Hypothesis holds; so on the FAR SIDE V ≠ HOD_x for every set x. (e) With Usuba's theorem (an extendible makes the mantle a ground of V): if δ is extendible and the mantle satisfies V = HOD_y for some y, the NEAR SIDE holds.
 R13 If N is a weak extender model for δ and N ⊨ V = HOD, then N ⊆ HOD[G] for a set-generic G over HOD and the HOD Hypothesis holds. So in CONF no weak extender model for δ satisfies V = HOD.

FRONTIER LITERATURE (from web-search snippets, November 2026; primary texts not read by me; verify if you can open them)
 F1 Aguilera–Bagaria–Lücke, Large cardinals, structural reflection, and the HOD Conjecture (arXiv:2411.11568): exacting implies V ≠ HOD; an exacting cardinal above an extendible gives the FAR SIDE; if ZFC + CONF is consistent then the Weak HOD Conjecture and the Weak Ultimate-L Conjecture are false. CONF is obtained only from ZF plus large cardinals beyond choice (reported variously as a super Reinhardt cardinal, or a C^(3)-Reinhardt cardinal with a supercompact above the supremum of the critical sequence; unconfirmed).
 F2 Aguilera–Bagaria–Goldberg–Lücke, Large cardinals beyond HOD (arXiv:2509.10254): Con(I2) implies Con(ZFC + an exacting cardinal + Vopěnka's Principle + the HOD Hypothesis); the exacting cardinal is obtained by Prikry forcing at the critical point of an I2 embedding. So an exacting cardinal BELOW extendible cardinals is harmless.
 F3 Blue–Goldberg (cited as [Gol26] in F4): if κ is extendible then no λ > κ is γ-cover exacting for any cardinal γ.
 F4 Lücke–Poveda, On cover exacting cardinals (arXiv:2611.20299, November 2026): if κ is ω1-strongly compact then no λ > κ is γ-cover exacting for any γ. (Reported detail, unconfirmed: none above κ if P_κ(γ^{+ω+1}) carries a fine ω1-complete ultrafilter.) Its introduction describes the dilemma: either CONF is consistent and the HOD Conjecture fails, or there are mutually incompatible large cardinal notions; the cover exacting theorem is evidence for the second horn.
 F5 Lücke–Poveda, The effects of forcing on exacting and ultraexacting cardinals (arXiv:2609.32338; also www.math.uni-hamburg.de/home/luecke/publications/forcing_exacting.pdf): under the Weak HOD Conjecture, ZFC proves that a limit of exacting cardinals is not exacting, and that no extendible cardinal lies below an exacting cardinal; from an I2 embedding, a transitive set model of ZFC with a proper class of exacting cardinals (Magidor-support product of Prikry forcings); a Lévy–Solovay theorem for exacting and ultraexacting cardinals under the HOD Conjecture.
 F6 Osinski, Compactness beyond choice and HOD (arXiv:2609.25291): characterizes exacting cardinals by compactness properties of logics.
 F7 Woodin, The AD+ duality program, the HOD conjecture, and the Ultimate-L conjecture, Japan. J. Math. 21 (2026), open access at link.springer.com/article/10.1007/s11537-026-2541-4 (has a section on the weak HOD conjecture).
 F8 Other sources: Lücke's papers at www.math.uni-hamburg.de/home/luecke/publications/ (exacting.pdf, beyond_hod.pdf); Goldberg's slides math.berkeley.edu/~goldberg/Slides/CoverExact.pdf.

SANITY CONSTRAINTS
 S1 The argument must use that the extendible (or at least some compactness) lies BELOW λ: by F2, exacting cardinals with large cardinals only above them are consistent with everything in sight.
 S2 It must use the part of j above V_λ: k = j↾V_λ alone is an I3 embedding, and I3 (indeed I2, I1, I0) with supercompact cardinals below λ is not known to be inconsistent and is generally believed consistent.
 S3 It must not need X to be closed under ω-sequences, nor X ∩ λ⁺ to be unbounded in λ⁺ (R5).
 S4 A ZFC refutation of CONF refutes the choiceless hypotheses of F1. So the proof must use the axiom of choice in a way that cannot be mimicked in the choiceless source model; say where.
 S5 Plain exactness must be distinguished from cover exactness: an argument that only uses a covering property of X re-proves F3/F4, not Target B.
 S6 By F5 and R7, a refutation of CONF also refutes exacting limits of exacting cardinals inside any I3 model; check your argument against the Prikry-type models of F2 and F5, where exacting cardinals exist but there is no ω1-strongly compact cardinal below them.`

const ROUTES = [
  { key: 'cover-upgrade', prompt: `YOUR ROUTE: B1, close the gap between exacting and cover exacting.
The frontier theorems F3 and F4 refute γ-cover exacting cardinals above an ω1-strongly compact cardinal. Target B is exactly the same statement for plain exacting cardinals (above an extendible).
(i) Obtain the exact definition of γ-cover exacting (try the sources; otherwise reconstruct the most natural definition consistent with every fact listed, and state your reconstruction explicitly as an assumption). Re-prove the Lücke–Poveda / Blue–Goldberg theorem in full, so that the mechanism is on the table: which covering property of the domain X is used, at which cardinals, and against which combinatorial principle (scales and non-good points, squares, stationary reflection, ...).
(ii) Then attack the upgrade: prove that if δ is extendible and λ > δ is exacting then λ is γ-cover exacting for some γ, or satisfies the weakest covering statement that still lets the refutation go through. Use everything an extendible gives: supercompactness measures on P_δ(γ) and Solovay's lemma; Σ_3-correctness of δ; extendibility embeddings e: V_α → V_β that move δ above λ; Usuba's theorem (the mantle is a ground); the freedom in R6 to choose the wellorders; R2 (critical points above δ, so j fixes δ and V_δ pointwise); the FAR SIDE structure R12.
(iii) If the upgrade fails, prove an exact obstruction: for example, show that in any model of CONF no exacting domain can have the needed covering (so the gap is real), or isolate an intermediate property P such that 'CONF implies P' is provable and 'P is contradictory' is the open part, or the reverse. Find the strongest theorem of the form 'no exacting λ above an extendible has property P' that you can prove, with P strictly weaker than cover exactness.` },
  { key: 'far-side-structure', prompt: `YOUR ROUTE: B2, structure theory of CONF, hunting for a contradiction.
Assume δ extendible and λ > δ exacting. Fix suitably correct ζ and exacting pairs (X, j) with crit(j) > δ (R2), so j fixes δ, V_δ pointwise, and every set definable in V_ζ from λ and parameters in V_crit(j). By R4 the FAR SIDE holds: every regular κ ≥ δ is ω-strongly measurable in HOD, and by R12(b) the club filter on {α < κ : cf(α) = ω} restricted to HOD splits into fewer than κ OD atoms, each inducing a normal HOD-ultrafilter. Derive as much structure as you can and look for a contradiction. Concrete lines, none of which Round 0 exhausted:
(a) The action of j on the OD atom decomposition at regular cardinals ρ ∈ X fixed by j (ρ = λ⁺, λ⁺⁺, ..., and regular ρ in (δ, λ) fixed when crit(j) > ρ): the sequence of atoms is OD, hence in X and fixed by j when its index set is small. Combine this with the fact that j↾(HOD ∩ X) is determined by j↾(Ord ∩ X), with the ω-closure of the set of fixed points of j below η_X, and with stationarity relative to HOD.
(b) The external embedding of HOD-levels (R10): look for a Kunen-type contradiction for an elementary map between levels of HOD, with critical sequence cofinal in a HOD-inaccessible λ and λ⁺ HOD-measurable, using that HOD satisfies AC, that the atom ultrafilters are in HOD, and that V is not HOD_x for any set x. What exactly prevents the embedding from being amenable to HOD, and can the FAR SIDE structure force amenability?
(c) Supercompactness measures: j permutes the OD set of normal fine ultrafilters on P_δ(γ) for γ ∈ X; use Solovay's lemma, scales at λ and at γ^{+ω}, and the non-good points of cofinality in [ω1, δ), against the action of j on scales that lie in X.
(d) The algebra of embeddings: applying j to exacting pairs that lie in X yields new exacting pairs; study the OD set K of all k: V_λ → V_λ that extend to exacting pairs for every ζ (closure under application, inverse limits, the left-distributive structure) and what an extendible below λ adds.
(e) Usuba: V is a set-generic extension of its mantle; how do exacting pairs restrict to the mantle and to grounds?
Deliver either a contradiction (then test it ruthlessly against S1 to S6), or a list of proved structural theorems about CONF that any future refutation can use, plus the sharpest description of the shape a model of CONF must have.` },
  { key: 'choiceless-transfer', prompt: `YOUR ROUTE: B3, transfer to and from the choiceless world.
The only known source of CONF is a model of ZF with an elementary embedding beyond the Kunen bound (F1).
(i) Reconstruct as exactly as you can how CONF is obtained from the choiceless hypothesis (which forcing adds the wellorders, why exactness survives, why the extendible survives), and identify the weakest choiceless hypothesis that works.
(ii) Prove a converse as strong as possible: from CONF, or from an exacting cardinal alone, build an inner model or a definable structure of ZF carrying a genuinely choiceless embedding. Candidates: models built from HOD_{V_λ}, V_λ and V_{λ+1} (for example HOD_{V_λ ∪ {V_λ}}, L(V_{λ+1}), or the definable closure of V_λ ∪ {λ} in V_ζ), with an elementary embedding of the model, or of its V_{λ+2} or V_{λ+3}, that fixes λ. Aim for an exact equivalence or equiconsistency of the form 'ZFC + CONF if and only if ZF + H'.
(iii) Then bring in what is actually known in ZF: Kunen-type results that survive without choice or with DC or λ-DC; Suzuki's theorem on definable embeddings; Goldberg's and Schlutzenberg's work on rank-to-rank embeddings beyond V_{λ+2} in ZF (even ordinals and the Kunen inconsistency, periodicity); Woodin's theorem that the HOD Conjecture refutes Reinhardt-type cardinals in ZF; Usuba's results on choiceless large cardinals. Decide whether the hypothesis H you obtain is refutable with current techniques, and if not, exactly which additional property of H would make it refutable.
(iv) Analyse the definable-closure form of exactness: every exacting j restricts to a map on the definable closure of V_λ ∪ {λ} in V_ζ which is determined by k = j↾V_λ. Define 'weakly exacting': there is a nontrivial elementary k: V_λ → V_λ that preserves, for every ζ > λ, the V_ζ-type of each a ∈ V_λ together with λ. Is weakly exacting equivalent to exacting? Which Round 0 results use only weak exactness? Is weak exactness above an extendible refutable, or does the choice of wellorders in R6 carry real content?` },
  { key: 'reflection-strengthening', prompt: `YOUR ROUTE: B4, reflection from the extendible, and refuting strengthenings.
(i) Compute the Lévy complexity of 'λ is exacting' and use the Σ_3-correctness of the extendible δ, and extendibility embeddings e: V_α → V_β with e(δ) > α, to derive stronger configurations from CONF. Are exacting cardinals unbounded in δ? Is there a proper class of them? Is there an exacting limit of exacting cardinals, an exacting cardinal that is Σ_n-correct, an exacting cardinal above a supercompact that is itself below another extendible? Get the strongest configuration you can PROVE follows from CONF, and the exact consistency-strength consequences (use R7).
(ii) Then try to refute the strengthened configuration in ZFC. F5 gives the conditional result that under the Weak HOD Conjecture no limit of exacting cardinals is exacting. Try to prove this outright, or to prove outright that CONF implies an exacting limit of exacting cardinals with further properties that are refutable.
(iii) Prove the strongest unconditional theorem you can of the form 'no P-exacting cardinal lies above an extendible (or above an ω1-strongly compact)' for natural strengthenings P of exacting: ultraexacting; exacting with a scale at λ, or a cofinal ω-sequence of η_X, or a given countable set in X; exacting pairs for which j maps X into X; exacting with X closed under a definable operation. For each P say whether the result already follows from F3/F4, and whether P is known to be consistent at all.
(iv) Definability arguments: examine the least exacting cardinal above δ, the least ζ, the least critical point, and the OD sets attached to them ('the least counterexample is definable, hence fixed by j and by extendibility embeddings'), and see whether two different embeddings (an exacting j with crit(j) > δ and an extendibility embedding with critical point δ) can be played against each other.` },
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

const REFEREE_RULES = `You are a hostile but fair referee in set theory (large cardinals, ordinal definability, inner model theory). Below is a research attempt on a famous open problem by another mathematician, as JSON. Your job is to find every error. The author was told that a false claim of proof is the worst outcome; hold them to it.

WHAT TO DO
1. Every step labelled known: is it a real theorem, correctly stated, with the right hypotheses? Say whether you rely on memory or on a source you opened.
2. Every step labelled proved_here: redo the argument yourself, line by line. Verdict sound, flawed, misstated or unverifiable, with a specific note: where exactly it breaks, and whether a repaired or weaker statement is true (give the repair).
3. If the attempt claims to prove or refute the target: assume it is wrong and find the error. Test it against every sanity constraint and every consistency result in the background. Set main_claim_established to true only if you verified every step of the main claim yourself and it passes every constraint. For a partial main claim, apply the same standard to that claim.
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
