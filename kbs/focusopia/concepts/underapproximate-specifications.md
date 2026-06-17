---
sources: [summaries/hierarchical-model-reduction-5add6350.md, summaries/trace-guided-test-synthesis-c960d4a2.md]
brief: Partial behavioral specs that guide search toward reachable executions.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Underapproximate Specifications

Underapproximate specifications describe a subset of a system’s possible behaviors, chosen to capture **reachable**, **witnessable**, or otherwise **constructible** executions rather than all valid ones. They are useful when the goal is to **find concrete behaviors**, generate tests, guide search, or prove that some execution path can occur.

Unlike traditional specifications that aim to characterize everything a program may do, underapproximate specifications intentionally leave out many behaviors. This makes them especially suited to tasks where the key question is not “is this safe?” but “can this happen?”

## Core idea

An underapproximate specification gives a constrained but incomplete model of behavior. It preserves enough structure to guide synthesis, search, or analysis toward interesting executions while avoiding the complexity of a full semantic model.

In practice, underapproximate specifications often encode:

- **Reachability**: what states or effects can be achieved
- **Witness structure**: what evidence is needed for an execution to count
- **Dependency constraints**: which data, control, or effect relationships must hold
- **Search guidance**: intermediate milestones that help pruning or prioritization

This makes them especially useful when the target system is too complex to model exhaustively, or when the objective is to discover concrete executions rather than prove universal correctness.

## Why it matters

Underapproximate specifications are valuable when:

- the target system is a **black box** and cannot be fully modeled
- the main objective is **reachability**, not exhaustive correctness
- one wants to synthesize inputs, traces, or predicates that **expose behaviors**
- precise full specifications are too expensive or unavailable
- intermediate semantic constraints can dramatically improve search efficiency

This makes them useful in [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], testing workflows, and vulnerability discovery pipelines that prioritize exploration over complete verification.

## Key properties

- **Reachability-oriented**: focuses on behaviors that can be exhibited
- **Incomplete by design**: does not attempt to capture all possible executions
- **Guidance-friendly**: useful for synthesis, search, and constraint solving
- **Execution-preserving**: often encodes dependencies that generated artifacts must respect
- **Sound as a filter only in one direction**: it should not reject real witnesses unless the underapproximation is carefully validated

## In the source documents

### Trace-guided synthesis of effectful test generators

In [[summaries/trace-guided-test-synthesis-c960d4a2]], underapproximate specifications are embedded in a type-and-effect system to guide synthesis of test generators for effectful black-box programs. There, the specification is expressed through **symbolic traces** that preserve latent data and control dependencies.

This shows how an underapproximation can act as a compact semantic scaffold: it does not describe every behavior, but it gives enough structure to synthesize generators that produce meaningful executions.

### Locus: agentic predicate synthesis for directed fuzzing

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0265__locus-agentic-predicate-synthesis-for-directed-fuzzing]], underapproximation appears in a different form: synthesized **predicates** are used as semantically meaningful intermediate milestones for directed fuzzing.

Locus synthesizes predicates that are intended to **strictly relax the target state**, so that they remain safe to use as progress markers without falsely rejecting executions that could still reach the target. These predicates can:

- reject executions unlikely to reach the target state
- provide additional coverage guidance
- make directed fuzzing more efficient by adding a richer notion of progress than branch distance alone

This is a strong example of an underapproximate specification in search: the predicate does not fully characterize the target, but it captures a reachable subset that helps the search procedure move toward the target while preserving soundness through symbolic checks.

## Patterns of use

Underapproximate specifications commonly appear in systems that need to bridge semantic reasoning and generation:

1. **Observe or infer partial semantics** from traces, effects, or program analysis
2. **Encode a reachable subset** of the behavior space
3. **Use the underapproximation as a guide** for synthesis, fuzzing, or testing
4. **Refine the specification iteratively** to improve usefulness without overconstraining witnesses

This pattern appears both in symbolic test generation and in directed fuzzing, where the spec serves as a milestone rather than a final characterization.

## Relationship to neighboring concepts

Underapproximate specifications are closely related to:

- [[concepts/program-synthesis]] when the spec is used to synthesize generators, predicates, or traces
- [[concepts/symbolic-reasoning]] when constraints are validated or refined using symbolic methods
- [[concepts/testing-for-reachability]] when the goal is to produce witnesses for a behavior
- [[concepts/type-and-effect-systems]] when the spec is encoded in typing or effect structure
- [[concepts/abstraction-learning]] when a useful intermediate representation is learned rather than manually written

They are also complementary to overapproximate specifications: overapproximations are good for proving safety or coverage of all possibilities, while underapproximations are good for finding concrete, valid examples.

## Summary

Underapproximate specifications trade completeness for actionable reachability information. They are especially powerful when combined with synthesis or testing systems that need to generate concrete executions from partial semantic constraints. Recent work such as trace-guided test generation and [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0265__locus-agentic-predicate-synthesis-for-directed-fuzzing]] shows that underapproximate specs can be used not only to describe witnessable behaviors, but also to create intermediate milestones that make hard search problems much more tractable.

## Related concepts

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/testing-for-reachability]]
- [[concepts/type-and-effect-systems]]
- [[concepts/abstraction-learning]]
- [[summaries/trace-guided-test-synthesis-c960d4a2]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0265__locus-agentic-predicate-synthesis-for-directed-fuzzing]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0098__quokka-accelerating-program-verification-with-llms-via-invariant-synthesis]]

See also: [[summaries/hierarchical-model-reduction-5add6350]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0331__towards-automated-verification-of-llm-synthesized-c-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0408__synthesis-benchmarks-for-automated-reasoning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0430__semantics-of-sets-of-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0573__ltlf-synthesis-on-first-order-agent-programs-in-nondeterministic-environments]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0650__learning-to-reason-via-program-generation-emulation-and-search]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0320__symbolic-neural-generation-with-applications-to-lead-discovery-in-drug-design]]