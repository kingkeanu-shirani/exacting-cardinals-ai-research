export const meta = {
  name: 'ultimate-l-proof-attempt',
  description: 'Three independent proof attempts on the Ultimate-L Conjecture, each adversarially refereed',
  phases: [
    { title: 'Attempt', detail: 'three attack routes, every step labelled known / proved here / gap' },
    { title: 'Referee', detail: 'one hostile referee per attempt' },
  ],
}

const TODAY = '2026-11-28'

const BACKGROUND = `BACKGROUND (statements as best established in an earlier fact-checked pass; wording of Woodin's definitions is from the literature as recalled, so re-derive or re-check anything you lean on):

Definitions.
- An inner model N of ZFC is a WEAK EXTENDER MODEL FOR THE SUPERCOMPACTNESS OF delta if for every gamma > delta there is a delta-complete normal fine ultrafilter U on P_delta(gamma) with N cap P_delta(gamma) in U and U cap N in N.
- A regular uncountable kappa is OMEGA-STRONGLY MEASURABLE IN HOD if there is lambda < kappa with (2^lambda)^HOD < kappa such that no partition in HOD splits S = {alpha < kappa : cf(alpha) = omega} into lambda many stationary sets.
- HOD HYPOTHESIS: there is a proper class of regular cardinals that are not omega-strongly measurable in HOD.
- Axiom V = ULTIMATE-L: (1) there is a proper class of Woodin cardinals; (2) for each Sigma_2 sentence phi, if phi holds in V then there is a universally Baire set A of reals such that phi holds in HOD^{L(A,R)} cap V_Theta, Theta = Theta^{L(A,R)}.
- ULTIMATE-L CONJECTURE (Woodin, Bull. Symb. Logic 2017): ZFC proves: if delta is an extendible cardinal then there is a weak extender model N for the supercompactness of delta such that (i) N is weakly Sigma_2-definable and N is contained in HOD, and (ii) N satisfies "V = Ultimate-L". (The "weakly Sigma_2-definable" clause is a technical definability condition; treat N contained in HOD plus (ii) as the core.)

Known theorems (Woodin unless noted).
- UNIVERSALITY: if N is a weak extender model for delta supercompact, alpha > delta, and j: N cap V_{alpha+1} -> N cap V_{j(alpha)+1} is elementary with crit(j) >= delta, then j is in N.
- HOD DICHOTOMY: if delta is extendible, exactly one holds: (a) no regular kappa >= delta is omega-strongly measurable in HOD, equivalently HOD is a weak extender model for the supercompactness of delta (so singular gamma > delta are singular in HOD with (gamma^+)^HOD = gamma^+); (b) every regular kappa >= delta is omega-strongly measurable in HOD. Goldberg weakened the hypothesis to a strongly compact cardinal (with "all sufficiently large regular cardinals are measurable in HOD" on the far side).
- So the Ultimate-L Conjecture implies: ZFC + an extendible proves the HOD Hypothesis (the HOD Conjecture, extendible form).
- V = Ultimate-L implies CH, V = HOD, and that V is not a set-generic extension of a proper inner model.
- Reach of inner model theory: iterable fine-structural models are constructed unconditionally only up to about a Woodin limit of Woodin cardinals (Neeman); beyond that (superstrongs, subcompacts, finite levels of supercompactness: Neeman-Steel plus-one premice, Woodin's suitable/strategic extender models, Steel's mouse pairs) the theory is conditional on unproved iterability hypotheses. No canonical fine-structural model with a supercompact is known.
- Constraints any proof must respect: (1) Aguilera-Bagaria-Luecke (arXiv 2411.11568): an exacting cardinal implies V is not HOD; an exacting cardinal above an extendible puts V on side (b) of the dichotomy; so if ZFC + "an extendible below an exacting cardinal" is consistent, the conjecture is FALSE. Exacting cardinals are consistent relative to rank-into-rank axioms (between I3 and I2), but an extendible BELOW an exacting cardinal has only been obtained from choiceless large cardinals. Hence a proof of the conjecture must in particular prove in ZFC that there is no exacting cardinal above an extendible. (2) The HOD Hypothesis is not provable in ZFC alone: Ben-Neria and Hayut gave models with many omega-strongly measurable cardinals, and a 2026 preprint of Blue-Larson-Sargsyan reports a model where every regular cardinal is omega-strongly measurable in HOD (no extendible there). So the extendible must be used essentially. (3) The conjecture is a Sigma^0_1 statement (existence of a ZFC proof), so it is forcing-absolute and, if true, provable.`

const RULES = `RULES OF ENGAGEMENT. Today's date is ${TODAY}. The user asked: "Can you attempt to prove the Ultimate-L Conjecture". This is one of the central open problems of set theory; Woodin and others have worked on it for over fifteen years. A FALSE CLAIM OF PROOF IS THE WORST POSSIBLE OUTCOME. Your prior must be that any apparent complete proof you produce contains an error: before reporting, attack your own argument and locate the error. An honest, exact account of where the argument stops is a successful result.
- Do real mathematics: write actual arguments, not descriptions of arguments. Every step must be labelled exactly one of: "known" (a published theorem; give author/paper; say if you are citing from memory), "proved_here" (you give a complete argument in the justification field that a referee can check line by line), or "gap" (you cannot prove it; state it as a precise mathematical statement).
- Never label something "proved_here" on the strength of a sketch, an analogy with smaller large cardinals, or "by standard arguments" unless the standard argument is one you can name and it really applies at this level.
- Identify the FIRST gap as a precise statement, say why it is hard (what specifically fails if you try the obvious argument), and make at least three genuinely different attempts to close it or to prove a weaker but non-trivial version; report honestly how each attempt ends.
- Under "salvage", list any statements you actually proved in full that are correct and non-trivial (even if already known), stated precisely with their hypotheses.
- Web: arxiv.org and plato.stanford.edu cannot be fetched from this environment; web search is available but scarce (load WebSearch via ToolSearch "select:WebSearch" if deferred) - use at most 6 searches, only to pin down exact statements of results you rely on. Do not write any files. Do not put anything about the user in a search query.`

const ROUTES = [
  {
    key: 'hod-route',
    prompt: `YOUR ROUTE: THE HOD ROUTE (attack the necessary condition first).
The conjecture implies that ZFC + "delta is extendible" proves side (a) of the HOD Dichotomy. Attack that directly, then see how far HOD itself could serve as N.
1. Try to prove in ZFC: if delta is extendible then some regular kappa >= delta is NOT omega-strongly measurable in HOD; i.e. for every lambda < kappa with (2^lambda)^HOD < kappa there is an ordinal-definable partition of S^kappa_omega into lambda stationary sets. Work concretely. Candidate tools to actually try and push to the point of failure: Solovay's splitting theorem and exactly where ordinal definability of the partition is lost; club-guessing sequences (Shelah) and whether an OD club-guessing sequence or OD ladder system exists; reflection of stationary sets and of the statement itself via extendibility embeddings j: V_alpha -> V_beta (what does j do to HOD^{V_alpha}?); Vopenka's theorem (every set is generic over HOD) and the kappa-cc / covering consequences; Woodin's proof of the dichotomy (the role of the omega-club filter restricted to HOD being a HOD-ultrafilter on side (b)); Goldberg's strongly-compact version; the measurability in HOD of all regular kappa >= delta on side (b), and whether that can be turned into a contradiction with extendibility (e.g. via a nontrivial embedding of HOD, Kunen-type inconsistency arguments in HOD, or counting arguments on (2^lambda)^HOD).
2. Check your reasoning against the constraints: your argument must fail if "extendible" is dropped (models with all regular cardinals omega-strongly measurable in HOD are reported), and it must refute an exacting cardinal above delta. If your argument does not visibly use something that fails in those situations, it is wrong - find where.
3. Then: assuming side (a), what is known and what is missing for HOD (or a definable inner model of it) to satisfy V = Ultimate-L? State precisely which clause fails to follow and why (e.g. HOD of a forcing extension can be made to fail CH/GCH by coding - does that already show HOD need not satisfy the axiom even on side (a), so that N must be a proper inner model of HOD?). Prove what you can.`,
  },
  {
    key: 'inner-model-route',
    prompt: `YOUR ROUTE: THE INNER MODEL ROUTE (construct N).
Attempt the direct construction: assume delta extendible and try to define N by a background-certified extender-sequence (or strategic-extender / mouse-pair) construction and verify the four obligations: (O1) the construction does not break down (iterability of the levels, so that cores exist and the construction converges); (O2) N is a weak extender model for the supercompactness of delta (enough of V's supercompactness measures on P_delta(gamma) are absorbed: N cap P_delta(gamma) in U and U cap N in N); (O3) N is contained in HOD and is suitably definable (canonicity: independence from the choices made, normally via comparison); (O4) N satisfies V = Ultimate-L (the Sigma_2 reflection into HOD^{L(A,R)} cap V_Theta for universally Baire A, normally via an analysis identifying N's initial segments with direct limits of hod-mouse-like structures).
For each obligation: state the precise lemma needed, say whether it is known (and at what large cardinal level and under which hypotheses, citing e.g. Mitchell-Steel, Neeman, Neeman-Steel plus-one premice, Steel's comparison of mouse pairs, Sargsyan's hod mice, Woodin's Suitable Extender Models I/II and "In search of Ultimate-L"), and then actually attempt the first one that is open. In particular: (i) write down exactly what iterability statement is needed for long-extender (supercompact-level) premice built from background extenders in V, try to prove it by the standard realizability/copying argument, and exhibit exactly where the argument that works below a Woodin limit of Woodins (or for short extenders under UBH) fails: is it uniqueness of branches, moving phalanxes, the failure of the standard lifting when extenders overlap, long extenders and the "protomouse" / Jensen-Schindler-Zeman-type anomalies, or something else? (ii) Explain Woodin's observation (universality plus the fact that a weak extender model for a supercompact cannot be iterated in the old sense) that the traditional comparison-by-iteration framework must change at this level, and what replaces it. (iii) Examine whether extendibility of delta gives any leverage that plain supercompactness does not (e.g. reflecting the construction between V_alpha's via j: V_alpha -> V_beta to get definability or agreement between local constructions), and try to turn that into a proof of O3 from O1-O2 or of some weaker non-trivial statement. Be exact about what you prove.`,
  },
  {
    key: 'exacting-barrier-route',
    prompt: `YOUR ROUTE: THE BARRIER ROUTE (the sharpest concrete necessary condition, attacked in both directions).
A proof of the Ultimate-L Conjecture must yield: ZFC proves there is no exacting cardinal above an extendible cardinal. Conversely, a proof that ZFC + "an extendible below an exacting cardinal" is consistent (relative to large cardinals compatible with choice) refutes the conjecture. This is a concrete ZFC question; attack it from both sides.
Definition to use (Aguilera-Bagaria-Luecke; re-check): a cardinal lambda is EXACTING if for some (equivalently all?) zeta > lambda there is X elementary in V_zeta with V_lambda cup {lambda} contained in X and an elementary embedding j: X -> V_zeta with j(lambda) = lambda and j restricted to lambda not the identity. Slide formulation: for all alpha < lambda < beta there is an elementary j from an elementary submodel X of V_beta (containing V_lambda cup {lambda}) into V_beta with alpha < crit(j) < lambda and j(lambda) = lambda. Pin the definition down first and note any uncertainty.
1. Reprove, in full, the two facts the barrier rests on, or locate exactly what you cannot reprove: (F1) an exacting cardinal implies V is not HOD (indeed that some set is not ordinal definable from parameters in V_lambda?); (F2) if delta < lambda with delta extendible and lambda exacting then side (b) of the HOD Dichotomy holds. A referee will check these line by line.
2. Direction A (toward the conjecture): try to derive a contradiction in ZFC from "delta extendible < lambda exacting". Tools to actually try: Kunen-inconsistency-style arguments applied to j: X -> V_zeta using the extendible to reflect or to get closure of X; the Dichotomy (on side (b) every regular kappa >= delta is measurable in HOD - combine with j acting on HOD cap X); Woodin's and Goldberg's results that under the HOD Hypothesis there is no nontrivial j: HOD -> HOD (does exactness give such a j outright, or only on a submodel?); Usuba's theorem (an extendible implies the mantle is a ground) and whether exacting cardinals survive in or are excluded from the mantle; the reported Blue-Goldberg result that "cover exacting" cardinals cannot exist above an extendible - work out which extra covering property makes that argument go and why plain exactness escapes it.
3. Direction B (against the conjecture): try to build, from large cardinals consistent with ZFC (I0, I1, I2, rank-Berkeley-like hypotheses restricted to choice-compatible forms), a model with an extendible below an exacting cardinal. The known ZFC models of exacting cardinals (from I3-I2 strength) have no extendible below lambda: explain exactly why (e.g. cofinality/closure of lambda, lambda being a limit of critical points, what an extendible below lambda would do to the embedding), and whether forcing or inner-model arguments could add an extendible below while preserving exactness; why does the choiceless route (ZF with a suitable cardinal, then forcing choice) succeed where ZFC hypotheses do not?
4. Conclude with a calibrated judgement, with reasons, of which direction the evidence favours, and state the cleanest open lemma on each side.`,
  },
]

const ATTEMPT_SCHEMA = {
  type: 'object',
  properties: {
    claimed_status: { type: 'string', enum: ['complete_proof', 'partial_progress', 'no_progress'] },
    target_statement: { type: 'string' },
    steps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          statement: { type: 'string' },
          status: { type: 'string', enum: ['known', 'proved_here', 'gap'] },
          justification: { type: 'string' },
        },
        required: ['id', 'statement', 'status', 'justification'],
      },
    },
    first_gap: { type: 'string' },
    why_gap_is_hard: { type: 'string' },
    attempts_on_gap: {
      type: 'array',
      items: {
        type: 'object',
        properties: { idea: { type: 'string' }, outcome: { type: 'string' } },
        required: ['idea', 'outcome'],
      },
    },
    salvage: { type: 'array', items: { type: 'string' } },
    judgement: { type: 'string' },
  },
  required: ['claimed_status', 'target_statement', 'steps', 'first_gap', 'why_gap_is_hard', 'attempts_on_gap', 'salvage'],
}

const REFEREE_SCHEMA = {
  type: 'object',
  properties: {
    step_verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          verdict: { type: 'string', enum: ['sound', 'flawed', 'misstated', 'unverifiable'] },
          note: { type: 'string' },
        },
        required: ['id', 'verdict', 'note'],
      },
    },
    is_complete_proof: { type: 'boolean' },
    gap_diagnosis_correct: { type: 'boolean' },
    gap_notes: { type: 'string' },
    salvage_verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          verdict: { type: 'string', enum: ['correct_and_known', 'correct_possibly_new', 'wrong', 'unverifiable'] },
          note: { type: 'string' },
        },
        required: ['claim', 'verdict', 'note'],
      },
    },
    overall: { type: 'string' },
  },
  required: ['step_verdicts', 'is_complete_proof', 'gap_diagnosis_correct', 'gap_notes', 'salvage_verdicts', 'overall'],
}

const results = await pipeline(
  ROUTES,
  route =>
    agent(`${RULES}\n\n${BACKGROUND}\n\n${route.prompt}`, {
      label: `attempt:${route.key}`,
      phase: 'Attempt',
      schema: ATTEMPT_SCHEMA,
    }),
  (attempt, route) => {
    if (!attempt) return null
    return agent(
      `You are a hostile but fair referee, an expert in inner model theory, large cardinals and HOD. Today's date is ${TODAY}. Below is a proof ATTEMPT on (part of) Woodin's Ultimate-L Conjecture along the "${route.key}" route, followed by the background the author was given. The conjecture is a famous open problem, so the prior probability that this attempt contains a complete correct proof is essentially zero; your job is to find every error. Check: (1) every step labelled "proved_here" line by line - is the argument actually complete and correct? Name the exact line that fails if not. (2) every step labelled "known" - is the theorem real, correctly attributed, and correctly STATED with the right hypotheses (say when you are relying on memory; mark "unverifiable" rather than "sound" if you cannot vouch for it)? (3) is the stated first gap really the first gap, is it stated precisely, and is the explanation of why it is hard accurate? (4) each "salvage" claim: correct and already known, correct and possibly new, wrong, or unverifiable. Apply the sanity constraints: a correct argument for the HOD Hypothesis from an extendible must break down without the extendible and must refute an exacting cardinal above an extendible; a correct construction of N must explain where iterability comes from. Set is_complete_proof to true only if you would stake your reputation on it. In "overall", say in 150-300 words what, if anything, of mathematical value survives. Web search is scarce (at most 4 searches; arxiv.org cannot be fetched). Do not write any files.\n\nATTEMPT (JSON):\n${JSON.stringify(attempt)}\n\nBACKGROUND GIVEN TO THE AUTHOR:\n${BACKGROUND}`,
      { label: `referee:${route.key}`, phase: 'Referee', schema: REFEREE_SCHEMA },
    ).then(referee => ({ route: route.key, attempt, referee }))
  },
)

const done = results.filter(Boolean)
if (done.length < ROUTES.length) {
  log(`Only ${done.length}/${ROUTES.length} routes completed attempt+referee.`)
}
return { routesCompleted: done.map(d => d.route), results: done }
