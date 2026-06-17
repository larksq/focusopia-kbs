---
sources: [summaries/structural-eda-verification-de8928f9.md, summaries/stabilizerbench-qec-d0824edc.md, summaries/specsyn-specification-refinement-3c1816fe.md, summaries/report-nsf-workshop-ai-8acef37f.md, summaries/severa-self-evolving-agents-6c98fab9.md]
brief: Generate under formal contracts and verify structure before execution.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Generation Wrapped in Formal Contracts and Verified Refinement

## Definition
Generation wrapped in formal contracts and verified refinement is a design pattern in which a generative model is not allowed to emit arbitrary output: every candidate is checked against a **formal contract**, and invalid candidates are repaired, rejected, or refined until the result satisfies the required constraints. The contract may govern either the **output itself** or the **structure of the generation process** leading to it.

This concept appears in [[summaries/severa-self-evolving-agents-6c98fab9]] through **Formally Guarded Generative Models (FGGM)**, which require each model call to satisfy a first-order logic specification. It is reinforced by [[summaries/specsyn-specification-refinement-3c1816fe]], which shows how LLMs can synthesize and iteratively refine formal specifications for real-world verification tasks. It is extended by [[summaries/structural-eda-verification-de8928f9]], which enforces **structural correctness before execution** for EDA code generation using dependency graphs and verifier-guided repair.

## Core idea
The pattern combines three layers:

- **A declarative contract** describing what is allowed.
- **A generation mechanism** that proposes candidates under that contract.
- **A verification or refinement loop** that filters, diagnoses, and repairs candidates before they are accepted.

In SEVerA, the contract is a formal logic specification, and enforcement uses:
- **rejection sampling** to discard invalid outputs,
- a **verified fallback** when needed,
- and formal reasoning to guarantee correctness for all inputs and parameter settings.

In SpecSyn, the same broader pattern appears on the specification side: the system decomposes large programs, generates candidate specifications, and then refines them using **semantic-non-equivalent program mutations** and **variant discrimination** to assess whether the specification is strong enough. The contract is therefore not just a static promise, but something that can be **synthesized and strengthened** through iterative reasoning.

In [[summaries/structural-eda-verification-de8928f9]], the contract is not merely logical but **structural**. The model must respect a dependency graph of design objects, so the system verifies acquisition paths, prerequisites, and API compatibility before any execution occurs. That makes the contract a pre-execution execution plan rather than a post-hoc test.

The result is that every returned output is valid by construction, not merely likely to be valid.

## Why it matters
This pattern is useful when model outputs are fed into autonomous systems, program synthesis loops, verification pipelines, or tool-using agents. In those settings, a single invalid output can cause:

- unsafe behavior,
- policy violations,
- broken programs,
- weak or unsound specifications,
- or cascading execution failures.

By enforcing contracts at the model-call boundary, the system can preserve both **safety** and **usefulness**. SpecSyn highlights an additional requirement: it is not enough for a generated specification to be syntactically valid; it must also be **semantically strong enough** to support the target proof obligation.

The EDA paper adds a related but distinct lesson: even when syntax is correct, a generated script may still fail because it violates hidden structural dependencies. That means verified refinement can target not only logical postconditions, but also **dependency-aware execution structure**. This is especially important in long-horizon workflows where repeated tool invocation is expensive and scales poorly.

## Relationship to SEVerA
SEVerA uses contract-guarded generation as the foundation for verified self-evolving agents:

1. **Search** proposes candidate programs containing guarded generation calls.
2. **Verification** proves the hard constraints hold universally.
3. **Learning** improves task performance while preserving those guarantees.

This allows the agent to optimize soft objectives without ever violating the formal contract.

## Relationship to SpecSyn
SpecSyn extends the contract-guarded mindset from output enforcement to **specification synthesis and refinement**. Its key contribution is to make contract generation more practical for real-world verification by:

- decomposing large programs into manageable segments,
- generating specifications iteratively,
- and refining them with semantic tests that distinguish stronger specifications from weaker ones.

This is important because a guard is only useful if the contract itself is precise enough. SpecSyn therefore addresses a central weakness of naive LLM-based generation: it can produce plausible-looking specs, but not necessarily specs that are strong enough to verify the intended property.

## Relationship to structural verification in EDA generation
[[summaries/structural-eda-verification-de8928f9]] expands the concept beyond formal specifications into **structural dependency enforcement**. Instead of waiting for runtime failures and repairing them in a tool-in-the-loop loop, the system:

- represents each task as a **structural dependency graph**,
- uses graph-conditioned retrieval,
- constrains generation against the dependency structure,
- and performs staged pre-execution verification with diagnosis-driven repair.

This shows that “formal contracts” need not be limited to theorem-like specifications. They can also encode **ordering constraints, object dependencies, and API usage rules** that define whether a generated program is executable. The structural verifier plays the same role as a formal contract checker: it ensures the output is safe to consume before the downstream tool is invoked.

The paper also demonstrates that verified refinement can reduce tool usage substantially while improving reliability, which suggests a broader design principle: if the contract is strong enough and the verifier is informative enough, then correctness can be achieved with much less runtime feedback.

Taken together, SEVerA, SpecSyn, and the EDA structural-verification paper show three complementary aspects of the same idea:
- **SEVerA** focuses on enforcing a known contract at runtime.
- **SpecSyn** focuses on generating and strengthening the contract itself.
- **EDA structural verification** focuses on verifying execution structure before tool use.

## Key properties
Generation wrapped in formal contracts and verified refinement typically aims for:

- **Correctness guarantees**: outputs satisfy a formal specification or structural constraint.
- **Composability**: contracts can be attached to individual calls inside larger programs.
- **Reliability under autonomy**: useful when outputs are consumed by downstream code.
- **Separation of concerns**: the model handles search or creativity, while the contract handles validity.
- **Semantic strength**: the generated contract is not only valid, but strong enough to support downstream verification.
- **Pre-execution safety**: structural failures are caught before tools are invoked.
- **Efficiency**: fewer runtime debugging iterations and fewer tool calls.

## Related ideas
This concept is closely related to:

- [[concepts/formal-methods]]
- [[concepts/verified-ai]]
- [[concepts/safe-agentic-systems]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-agents]]
- [[concepts/specification-generation]]
- [[concepts/iterative-refinement]]
- [[concepts/semantic-preserving-mutations]]
- [[concepts/structural-dependency-graph]]
- [[concepts/verifier-guided-synthesis]]
- [[concepts/tool-in-the-loop-debugging]]
- [[concepts/diagnosis-driven-repair]]
- [[concepts/trajectory-level-reflection]]
- [[concepts/uncertainty-aware-filtering]]

It also connects to broader patterns in constrained decoding, tool-use safety, and specification-driven generation.

## Summary
Generation wrapped in formal contracts and verified refinement turns a probabilistic model call into a **specification-respecting component**. In SEVerA, this enables self-evolving agents that can improve through learning while still guaranteeing that every emitted output satisfies the required contract. In SpecSyn, the same idea extends to generating and refining formal specifications so that the contract is not only enforced, but also made strong enough to support real-world program verification. In structural-verification EDA systems, the contract becomes a dependency graph that must hold before execution, showing that verified refinement can protect not just logical correctness but also executable structure.

See also: [[summaries/report-nsf-workshop-ai-8acef37f]]

See also: [[summaries/stabilizerbench-qec-d0824edc]]