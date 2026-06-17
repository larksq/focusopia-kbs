---
sources: [summaries/llm-tool-compliance-1151b741.md, summaries/arc-abstraction-atlas-a0cfa409.md, summaries/negative-test-completeness-a4c4d4c2.md]
brief: Negative tests are impossible behaviors used to reject weak specs and expose bugs.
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

# Negative Tests

## Definition
Negative tests are **examples of behaviors a target program or specification should reject**. They are not ordinary passing cases: they describe outcomes, traces, or input-output pairs that should **never** be allowed if the program, API, or formal spec is correct.

In [[concepts/formal_specification_synthesis]], negative tests help measure whether a candidate spec is not only sound, but also **complete enough to exclude impossible behavior**. In [[concepts/verification]], they function as counterexample-style evidence that a model or abstraction is too weak if it admits them.

## Why they matter
A system can be sound while still being vague. Negative tests address that gap by providing **negative evidence**: they help identify whether a specification, abstraction, or analyzer is permissive in the wrong places.

This matters for several reasons:
- weak specs can pass verification but fail to constrain real behavior,
- overly broad abstractions can hide bugs,
- and automatically generated negative cases can improve both testing and specification learning.

Negative tests are especially valuable when paired with [[concepts/program-synthesis]] or [[concepts/symbolic-reasoning]], because those methods can generate or search for behaviors that should be impossible, then use their rejection or acceptance as a signal.

## In the source documents
In [[summaries/negative-test-completeness-a4c4d4c2]], the authors introduce **SpecRL**, a reinforcement learning framework for specification synthesis in Dafny. Their key idea is to automatically generate negative tests and use the **fraction rejected by a candidate specification** as a reward signal for specification completeness.

That work shows negative tests can be used as a training signal:
- they distinguish weak specifications from stronger ones,
- they improve spec synthesis quality,
- and they help verification succeed on more tasks.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0464__pinchecker-identifying-unsound-safe-abstractions-of-rust-pinning-apis]], a closely related pattern appears in a different setting. **PinChecker** synthesizes programs that intentionally violate the pinning contract of Rust APIs. These synthesized programs are effectively negative tests for library soundness: they are constructed to trigger **impossible or unsafe behaviors** in supposedly safe abstractions.

That paper uses a semantic intermediate representation, **RPIL**, to model pinning-relevant behavior and then synthesizes bug-revealing call chains. Here, negative tests are not just abstract examples for a spec; they are concrete programs used to expose **unsound safe abstractions** in real Rust libraries.

Together, these papers show that negative tests can serve two distinct but related roles:
- as evidence that a specification is too weak,
- and as synthesized counterexample programs that reveal latent bugs in APIs or libraries.

## How negative tests are used
A typical workflow is:

1. Generate candidate impossible inputs, outputs, traces, or programs.
2. Check whether a specification, abstraction, or API model admits them.
3. Measure rejection or acceptance as a signal of quality.
4. Use the results to refine the specification, abstraction, or implementation.

In specification learning, the goal is often to maximize rejection of impossible cases.
In bug finding, the goal is to synthesize a concrete negative test that demonstrates a violation.

## Related ideas
Negative tests are closely related to:
- [[concepts/specification-completeness]]
- [[concepts/verification]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/reinforcement-learning]]
- [[software verification]]
- [[api contracts]]
- [[rust-unsafe-code]]

They complement positive examples by teaching a system what **must not happen**, not just what does happen.

## Takeaway
Negative tests are a practical form of **negative evidence**: they help determine whether a spec is too weak, whether an abstraction is unsound, or whether an API contract can be violated. They are useful both for learning stronger formal specifications and for synthesizing counterexamples that reveal real bugs.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0607__disproving-program-equivalence-with-llms]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0816__flow-based-synthesis-of-reactive-tests-for-discrete-decision-making-systems-with]]