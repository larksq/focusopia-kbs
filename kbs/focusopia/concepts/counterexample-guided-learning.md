---
sources: [summaries/asp-formula-synthesis-9d7fb6bf.md, summaries/compiler-in-the-loop-math-f30cf18c.md, summaries/seed-scaled-proof-synthesis-280846b6.md, summaries/agentic-epidemiology-55b5a0c1.md, summaries/lmi-net-projection-layers-e33a0ffb.md, summaries/koopman-bilinear-control-030ddaf9.md, summaries/linear-algebraic-hypervisor-837f8c4a.md, summaries/novel-neural-architectures-64a96e99.md, summaries/tested-library-contracts-4fa5c64f.md]
brief: An iterative propose-check-refine loop that turns failures into better candidates.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Counterexample-Guided Learning

Counterexample-guided learning is an iterative synthesis-and-refinement approach in which a system proposes a candidate solution, checks it against constraints or tests, and then uses any failures as counterexamples to improve the next candidate.

## Core idea

Instead of solving a problem in one shot, the learner alternates between:

1. **Propose** a candidate artifact such as a contract, invariant, program, or specification.
2. **Verify or test** the candidate against formal constraints and/or concrete executions.
3. **Extract counterexamples** from failures.
4. **Refine** the candidate using those counterexamples.

This makes the approach especially useful for hard synthesis and verification tasks where the solution space is large and direct search is difficult.

## Why it matters

Counterexample-guided learning turns failures into training signals. Rather than treating incorrect candidates as dead ends, the method uses them to narrow the search space and steadily improve the model or solver.

It is widely useful in:
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- specification inference
- invariant generation
- contract synthesis
- program verification
- [[concepts/llm-symbolic-hybrids]]

## Common pattern

A typical counterexample-guided system combines:

- a **proposal engine** that generates candidate artifacts,
- a **checker** that validates them against specifications, solvers, or tests,
- and a **refinement loop** that feeds failures back into the next attempt.

Depending on the domain, the checker may be:
- an SMT solver,
- a theorem prover,
- a test suite,
- or a combination of formal and empirical validation.

## In verification and synthesis

Counterexamples can come from two main sources:

- **Formal reasoning failures**: the candidate contract or invariant is not sufficient to prove correctness.
- **Testing failures**: the candidate is too strong, inconsistent with implementation behavior, or otherwise invalid on observed executions.

By handling both kinds of feedback, the method bridges symbolic verification and empirical testing.

This makes the approach especially effective for:
- invariant discovery,
- contract learning,
- proof synthesis,
- program repair,
- and specification induction.

## Connection to the source documents

In [[summaries/tested-library-contracts-4fa5c64f]], counterexample-guided learning is the central mechanism used to infer **modular contracts**, **contextual contracts**, and **inductive invariants** for client programs that depend on complex libraries.

That workflow combines:
- a **constraint solver** that searches for candidate contracts and invariants,
- a **testing engine** that checks whether those contracts are consistent with the library implementation,
- and a **counterexample-guided loop** that updates the synthesis problem whenever proof or test failures appear.

This makes the learned contracts both:
- strong enough to help prove the client program correct, and
- realistic enough to survive testing against the library.

A closely related example appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0427__loop-invariant-generation-a-hybrid-framework-of-reasoning-optimised-llms-and-smt]], where reasoning-optimized LLMs are inserted into a generate-and-check pipeline with the Z3 SMT solver. There, solver counterexamples are used to iteratively refine loop invariants until the candidate satisfies the specification.

That paper illustrates a modern variant of the same pattern:
- the **LLM** proposes an invariant,
- the **SMT solver** checks it,
- **counterexamples** guide the next proposal,
- and the loop continues until verification succeeds.

## In the loop-invariant setting

Loop invariants are a canonical counterexample-guided learning problem because they must be simultaneously:
- inductive,
- strong enough to prove the postcondition,
- and weak enough to hold at every loop iteration.

The hybrid LLM + SMT approach shows that counterexample-guided refinement can be effective even when the candidate generator is a reasoning model rather than a classical symbolic synthesizer. In this setting, failures are not just discarded; they become precise guidance for the next invariant proposal.

## Why the approach is powerful

Counterexample-guided learning works well because it:

- converts negative feedback into progress,
- focuses search on relevant failure modes,
- supports large or difficult hypothesis spaces,
- and naturally combines neural proposal generation with symbolic validation.

This makes it a strong fit for [[concepts/compositional-reasoning]] systems, where abstractions or summaries must be discovered incrementally, and for [[concepts/program-synthesis]] systems, where candidates can be systematically improved through verification feedback.

## Related concepts

- [[concepts/compositional-reasoning]] — reasoning about clients by summarizing library behavior.
- [[concepts/abstraction-learning]] — learning useful specifications or representations from examples and failures.
- [[concepts/symbolic-reasoning]] — using logic and solvers to guide search.
- [[concepts/llm-symbolic-hybrids]] — combining LLM proposal generation with formal checking.
- [[summaries/tested-library-contracts-4fa5c64f]] — a contract-learning system driven by counterexamples.
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0427__loop-invariant-generation-a-hybrid-framework-of-reasoning-optimised-llms-and-smt]] — an LLM + Z3 invariant synthesis pipeline using solver counterexamples.

## Takeaway

Counterexample-guided learning is a refinement loop that systematically converts failed candidates into better ones, making it a powerful strategy for synthesis, verification, and contract learning.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0438__staagent-an-agentic-framework-for-testing-static-analyzers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0559__fully-autonomous-programming-using-iterative-multi-agent-debugging-with-large-la]]