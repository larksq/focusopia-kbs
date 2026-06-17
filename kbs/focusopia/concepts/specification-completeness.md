---
sources: [summaries/llm-tool-compliance-1151b741.md, summaries/dependent-type-unification-753b1bd6.md, summaries/arc-abstraction-atlas-a0cfa409.md, summaries/gift-image-to-cad-b8008d14.md, summaries/vision-language-neuro-symbolic-imitation-fc231563.md, summaries/negative-test-completeness-a4c4d4c2.md]
brief: How well a specification excludes impossible or unsafe behaviors
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Specification Completeness

**Specification completeness** is the degree to which a formal specification captures all intended behavior while excluding behaviors that should be impossible for the target program. A complete specification is not only [[soundness|sound]] with respect to the program; it is also strong enough to rule out underspecified, spurious, unintended, or unsafe behaviors.

## Why it matters

In verification, synthesis, and agent evaluation, a weak specification may still be technically valid while leaving too much behavior unconstrained. That can make the specification poor for [[modular reasoning]], reuse, downstream verification, and safety auditing because many incorrect implementations still satisfy it.

Completeness matters because it determines whether a contract meaningfully narrows the program’s behavior space. In practice, a good specification should do more than avoid contradictions: it should actively exclude impossible cases and, in high-stakes settings, prevent unsafe or non-compliant actions.

This is especially important when the system is not merely producing code, but is acting as an autonomous agent that invokes tools. In that setting, a spec may need to capture not just functional goals but also latent regulatory or policy constraints that are not explicit in the task prompt.

## Core idea

A specification is more complete when it rejects a larger set of impossible behaviors. One way to operationalize this is with **negative tests**—input-output pairs or behaviors that the program should never be able to produce—and measuring how many of them a candidate specification rules out.

This shifts evaluation from a binary question:

- “Does the specification verify?”

to a richer question:

- “How much invalid behavior does the specification rule out?”

The same logic extends beyond ordinary program behavior to safety rules and compliance constraints. If a specification fails to encode hidden obligations, then a model may optimize the task while still violating the real rule set.

## Relation to verification

Verification alone usually provides a **soundness** signal: if a program verifies under a specification, then the specification is consistent with that implementation. But soundness does not distinguish between:

- a weak specification that permits too much, and
- a strong specification that tightly characterizes behavior.

Specification completeness fills this gap by measuring how restrictive the specification is against impossible cases. It is therefore a useful companion to verification, especially when the goal is not just correctness but precise characterization.

## Relation to synthesis and reasoning

Completeness is especially important in [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]], where the specification often serves as the search space for automated construction or proof search. A specification that is too weak can admit many incorrect solutions, while a more complete one can guide the system toward the intended program or proof.

That connection is visible in several complementary styles of work:

- negative-test-driven specification learning, where completeness is estimated by rejection of impossible examples;
- logic-guided synthesis, where formal constraints are used to generate valid traces and stress-test model behavior;
- logical inhabitation and unification systems, where the solver’s job is to search the space of types and terms precisely enough to avoid spurious solutions.

## Relation to safety and compliance

The concept becomes even more important in [[regulatory-compliance]] and [[llm-tool-use]], where the specification may need to represent implicit obligations that are not directly stated in the user request.

The paper [[summaries/llm-tool-compliance-1151b741]] introduces **LogiSafetyGen** and **LogiSafetyBench** to evaluate whether LLMs can generate programs that satisfy both functional objectives and latent compliance rules. That work highlights a practical failure mode of incomplete specifications: a model may successfully complete the task while ignoring hidden safety constraints.

In this setting, specification completeness is not only about rejecting logically impossible programs; it is about encoding enough of the real-world rule set so that task success does not mask compliance failure. The use of **Linear Temporal Logic** oracles and logic-guided fuzzing shows one way to formalize and test those hidden constraints.

A closely related safety pattern appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0464__pinchecker-identifying-unsound-safe-abstractions-of-rust-pinning-apis]]. **PinChecker** targets Rust libraries that expose safe-looking abstractions over unsafe pinning APIs. Its key idea is to synthesize programs that intentionally violate the pinning contract by chaining library calls, revealing whether a library’s public API is complete enough to exclude unsafe behaviors. In other words, PinChecker treats specification completeness as a contract-auditing problem: if the API documentation or abstraction layer does not constrain the dangerous states, then synthesis can find counterexample programs that slip through the gap.

## In the source documents

The paper [[summaries/negative-test-completeness-a4c4d4c2]] presents **SpecRL**, a reinforcement learning framework for [[concepts/formal_specification_synthesis]] in Dafny. Its main contribution is to use negative tests as a completeness signal and incorporate that signal into the reward function.

Key details from that line of work:
- Negative tests are constructed as examples the program should never generate.
- A candidate specification is scored by the fraction of these tests it rejects.
- This rejection rate serves as a proxy for specification completeness.
- The resulting reward helps the model learn stronger specifications than verifier-only feedback or a binary strength reward.

A complementary perspective appears in [[summaries/dependent-type-unification-753b1bd6]]. That paper introduces **Canonical-min**, a sound and complete solver for inhabitation and unification in [[concepts/dependent-type-theory]], implemented in Lean. While it is not about specification synthesis directly, it shows a closely related idea: the power of a reasoning system depends on whether it can both accept valid judgments and exclude invalid ones.

In that setting:
- inhabitation and unification are undecidable but central reasoning problems;
- completeness means the solver does not miss valid inhabitants or constraints;
- the implementation uses a monadic framework to transform the type checker into a performant solver;
- DTTBench provides a benchmark for evaluating inhabitation performance.

Taken together, these papers suggest that completeness is a general design goal across verification, synthesis, type-theoretic reasoning, and agent safety: useful systems must not only be correct on the examples they accept, but also decisive about the behaviors they reject.

## Related concepts

- [[concepts/formal_specification_synthesis]] — automatically generating program contracts and verification annotations.
- [[concepts/verification]] — checking whether a program satisfies a specification.
- [[concepts/negative-tests]] — examples that should be impossible under the true behavior.
- [[concepts/reinforcement-learning]] — learning via reward signals, here augmented with completeness information.
- [[concepts/program-synthesis]] — generating programs or program artifacts from constraints or examples.
- [[concepts/symbolic-reasoning]] — using structured logical constraints to characterize behavior.
- [[concepts/dependent-type-theory]] — a setting where completeness and inhabitation are central reasoning concerns.
- [[concepts/unification]] — matching structured expressions under constraints, often a core solver primitive.
- [[theorem-proving]] — proving logical statements by search over valid inhabitants or derivations.
- [[llm-tool-use]] — agentic tool invocation where hidden constraints may matter.
- [[regulatory-compliance]] — ensuring behavior satisfies explicit or implicit rules.
- [[concepts/logic-guided-fuzzing]] — generating test cases under formal constraints.
- [[linear-temporal-logic]] — a formalism for specifying temporal safety and progress properties.
- [[rust-unsafe-code]] — unsafe implementations hidden behind safe abstractions.
- [[api-contracts]] — public guarantees that should exclude invalid or dangerous client behavior.

## Practical takeaway

Specification completeness is a useful lens for building better verification, synthesis, and safety systems: instead of only asking whether a spec is acceptable, ask whether it is sufficiently informative and restrictive. Negative tests provide one concrete way to estimate that property, and synthesis-based counterexample generation shows how incomplete contracts can hide safety failures even when task performance looks strong.

See also: [[summaries/vision-language-neuro-symbolic-imitation-fc231563]]

See also: [[summaries/gift-image-to-cad-b8008d14]]

See also: [[summaries/arc-abstraction-atlas-a0cfa409]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0222__resolve-ipd-high-fidelity-individual-patient-data-reconstruction-and-uncertainty]]

See also: [[summaries/llm-tool-compliance-1151b741]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0310__abs-enforcing-constraint-satisfaction-on-generated-sequences-via-automata-guided]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0464__pinchecker-identifying-unsound-safe-abstractions-of-rust-pinning-apis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0783__program-synthesis-is-3-0-complete]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0816__flow-based-synthesis-of-reactive-tests-for-discrete-decision-making-systems-with]]