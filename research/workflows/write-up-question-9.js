export const meta = {
  name: 'write-up-question-9',
  description: 'Write a self-contained note proving the refereed answer to Lücke–Poveda Question 9, then check the note line by line against the sources',
  phases: [
    { title: 'Write', detail: 'one writer produces the note from the attempt, the two referee reports and the paper' },
    { title: 'Check', detail: 'one hostile checker verifies the note against the sources and fixes what it can' },
  ],
}

const BASE = '/tmp/claude-0/-home-user-hi/dfbd3369-c8ab-51ec-a4a7-cb9d8d8d998c/scratchpad'
const NOTE = '/home/user/hi/research/question-9-answer.md'

const SOURCES = `FILES
- The attempt (JSON; Theorem A is steps A0–A9, each with a full justification): /home/user/hi/research/results/wave2/attack_merimovich-zfc-model.json
- Referee report, proof lens (JSON; read step_verdicts notes and the numbered repairs in 'overall'): /home/user/hi/research/results/wave2/referee-proof_merimovich-zfc-model.json
- Referee report, literature lens (JSON; it recommends a shorter presentation and lists repairs in 'overall'): /home/user/hi/research/results/wave2/referee-lit_merimovich-zfc-model.json
- Lücke–Poveda, The effects of forcing on exacting and ultraexacting cardinals (arXiv:2609.32338), called LP below: text ${BASE}/papers/2609.32338.txt (some displayed formulas are elided as an empty pair of dollar signs); HTML original with every formula in alttext attributes: ${BASE}/papers/2609.32338/paper.html (large: Grep with context); a text copy made from the PDF: ${BASE}/txt/forcing_exacting.txt. Relevant: Theorem 1.9, Question 9 and Section 7, Section 2.7, Definitions 2.14–2.15, Propositions 2.16–2.18, Theorem 2.19, Corollaries 2.20–2.21, Lemma 2.6, Theorem 6.6, Theorem 6.7, Proposition 6.8.
- Aguilera–Bagaria–Goldberg–Lücke, Large cardinals beyond HOD (arXiv:2509.10254): ${BASE}/papers/2509.10254.txt (Theorem 3.1, Theorem 3.4, Definition 3.5).
- Gitik–Merimovich: ${BASE}/Q7_route/gm_hod.txt ; Merimovich, Prikry on extenders, revisited: ${BASE}/Q7_route/mer_revisited.txt (background only).`

const WRITE = `You are a set theorist writing a short research note for two experts, Philipp Lücke and Alejandro Poveda, whose paper poses the question the note answers. Two independent AI referees have checked the argument and found it correct, with a list of repairs. Your job is to write the note so that an expert can verify it quickly. A wrong or overclaiming note sent to the authors is the worst outcome: if while writing you find a step you cannot fully justify from the files, do not paper over it; mark it clearly in the note and report it.

${SOURCES}

WHAT TO WRITE. A self-contained note in Markdown at ${NOTE} (create or overwrite that one file; write nothing else in the repository). Mathematics in plain text with Unicode symbols, no LaTeX. Use the notation of LP wherever possible and cite their numbered results exactly. Structure:
1. Title; one paragraph of status: the argument was produced by an AI research agent and checked by two independent AI referee agents; no human expert has checked it; list precisely which cited results were not re-verified (the referee reports say which: Kafkoulis, Friedman's theorem and the details of LP Lemma 2.6, Gitik's handbook chapter for the Mathias criterion).
2. Statement. The theorem under the hypothesis of LP Theorem 6.6 (state that hypothesis exactly, recovering it from the paper), and the corollary from a bare I2 embedding obtained exactly as LP obtain Theorem 1.9. Say that this answers LP Question 9 (quote the question), by a route different from the Merimovich-poset route they suggest, and make no claim about Merimovich's poset.
3. Setup: the objects from LP Section 6 that are used (M̄, x⃗, the symmetric model N, P = P(λ)^N, μ̄), with the facts about them that are needed and where each comes from.
4. The proof, in the short form recommended by the literature referee, with every step proved or precisely cited: (a) N satisfies DC_λ, or directly: the poset Q of injections from ordinals below (λ⁺)^N into P(λ)^N, ordered by end-extension, adds no λ-sequences over N; give the self-contained proof (the attempt's A1 homogeneity lemma and A4 distributivity argument, written out completely with the referees' repairs), and mention the alternative via DC_{<λ} in N plus the theorem that DC_{<λ} implies DC_λ for singular λ; (b) Q is ordinal definable and cone homogeneous in N; (c) N[H] satisfies ZFC and 2^λ = λ⁺; (d) λ is exacting in N[H] (LP Proposition 2.18 and ABGL Theorem 3.4 with Definition 3.5; say exactly which form of the criterion is used); (e) HOD of N[H] and the statement that λ⁺ is extendible in HOD_x for every x ⊆ λ (homogeneity for the upper bound, the coding axiom CCA in LP's exact form for the lower bound, Lévy–Solovay for extendibles); (f) where genericity of H is used and the remark that an N-generic H exists already in V, only if you can prove it completely from the referees' sketches; otherwise state it as a remark with its status.
5. Remarks: the small slip in LP footnote 12 and why it is harmless, stated politely and briefly; credit: the device is LP's own (Proposition 2.18, Proposition 6.8, Section 4) and the homogeneity argument is standard for supercompact Prikry forcing (Kafkoulis; Gitik–Merimovich); say plainly that the authors may already know the result.
Apply every repair listed by both referees. Do not include the attempt's material on Merimovich's poset (its steps C3, C4, its 'next lemmas'), nor Lemma E / Obstruction D, nor Theorem B (already sent to the authors separately).

Length: as long as the proofs need (roughly 1500–3500 words). No filler, no summary of the experiment, no praise. When done, re-read the note once against the attempt and the referee repairs.

RETURN: the path of the note, a list of the repairs you applied, and a list of every step you could not fully justify (empty if none).`

const WRITE_SCHEMA = { type: 'object', required: ['note_path', 'repairs_applied', 'unjustified_steps', 'summary'], properties: {
  note_path: { type: 'string' }, repairs_applied: { type: 'array', items: { type: 'string' } },
  unjustified_steps: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' } } }

const CHECK = `You are a hostile but fair referee in set theory. A note at ${NOTE} claims a positive answer to Question 9 of Lücke–Poveda (arXiv:2609.32338) and is about to be offered to that paper's authors. Find every error, gap, overclaim, wrong citation or wrong quotation in it. Redo every proof in the note line by line; check every cited statement against the sources (theorem numbers, hypotheses, the exact form of CCA, the exact statement of Question 9 and of Theorems 1.9 and 6.6); check that nothing is claimed about Merimovich's poset; check that the status paragraph is accurate.

${SOURCES}

Then FIX the note in place for every problem that you can repair with certainty (wrong numbering, imprecise hypotheses, missing one-line justifications, overclaims to be weakened). Do not weaken correct statements and do not rewrite for style. If a mathematical gap remains that you cannot close, insert a clearly marked note at that point saying exactly what is missing. Write nothing else in the repository.

RETURN: your verdict on the final state of the note, the list of changes you made, any remaining gaps, and whether you would sign off on offering this note to the authors as a claimed answer that still needs a human expert's check.`

const CHECK_SCHEMA = { type: 'object', required: ['verdict', 'changes_made', 'remaining_gaps', 'sign_off', 'summary'], properties: {
  verdict: { type: 'string', enum: ['correct', 'correct_after_my_fixes', 'has_remaining_gaps', 'wrong'] },
  changes_made: { type: 'array', items: { type: 'string' } },
  remaining_gaps: { type: 'array', items: { type: 'string' } },
  sign_off: { type: 'boolean' }, summary: { type: 'string' } } }

phase('Write')
const written = await agent(WRITE, { label: 'write:question-9-note', phase: 'Write', schema: WRITE_SCHEMA, effort: 'xhigh' })
if (!written) return { error: 'writer failed' }
phase('Check')
const checked = await agent(CHECK, { label: 'check:question-9-note', phase: 'Check', schema: CHECK_SCHEMA, effort: 'xhigh' })
return { written, checked }
