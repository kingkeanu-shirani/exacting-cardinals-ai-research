export const meta = {
  name: 'continuum-hypothesis-status',
  description: 'Research and adversarially verify the mathematical status of the continuum hypothesis and the programs to settle it',
  phases: [
    { title: 'Research', detail: 'four independent lenses on CH, each sourcing exact theorem statements' },
    { title: 'Verify', detail: 'one adversarial fact-checker per research report' },
    { title: 'Critique', detail: 'completeness critic over all verified reports' },
  ],
}

const TODAY = '2026-11-28'

const PREAMBLE = `You are a research mathematician specialising in set theory and its philosophy. The user asked: "Resolve the continuum hypothesis." We are assembling a rigorous, precisely sourced account of what is and is not provable about CH (2^aleph_0 = aleph_1) and of the leading programs to settle it. Today's date is ${TODAY}.

Method: confirm exact theorem statements, hypotheses, attributions, years and venues against authoritative sources (journal pages, arXiv, Stanford Encyclopedia of Philosophy, Jech's "Set Theory", Kunen, Kanamori's "The Higher Infinite", survey papers by the authors themselves). Use web search and page fetching if you have them (load WebSearch via ToolSearch "select:WebSearch" if it is deferred; a "web-fetch" agent type may exist for reading pages). If web access is unavailable or a fact cannot be confirmed, proceed from your own knowledge and mark that claim's confidence as "medium" or "low" rather than guessing confidently. Precision matters more than volume: state hypotheses exactly (e.g. which large cardinals, which consistency assumptions), and never blur "consistent with" and "implies". Do not write any files. Do not include anything about the user in any search query.

Return 12-25 atomic claims with stable ids (prefix given below), plus a summary, recent developments (2022-${TODAY.slice(0, 4)}) and open problems.`

const LENSES = [
  {
    key: 'independence',
    prefix: 'IND',
    prompt: `Your lens: INDEPENDENCE AND WHAT ZFC ALREADY PROVES.
Cover, with exact statements:
- Cantor's formulation; Hilbert's first problem (1900).
- Goedel 1938/1940: Con(ZF) implies Con(ZFC+GCH) via the constructible universe L.
- Cohen 1963/64: Con(ZF) implies Con(ZFC + not-CH) via forcing. Hence CH is independent of ZFC (if ZFC is consistent).
- What ZFC does constrain: Koenig's theorem cf(2^aleph_0) > aleph_0; Solovay's result that 2^aleph_0 can be any cardinal of uncountable cofinality; Easton's theorem for regular cardinals; contrast with Shelah's pcf bound at singulars (2^{aleph_omega} < aleph_{omega_4} when aleph_omega is strong limit).
- Levy-Solovay 1967: small forcing preserves large cardinals, so standard large cardinal axioms cannot decide CH.
- "Definable CH": perfect set property for closed (Cantor-Bendixson), Borel (Alexandroff, Hausdorff 1916), analytic (Suslin 1917) sets; in L there is an uncountable co-analytic set without a perfect subset; under projective determinacy / large cardinals all projective sets have the perfect set property; so no "simply definable" counterexample to CH can exist under large cardinals.
- CH as a Sigma^2_1 statement and Woodin's Sigma^2_1 absoluteness theorem (exact hypotheses: proper class of measurable Woodin cardinals plus CH).
- Second-order ZFC: Zermelo quasi-categoricity and Kreisel's observation that CH is semantically determined in full second-order logic, and why that does not tell us which way.
- Sierpinski: GCH implies AC (in ZF). Status of CH-like statements in ZF without choice (e.g. under AD every set of reals is countable or has a perfect subset, yet aleph_1 and 2^aleph_0 are incomparable).
- Formal verification: the Flypitch project (Han and van Doorn, Lean) and Isabelle/ZF formalisations of the independence of CH.`,
  },
  {
    key: 'against-ch',
    prefix: 'NEG',
    prompt: `Your lens: THE CASE THAT CH IS FALSE (and specifically that 2^aleph_0 = aleph_2).
Cover, with exact statements:
- Goedel's 1947/1964 "What is Cantor's continuum problem?", his conjecture that the continuum is aleph_2, and his unpublished 1970 argument and why it failed.
- Martin's Axiom (Martin-Solovay 1970) and its relation to not-CH; the Proper Forcing Axiom (Baumgartner; consistency from a supercompact); Martin's Maximum (Foreman-Magidor-Shelah 1988) implies 2^aleph_0 = aleph_2; Todorcevic's and Velickovic's proofs that PFA implies 2^aleph_0 = aleph_2; Moore's Mapping Reflection Principle; bounded forcing axioms (BPFA/BMM) and the continuum.
- Woodin's P_max and axiom (*): exact formulation, that (*) implies 2^aleph_0 = aleph_2, and Woodin's circa-2001 argument against CH via Omega-logic (Notices AMS 2001), including what it was conditional on (the Omega Conjecture).
- Aspero-Schindler, "Martin's Maximum++ implies Woodin's axiom (*)", Annals of Mathematics 2021: exact statement and why it was seen as unifying the two main routes to aleph_2.
- Viale's generic absoluteness results for strong forcing axioms (MM+++), and related Aspero-Viale / Viale-Venturi work.
- Freiling's axiom of symmetry (1986) and its equivalence to not-CH; why it is generally not considered decisive.
- Real-valued measurable cardinals (Banach, Ulam, Solovay) making the continuum very large; Cichon's maximum (Goldstern-Kellner-Shelah, Annals 2019, and the later version without large cardinals) as evidence about the richness of the continuum when CH fails.
- Known tensions: forcing axioms vs. other maximality principles; models where the continuum is aleph_3 or larger with strong principles; whether there is any analogous canonical theory giving aleph_3.
- Developments 2022-${TODAY.slice(0, 4)} on (*), MM++, generic absoluteness, and what Woodin and Schindler currently say.`,
  },
  {
    key: 'for-ch',
    prefix: 'POS',
    prompt: `Your lens: THE CASE THAT CH IS TRUE.
Cover, with exact statements:
- The inner model program: canonical inner models for large cardinals (L, L[U], Mitchell-Steel extender models), what they satisfy (GCH, fine structure), and how far the program reaches as of ${TODAY.slice(0, 4)}.
- Woodin's change of view (circa 2010) and the Ultimate-L program: the HOD Dichotomy theorem, the HOD Conjecture, the axiom "V = Ultimate-L" (exact formulation), the Ultimate-L Conjecture (exact formulation: for an extendible delta there is a weak extender model N for the supercompactness of delta with N contained in HOD and N satisfying V = Ultimate-L), and the theorem that V = Ultimate-L implies CH (and what it implies about GCH, the Omega Conjecture, and V = HOD). Key references: "Suitable extender models I/II", "In search of Ultimate-L" (Bulletin of Symbolic Logic 2017), "The weak Ultimate L conjecture".
- Why the Ultimate-L conjecture, if proved, would be regarded as evidence for CH; and precisely what is still unproved.
- Goldberg's Ultrapower Axiom: UA plus a supercompact implies GCH above the supercompact; Goldberg's results on the HOD dichotomy from strongly compact cardinals; relation to the Ultimate-L program.
- The Sigma^2_1 absoluteness argument for CH (Woodin): under large cardinals CH "settles" all Sigma^2_1 questions modulo forcing; Koellner's discussion of this in the SEP entry "The Continuum Hypothesis".
- The incompatibility between V = Ultimate-L and forcing axioms / axiom (*), and attempts to compare the two foundations (e.g. Woodin's remarks on (*) in the context of Ultimate-L; any results on (*)-style axioms holding in inner models or about "strong (*)" failing).
- Other pro-CH considerations: Foreman's generic large cardinals (which can decide CH in either direction - state precisely), CH as the "simplest" value, usefulness of CH in analysis/topology/operator algebras (e.g. automorphisms of the Calkin algebra: CH gives outer automorphisms (Phillips-Weaver), OCA/forcing axioms give only inner (Farah)).
- Developments 2022-${TODAY.slice(0, 4)}: any progress toward or against the Ultimate-L Conjecture or HOD Conjecture, recent Woodin/Goldberg/Schlutzenberg/Steel/Sargsyan results that bear on it.`,
  },
  {
    key: 'pluralism-and-recent',
    prefix: 'PHI',
    prompt: `Your lens: PHILOSOPHY, PLURALISM, AND A SWEEP FOR RECENT CLAIMED RESOLUTIONS.
Part A - positions on whether CH even has a determinate truth value, with exact references:
- Hamkins, "The set-theoretic multiverse" (Review of Symbolic Logic 2012) and "Is the dream solution of the continuum hypothesis attainable?" (Notre Dame J. Formal Logic 2015): the claim that CH is already "settled" by our knowledge of how it behaves across the multiverse, and the dream-solution argument.
- Feferman, "Is the Continuum Hypothesis a definite mathematical problem?" (EFI project, 2011) and his semi-constructive-systems result on indefiniteness; Koellner's reply.
- Koellner's SEP article "The Continuum Hypothesis" and "Large Cardinals and Determinacy".
- Steel's "Goedel's program" and the generic multiverse; Woodin's "The continuum hypothesis, the generic-multiverse of sets, and the Omega conjecture"; Maddy ("Believing the Axioms", naturalism, "Defending the Axioms"); Magidor, "Some set theories are more equal"; Shelah, "Logical dreams"; S.-D. Friedman's Hyperuniverse Program; Cohen's own later view; Goedel's platonism.
- The universism vs. multiversism debate and what would count as a "resolution" under each (new axiom with intrinsic/extrinsic justification vs. classification of possibilities).
Part B - other foundations: CH in constructive/intuitionistic set theory, in topos theory (Lawvere-Tierney / Cohen topos), in homotopy type theory, and in finitely-axiomatised or predicative settings; whether CH matters to "ordinary" mathematics (Whitehead problem, Kaplansky's conjecture, Calkin algebra automorphisms, Suslin-type problems where relevant).
Part C - recent sweep (2023 through ${TODAY}): search arXiv, journal sites, Quanta/news and set-theory blogs for (i) any claimed proof, disproof, or "resolution" of CH, (ii) any major new theorem bearing on CH (Ultimate-L conjecture, HOD conjecture, MM++/(*), generic absoluteness), (iii) notable surveys or position pieces. For each item say plainly whether it is an accepted result by recognised set theorists, a preprint under review, or a fringe/unrefereed claim. If you find no credible claimed resolution, say so explicitly and describe what you searched.`,
  },
]

const RESEARCH_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    claims: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          statement: { type: 'string' },
          attribution: { type: 'string' },
          year: { type: 'string' },
          source: { type: 'string' },
          confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['id', 'statement', 'attribution', 'confidence'],
      },
    },
    recent_developments: { type: 'array', items: { type: 'string' } },
    open_problems: { type: 'array', items: { type: 'string' } },
  },
  required: ['summary', 'claims'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          status: { type: 'string', enum: ['confirmed', 'corrected', 'refuted', 'unverifiable'] },
          corrected_statement: { type: 'string' },
          evidence: { type: 'string' },
        },
        required: ['id', 'status', 'evidence'],
      },
    },
    missed_errors_or_omissions: { type: 'array', items: { type: 'string' } },
  },
  required: ['verdicts'],
}

const CRITIC_SCHEMA = {
  type: 'object',
  properties: {
    remaining_errors: { type: 'array', items: { type: 'string' } },
    contradictions: { type: 'array', items: { type: 'string' } },
    missing: { type: 'array', items: { type: 'string' } },
    bottom_line: { type: 'string' },
  },
  required: ['remaining_errors', 'missing', 'bottom_line'],
}

const results = await pipeline(
  LENSES,
  lens =>
    agent(`${PREAMBLE}\n\nClaim id prefix: ${lens.prefix}-1, ${lens.prefix}-2, ...\n\n${lens.prompt}`, {
      label: `research:${lens.key}`,
      phase: 'Research',
      schema: RESEARCH_SCHEMA,
    }),
  (report, lens) => {
    if (!report) return null
    return agent(
      `You are an adversarial fact-checker with expert knowledge of set theory. Today's date is ${TODAY}. Below is a research report (JSON) on one aspect of the continuum hypothesis ("${lens.key}"). Your job is to find what is WRONG with it. For EVERY claim, independently check the exact mathematical statement (hypotheses, direction of implication, "consistent with" vs "implies", which large cardinals), the attribution, the year and the venue. Use web search / page fetching against authoritative sources if available (load WebSearch via ToolSearch "select:WebSearch" if deferred); otherwise rely on your own expert knowledge and say so in the evidence field. Verdict per claim: "confirmed" (you positively verified it), "corrected" (substantially right but needs the fix you give in corrected_statement), "refuted" (false or seriously misleading; give the right statement in corrected_statement), or "unverifiable" (cannot confirm - default to this rather than confirming on plausibility). Be especially suspicious of: recent-development items and anything dated 2022 or later, exact large-cardinal hypotheses, misattributed theorems, overstated claims about what Woodin's Ultimate-L program or the Aspero-Schindler theorem establishes, and any suggestion that CH has been proved or refuted. Also list important errors of omission or framing in missed_errors_or_omissions. Do not write any files.\n\nREPORT:\n${JSON.stringify(report)}`,
      { label: `verify:${lens.key}`, phase: 'Verify', schema: VERIFY_SCHEMA },
    ).then(verification => ({ lens: lens.key, report, verification }))
  },
)

const done = results.filter(Boolean)
if (done.length < LENSES.length) {
  log(`Only ${done.length}/${LENSES.length} lenses completed research+verification; critic will see partial coverage.`)
}

phase('Critique')
const critic = await agent(
  `You are a senior set theorist acting as completeness critic. Today's date is ${TODAY}. The user asked: "Resolve the continuum hypothesis." Below are ${done.length} research reports, each with an adversarial verification pass (JSON). Tasks: (1) list any errors that survive verification or were introduced by the verifiers (remaining_errors); (2) list contradictions between reports (contradictions); (3) list what is missing for a complete and honest answer - a viewpoint not represented, a key theorem not stated, a claim nobody verified (missing); (4) write the most defensible bottom line (bottom_line, 150-300 words): what can truthfully be said to "resolve" CH - what is theorem, what is conjecture, what is philosophical choice - without overclaiming for any camp. You may use web search to check specific points. Do not write any files.\n\nMATERIAL:\n${JSON.stringify(done)}`,
  { label: 'completeness-critic', phase: 'Critique', schema: CRITIC_SCHEMA },
)

return { lensesCompleted: done.map(d => d.lens), results: done, critic }
