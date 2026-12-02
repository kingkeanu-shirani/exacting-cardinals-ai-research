# Research log: exacting cardinals above an extendible, and iterability at a supercompact

Saved 2026-12-02, 03:10 UTC. A second resume on 2 December ran from about 01:20 UTC until the weekly usage limit of the model running the agents was reached at about 03:00 UTC. The remaining runs were then stopped and, at the user's request, nothing further was started. Four attacks finished (finding 9). The half-finished attacks listed under "Unfinished when stopped" keep their progress notes in `notes-in-progress/`.

## Bottom line

- **Neither target was proved or refuted.**
  - Target B was a ZFC refutation of an exacting cardinal above an extendible.
  - Target A was an iterability theorem at the level of a supercompact.
- **What survived:** correct partial results, two corrections to how the targets should be stated, a ZFC answer to two open questions from a September 2026 paper (finding 1, emailed to the authors), and a positive answer to a third (finding 2, written up in full). Finding 9 lists newer results from 2 December that have had one referee check or none.
- **How results were checked.** Each result was checked by independent referee agents: one redoing each proof line by line, one checking the literature and trying to build counterexamples. The status line of each finding says exactly how it was checked. No human expert has checked any of it.
- **To continue:** see "How to continue" at the end.

## Notable findings, most significant first

### 1. Small forcing cannot create exacting cardinals (ZFC)

**Status:** checked after the stop by two independent referee agents (one redoing the proof and testing counter-models, one checking the exact statements in the paper and the literature). Both found it correct and safe to send to the authors, asking only for clearer exposition and correct attribution. No human expert has checked it. Source: `results/wave2/attack_merimovich-zfc-model.json`, Lemma C and Theorem B; reports in `results/verification-small-forcing/`; email draft in `email-draft-luecke-poveda.md`.

This claims to answer Lücke–Poveda (arXiv:2609.32338) Question 5 negatively, and with their Theorem 1.6 also their Question 3 for exacting and ultraexacting cardinals. They had proved this only under the Weak HOD Conjecture (their Theorem 1.7).

- **Lemma C (ZFC).** Let λ be exacting and W an inner model definable from a parameter p ∈ V_λ. Then cf^W(λ) is ω or λ.
  - Suppose instead ρ = cf^W(λ) is uncountable and below λ.
  - Take an exacting pair (X, j) with crit(j) > rank(p). Then ρ is definable from λ and p, so j fixes ρ. Hence ρ < crit(j), since j has no fixed points in [crit j, λ).
  - Pick c ∈ X ∩ W normal and cofinal, c: ρ → λ. Then j(c) ∈ W is also normal and cofinal, and j(c)(ξ) = j(c(ξ)) for ξ < ρ.
  - In W, ρ is regular and uncountable, so c and j(c) agree on a club. Any agreement point at or above crit(j) is a fixed point of j in [crit j, λ), a contradiction.
- **Theorem B (ZFC).** If P ∈ H(λ) and λ is exacting in V[g], then cf^V(λ) = ω.
  - The ground V is definable in V[g] from P(|P|⁺)^V, a parameter in V_λ (ground-model definability: Laver; Woodin).
  - λ is singular in V, since small forcing preserves regularity.
  - Lemma C in V[g] with W = V gives cf^V(λ) = ω.
- **Consequence.** With Lücke–Poveda Theorem 1.6(a), small forcing neither creates nor destroys exacting (or ultraexacting) cardinals. Their Lévy–Solovay theorem (Theorem 1.7) then holds outright, without the Weak HOD Conjecture.
- **Attribution.** Non-destruction (small forcing preserves exacting cardinals) is Lücke–Poveda's own Lemma 2.11; only non-creation is new. The argument adapts Aguilera–Bagaria–Lücke Theorem 2.10, and Lücke–Poveda use the same ground-model definability fact in their proof of Theorem 1.6.
- **Caveats.** It still needs a human expert's check. It does not bear on Target B, on Lücke–Poveda Theorem 1.4, or on their Questions 1 and 2.

### 2. Lücke–Poveda Question 9, answered positively

**Status:** checked by two independent referee agents, each asked to break it. Both redid every step, found no error, and would sign off on sending it to the authors after expository repairs; both rated it real progress, at the low end. No human expert has checked it. Source: `results/wave2/attack_merimovich-zfc-model.json`, Theorem A; reports `referee-proof_merimovich-zfc-model.json` and `referee-lit_merimovich-zfc-model.json`. The full proof is written up in `question-9-answer.md`; a third referee agent re-derived that note line by line, found no mathematical error and corrected some citations. A follow-up email draft is in `email-draft-question-9.md`.

- **Theorem.** Under the hypothesis of Lücke–Poveda Theorem 6.6 (an I2 embedding given by a (κ,λ)-extender, with their coding axiom in V_λ), let N be their symmetric model and Q ∈ N the poset of injections from ordinals below (λ⁺)^N into P(λ)^N, ordered by end-extension. Then Q is ordinal definable, cone homogeneous and adds no λ-sequences over N, and N[H] is a model of ZFC + 2^λ = λ⁺ in which λ is exacting and λ⁺ is extendible in HOD_x for every x ⊆ λ.
- **Consequence.** From an I2 embedding there is a ZFC model with those properties, which is what Question 9 asks for. Lücke–Poveda had only a ZF model.
- **Method.** Keep their symmetric model and add a wellorder of P(λ) by a homogeneous poset; exactness and the HOD_x statement pass up by homogeneity. This is the authors' own device (their Propositions 2.18 and 6.8), so they may already know it.
- **Referee's short proof.** DC_{<λ} in N (Kafkoulis, as cited by Lücke–Poveda) gives DC_λ because λ is singular; Q is ≤λ-closed; choice holds in N[H] because N is generated over its HOD-part by P(λ).
- **Strengthening, now proved in the note:** the theorem holds for every H generic over N, and such an H exists already in V, so the ZFC model is a transitive set in V.
- **Not re-verified:** Kafkoulis's thesis, Friedman's GCH theorem and the details of Lücke–Poveda Lemma 2.6 (used only for the bare-I2 form), and the Mathias criterion as cited.
- **Dropped:** the attempt's side claims about Merimovich's poset; one of them is false as stated.

### 3. A sharpening of the cover-exacting theorem

**Status:** refereed by both referees; correct, apparently new, rated minor. Source: `results/round1/attack_cover-upgrade.json`; referees in `round1/` and `wave2/`.

- **Theorem.** If λ is γ-cover exacting, then P_λ(γ⁺) carries no fine ω1-complete ultrafilter.
- **How it compares:** Lücke–Poveda (arXiv:2611.20299, Thm 3.2 / Cor 3.3) need γ^{+ω+1}.
- **Referee's strengthening:** the same holds for P_λ(μ) whenever μ^ω > γ. So a λ-cover exacting λ has no λ-ω1-strongly compact cardinal below it.
- **New device:** intersect the clubs that occupy a fixed position in fewer than δ' wellorders. This gives club approximation for HOD_Y, so Solovay splitting can run inside HOD_Y.
- **Limit:** it concerns cover exacting cardinals only. The remaining gap to plain exacting cardinals is Target B restated: the gap is real at every instance in any model of the configuration.

### 4. Equal-model obstruction for iteration trees

**Status:** checked by two independent referee agents; both found it correct and could not find it in print; both rated it minor. Source: `results/wave2/attack_counterexample-normalization.json`, item (3); reports `referee-proof_counterexample-normalization.json` and `referee-lit_counterexample-normalization.json`.

The input is Woodin's and Goldberg's uniqueness of elementary embeddings (Goldberg, arXiv:2103.13961, Thms 3.3, 3.4, 3.5, 4.18, 4.19, 5.2).
- **Theorem (ZFC).** Let T be a normal iteration tree on V in which every extender E satisfies, in its model, "lh(E) = strength(E) is strongly inaccessible and lh(E) < i_E(crit E)". If b ≠ c are cofinal branches, the branch embeddings i_b and i_c are different.
- **Consequence.** Two cofinal wellfounded branches of such a tree have different limit models whenever V = HOD, or the Ultrapower Axiom holds, or the Ground Axiom holds with a proper class of strongly compact cardinals, or crit(i_b) lies above the least extendible cardinal.
- **For arbitrary trees on V (ZFC):** equal branch models force the two branch embeddings to agree on all ordinals and on HOD.
- **Correction from the referees:** it is not true that all known examples certify two wellfounded branches through equal models. Only the Neeman–Steel stack is known to; Martin–Steel use realizability, and by this very result Woodin's normal examples have different branch models under V = HOD.
- **Limit:** this does not prove unique branches. A counterexample could still have different limit models that agree up to δ(T). Still open in ZFC: that two wellfounded branches of such a tree differ on some ordinal.

**Strongest form so far** (checked by a proof referee and a literature referee; neither found a flawed step, both rated it minor). Source: `results/wave2/attack_goldberg-meets-trees.json`; reports `referee-proof_goldberg-meets-trees.json` and `referee-lit_goldberg-meets-trees.json`.
- **Generic-multiverse form of Woodin's theorem (ZFC).** If two extender ultrapowers of grounds of a set-generic extension have a common ground, the two ultrapower maps agree on every ordinal (and on the generic HOD). So two wellfounded branches of a tree on V that leave V with different critical points have branch models in *different generic multiverses*.
- **Above an extendible (ZFC + an extendible).** For a normal Steel-nice tree on V whose critical points lie above the least extendible and above the size of the forcing from the mantle to V, two distinct cofinal wellfounded branches have models with no common ground, no common set-generic extension and different mantles.
- **The known examples:** in the Neeman–Steel tree and Woodin's stack the two branch embeddings of V are literally equal, so they satisfy every uniqueness theorem trivially.
- **What the literature referee added:** the core case of the generic-multiverse statement (one ground, equal targets) is Lemma 2.2 of Goldberg's notes *Generalizations of the Ultrapower Axiom*, stated there without proof; applying Goldberg's theorem to iteration maps is done in print, in the fine-structural setting, by Goldberg–Sargsyan–Siskind (arXiv:2603.20951). The statement above an extendible was not found in print. One correction: "a common ground" is implied by, but not equivalent to, "a common set-generic extension".
- **Still open (the referee's next lemma):** that two distinct cofinal wellfounded branches of a normal Steel-nice tree on V move some ordinal differently. That would follow from Steel's conjecture and is not refuted.

### 5. One form of the iterability target is false

**Status:** literature referee; one step unverified. Source: `results/wave2/referee-lit_ubh-uniqueness.json`.

- **The false form:** "at most one realizable branch on every countable hull", called (U). It is refutable from the Neeman–Steel construction, assuming their chain can be taken normal with nice extenders; Steel says as much in print.
- **The right target:** Steel's conjecture UBH-nn (at most one cofinal wellfounded branch for countable normal nice trees on V).
- **The exact relation:** (U) ⟺ UBH-nn ∧ RW, where RW says realizable branches are wellfounded in the copied tree. Uniqueness of the copy-wellfounded branch alone is equivalent to UBH-nn. This was proved in Round 1 and repaired by the referees.

### 6. Normal trees to stacks: in Steel's 2022 book, with one addition

**Status:** checked by two independent referee agents; both redid every step and found the theorems correct. Source: `results/wave2/attack_stacks-from-normal.json`; reports `referee-proof_stacks-from-normal.json` and `referee-lit_stacks-from-normal.json`.

- **Already known:** Steel's guess that UBH for normal nice trees implies UBH for finite stacks, with no coherence assumption, is Lemma 7.3.2 of his 2022 book (*A comparison process for mouse pairs*), for his revised notion of nice. The referees confirmed the citation.
- **Apparently new, rated minor (ZFC):** for every finite stack of normal trees on V whose extenders are short, with lh(E) = strength(E) strongly inaccessible, lh(E) < i_E(crit E) and cof^V(lh E) > ω, the embedding normalization exists with *all* its models wellfounded, and is a normal tree of the same class on V with the same last model and embedding. The book takes that wellfoundedness for granted.
- **What it isolates:** the only use of the non-measurability clause is cof^V(lh E) > ω. The Neeman–Steel and Woodin stacks violate exactly that.
- **Small erratum to the 2019 draft:** an extender can satisfy the 2019 definition of nice while its length is measurable in its own ultrapower, so one sentence of the 2019 proof does not follow; the 2022 definition avoids this.
- **Defect the referees found:** the corollary on iterability for finite stacks (given UBH for normal trees) omitted successor steps in later rounds; it holds with the Martin–Steel branch theorem and is essentially Steel's Lemma 7.3.5.

### 7. What iterability can actually be proved today

**Status:** checked by two independent referee agents. Source: `results/wave2/attack_weakest-sufficient-iterability.json`; reports `referee-proof_weakest-sufficient-iterability.json` and `referee-lit_weakest-sufficient-iterability.json`.

The attack proved three unconditional baseline theorems for countable hulls of V. The referees found them correct but already known, and weaker than a 1993 theorem the attack had not read.
- **Strongest unconditional result in print:** Andretta–Steel, *How to win some simple iteration games* (1993), Theorem 4.1. In ZFC, player II wins an iteration game of length ω1+1 on every countable hull of V for countable 2^ℵ0-closed non-overlapping trees, in which player I may even return below limits where II had a choice of branches, subject to a quasi-linearity condition.
- **What the attack reproved:** iterability for internal iterations (classical); unique branches and realizable models for normal nice trees in which every extender is applied to an ancestor of the current model; and the weak game of length ω1+1 (Martin–Steel).
- **Correction the referees made:** the Martin–Steel realizability theorem is about "plus two" trees, not about closed ones; the uses were repaired by lifting the tree to V first.
- **What it means for the target:** nothing unconditional reaches trees with a genuinely ambiguous limit followed by an unrestricted return. That is exactly Steel's conjecture, and it is where the supercompact level would need it.

### 8. Smaller refereed results

**Iterability**
- **Branch types at length ω** (both referees of `attack_closure-strengthening` checked): every wellfounded branch of a length-ω normal nice tree on V is one of two types. Either it is "ω-type" (δ(T) has cofinality ω in the branch model), or δ(T) is measurable there and infinitely many extenders on the branch hit the image of a fixed measurable.
- **Two-branch facts:** if two wellfounded branches have equal models, δ(T) is a measurable Woodin cardinal there. This is essentially Steel 2002, via Sargsyan–Trang Lemma 4.3. At length ω, cof^{M_b}(δ(T)) is ω or δ(T).
- **Known counterexamples are not counterexamples to the target:** after normalization they have an illfounded branch ("hiding dichotomy"; unrefereed).

**Exacting cardinals**
- **Choiceless side:** in the configuration, HOD_{V_λ} ∩ V_{λ⁺} is a model of ZF + DC + ¬AC with λ inaccessible and all levels of size λ. All exacting embeddings act on it, but only externally, so no contradiction follows. The referee refuted the proposed route from here to Aguilera–Bagaria–Lücke Conjecture 6.9 with a counter-model (I0, L(V_{λ+1})[G]).
- **"Kunen inside HOD":** for an exacting pair (X, j) and Y fixed by j, no unbounded subset of λ in HOD_Y is contained in ran(j). The proof referee rated it correct and minor.

### 9. From the 2 December run: one referee check or none

These came in after the previous save. No literature referee finished on any of them, so none has been compared with the literature yet.

**Checked by the proof referee only**
- **HOD Hypothesis and weakly exacting cardinals** (`attack_exacting-limits`; Lücke–Poveda Question 2 stays open). "Theorem W" (ZFC): let k: V_λ → V_λ be an I3 embedding of the wellfounded kind I3_wf(0), for example the restriction of an I2 embedding or of an ultraexact embedding, and suppose its critical point κ is ω-strongly measurable in HOD. Then every club in κ contains an ω-cofinal α such that every ordinal-definable P ⊆ V_α admits nontrivial elementary self-embeddings of (V_α, ∈, P) with critical points cofinal in α. Consequence: over an extendible δ with an I2 embedding whose critical point is above δ, the HOD Hypothesis fails if and only if some cardinal above δ is weakly exacting. The referee rated every theorem of the attack "correct, possibly new": Theorem W real progress, the rest minor.
- **Weak cover exactness above extendibles** (`attack_weak-cover-consistency`; Problem 5.4 of Goldberg's notes "Consistency beyond the Kunen inconsistency"). In ZF, from a C^(3)-Berkeley cardinal below a supercompact cardinal δ, Woodin's forcing at δ gives a model of ZFC with a limit λ of extendible cardinals that is not γ-cover exacting for any γ, but is exacting relative to a same-size ground-model cover of every set of ordinals of size at least γ′ that has one (γ′ = |V_γ| for a suitable γ). If certain covering facts about Woodin's iteration hold, λ is weakly γ′-cover exacting there. That would be a conditional positive answer to Goldberg's problem, from a choiceless hypothesis stronger than the one in Aguilera–Bagaria–Lücke Theorem 6.5. The agent took the covering facts from secondary descriptions and could not check them in Woodin's paper. The referee rated the main theorem "correct, possibly new, real progress", conditional on those facts; the other parts were rated minor, two of them already known.

**Not refereed (both referees were stopped); these are the agents' own claims**
- `attack_ground-reduction`: if two extendible cardinals lie below an exacting λ, the mantle is a ground of V satisfying ZFC + Ground Axiom + V = HCD, in which the upper extendible is still extendible and λ is still exacting. So a refutation of "an exacting cardinal above an extendible" under the Ground Axiom and V = HCD would already refute the two-extendible version and the choiceless hypotheses of Aguilera–Bagaria–Lücke Theorem 6.5. The attack also gives a reduction for the HOD Hypothesis.
- `attack_zf-kunen-supercompact`: consequences, not contradictions, of a nontrivial elementary j: V → V in ZF. For example, no countably complete wellfounded ultrafilter on an ordinal is fine for [θ]^{<δ} once θ is large enough.

## Errors the referees caught (do not reuse these)

- **Fiber criterion and height-independence lemmas:** false for limit heights whose cofinality is a measurable used by the tree. Correct once cf(θ) = ω.
- **"Realizations into one fixed target force a linear tree":** vacuous, because the hypotheses already fail for a single ultrapower.
- **"Small Ketonen classes" counting lemma:** vacuous as stated (principal ultrafilters qualify); it is just the HOD Conjecture.
- **"Cover upgrade" and "small-envelope" lemmas:** each is literally equivalent to Target B, not a step toward it.
- **Proposed internalization at λ+2 (NL1):** false in L(V_{λ+1})[G] under I0.

## Unfinished when stopped

**Referee checks still owed.** The attempt files are in `results/wave2/`; use the referee-only mode described under "How to continue".
- The literature referee for `attack_exacting-limits` and for `attack_weak-cover-consistency`.
- Both referees for `attack_ground-reduction` and for `attack_zf-kunen-supercompact`.

**Attacks stopped mid-run (10), plus one never started.** Their progress notes, written as they worked, are in `notes-in-progress/<route>.md`. They are unrefereed working notes, not results; a restarted attack is told to read its notes file and continue from it.
- *Exacting cardinals:* embedding-uniqueness, abl-conjecture-6-9, weak-to-exact, and reflection-strengthening (never started; it was held back until exacting-limits finished, since the two overlap).
- *Iterability:* alternating-chains, persistence-refute, strategy-without-uniqueness.
- *Open questions from the papers:* cover-vs-ultra, hod-properties, extendible-above-ultraexacting, homogeneously-berkeley.

The longest notes among these are `embedding-uniqueness.md`, `abl-conjecture-6-9.md`, `strategy-without-uniqueness.md` and `extendible-above-ultraexacting.md`.

**Set aside on the referees' advice:** persistence-prove (Persistence is false unless Steel's conjecture fails), ketonen-counting (vacuous as stated), length-omega-reduction (the proposed reduction does not work).

## Files

| Folder | Contents |
|---|---|
| `results/wave2/` | This round's attacks and referee reports |
| `results/round1/` | First-round attacks on both targets |
| `results/round0-ultimate-l/` | Earlier attempt at the Ultimate-L Conjecture, with referees |
| `results/continuum-hypothesis/` | Research and verification for the first question in this session |
| `workflows/` | The scripts that ran all of the above |
| `results/verification-small-forcing/` | The two referee reports on finding 1 |
| `email-draft-luecke-poveda.md` | The email about finding 1, as sent to the authors on 29 November (sender's name omitted) |
| `workflows/run-manifest.json` | Which run held which attack, with the arguments used |
| `agent-logs/` | Every agent's work trail: its notes and tool calls, with tool output cut to 300 characters (one file per agent, grouped by run) |
| `sources-downloaded.md` | Every paper the agents read, with download addresses (the copies themselves are not included) |
| `tools/` | Small helper scripts used to convert the papers to text and to track the runs |
| `question-9-answer.md` | Full write-up of finding 2, checked line by line by a third referee agent |
| `email-draft-question-9.md` | Draft follow-up email to the authors about finding 2 (not sent) |
| `results/verification-question-9/` | The writer's and checker's reports on the Question 9 note |
| `notes-in-progress/` | Progress notes of the attacks stopped mid-run |
| `workflows/resume-run-manifest.json` | Run IDs and arguments of the resumed runs of 29–30 November |
| `workflows/dec2-run-manifest.json` | Run IDs, arguments and outcome of the runs of 2 December |

Each JSON file has the fields `main_claim`, `steps` (labelled known / proved_here / gap), `new_theorems`, `next_lemmas`, `judgement`. Referee files add `step_verdicts`, `theorem_verdicts` and `best_surviving_result`.

## How to continue

1. **Re-download the papers.** The agents read local text copies, which are not saved here. Download each paper in `sources-downloaded.md` into a scratchpad folder, convert it to text with `tools/html2txt.py` (HTML) or `pdftotext` (PDF), and set the paths in the LIBRARY block at the top of `workflows/wave2-attacks-and-referees.js`.
2. **Restore the notes.** Copy `notes-in-progress/*.md` to the notes folder named in the script's `notesFor` function, so each restarted attack picks up its own notes.
3. **Run attacks in small batches.** Use `workflows/wave2-attacks-and-referees.js` with `args: {"routes": ["embedding-uniqueness", "abl-conjecture-6-9"]}` (two routes per run). Each attack is followed automatically by two referees. To referee a saved attempt instead, use `args: {"referee": [{"key": "<route>", "file": "<path to attempt JSON>", "lenses": ["proof", "lit"], "focus": "<optional instructions>"}]}`; use `"lenses": ["lit"]` when only the literature check is owed.
4. **Suggested first batch:** the six referee checks listed under "Unfinished when stopped". Then embedding-uniqueness, abl-conjecture-6-9, strategy-without-uniqueness and extendible-above-ultraexacting, the unfinished attacks with the longest notes. Start reflection-strengthening only after the literature check on exacting-limits.
5. **Watch the usage limit.** Agents cut off by a limit lose their in-progress work except what is in their notes files. The weekly limit on the model used here was reached again on 2 December at about 03:00 UTC and resets on 8 December, 8pm UTC.
6. **Email:** the first email (finding 1) was sent on 29 November. If the authors reply, the follow-up about Question 9 is drafted in `email-draft-question-9.md`.

## Primary sources

- Aguilera–Bagaria–Lücke, Large cardinals, structural reflection, and the HOD Conjecture — https://arxiv.org/abs/2411.11568
- Aguilera–Bagaria–Goldberg–Lücke, Large cardinals beyond HOD — https://arxiv.org/abs/2509.10254
- Lücke–Poveda, The effects of forcing on exacting and ultraexacting cardinals — https://arxiv.org/abs/2609.32338
- Lücke–Poveda, On cover exacting cardinals — https://arxiv.org/abs/2611.20299
- Goldberg, Consistency beyond the Kunen inconsistency (notes with Blue) — https://math.berkeley.edu/~goldberg/Slides/CoverExact.pdf
- Goldberg, The uniqueness of elementary embeddings — https://arxiv.org/abs/2103.13961
- Osinski, Compactness beyond choice and HOD — https://arxiv.org/abs/2609.25291
- Steel, Normalizing iteration trees and comparing iteration strategies — https://math.berkeley.edu/~steel/papers/strategycompare.oct2019.pdf
- Neeman–Steel, Counterexamples to the unique and cofinal branches hypotheses — https://math.berkeley.edu/~steel/papers/cbhcounter.pdf
- Sargsyan–Trang, Non-tame mice from tame failures of the unique branch hypothesis — https://arxiv.org/abs/1211.0761
- Blue–Larson–Sargsyan, Nairian models — https://arxiv.org/abs/2501.18958
