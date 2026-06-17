---
sources: [summaries/kernel-safety-barriers-c3314f27.md, summaries/program-verified-tabularmath-76e40c59.md, summaries/neurosymbolic-smt-reasoning-fc67724a.md]
brief: Mix precise constraints with natural-language reasoning in one workflow.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/penalty-methods-2248
---

# Partial Formalization in Reasoning

Partial formalization is the idea that a reasoning problem can be split into two parts: a portion that can be expressed precisely in logic, constraints, or code, and a portion that remains naturally expressed in language, judgment, or ambiguity. Instead of forcing a task to be fully symbolic, this approach preserves the structure that already exists and lets a solver or learned model handle the rest alongside an LLM.

This concept is important for real-world tasks where the input is not cleanly formalized but still contains meaningful constraints. Many documents, policies, instructions, code artifacts, and moderation cases include explicit rules, implicit conditions, and language that is only partly machine-checkable. Partial formalization makes those hidden or incomplete constraints explicit enough to support structured reasoning.

## Why it matters

Traditional symbolic systems work best when the entire problem can be translated into a formal representation. That works well for mathematics, logic puzzles, and many program synthesis tasks, but it breaks down when natural language contains nuance, exceptions, or incomplete structure. Partial formalization fills that gap by recognizing that useful reasoning often happens in the middle ground between free-form language and full formal logic.

In practice, this allows systems to:

- represent explicit constraints without losing natural-language context
- combine learned judgment with symbolic consistency checking
- reason over documents, programs, and policies that are only partially formalizable
- improve robustness on tasks where exact translation into logic is impossible or unnatural
- support interactive refinement when users need to correct or localize mistakes

## In the source documents

The paper [[summaries/neurosymbolic-smt-reasoning-fc67724a]] presents **Logitext**, a neurosymbolic language for documents with partial logical structure. Its central contribution is to represent documents as **natural language text constraints (NLTCs)** and then integrate LLM-based constraint evaluation with **satisfiability modulo theory (SMT)** solving.

This is a clear example of partial formalization:

- some document content is encoded as constraints
- the constraints are not fully mathematical, but still structured
- the LLM evaluates or interprets textual conditions
- the SMT solver checks global consistency across those conditions

The result is a system that can reason jointly over text and logic without requiring complete formalization upfront.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0382__specification-guided-repair-of-arithmetic-errors-in-dafny-programs-using-llms]] shows a complementary form of partial formalization in program repair. It uses **Dafny specifications**—preconditions, postconditions, and invariants—as the formal part of the task, while an LLM handles candidate repair synthesis for arithmetic bugs. Here, the program is not treated as fully unconstrained text, but the repair problem is also not reduced to a purely symbolic search:

- formal specifications define the correctness target
- Hoare-logic reasoning localizes likely faults
- the LLM proposes fixes once the search is narrowed
- verification checks whether the repair satisfies the specification

This is partial formalization in code form: the parts that can be stated precisely are formalized, while the repair step remains flexible and model-driven. The approach highlights how [[concepts/formal-methods]] can constrain [[concepts/llm-program-synthesis]] without requiring the whole task to be solved symbolically.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0910__anpl-towards-natural-programming-with-interactive-decomposition]] extends this idea into an interactive programming workflow. ANPL decomposes a program into three parts: an input-output specification, a precise **sketch** for control and data flow, and natural-language **holes** to be filled by the LLM. Users can refine the result by editing the sketch, changing the hole descriptions, or adding examples to a hole and recursively turning it into a subproblem.

ANPL is another strong instance of partial formalization:

- the sketch formalizes the stable program structure
- the holes keep ambiguous or local implementation details in language
- recursion turns partially formalized submodules into smaller subproblems
- composition guarantees help preserve correctness across the full program
- the user can localize bugs without re-exposing the whole system to the LLM

This makes partial formalization not only a way to constrain reasoning, but also a way to support **interactive decomposition** and **incremental repair** in [[concepts/program-synthesis]], [[concepts/interactive-programming]], and [[concepts/llm-symbolic-hybrids]].

## Core properties

### 1. Selective formalization
Only the parts of the task that benefit from explicit structure are formalized. This avoids forcing every detail into a brittle symbolic representation.

### 2. Mixed textual-logical reasoning
Natural language remains part of the reasoning process instead of being treated only as raw input to be converted away.

### 3. Constraint-based coordination
Formal constraints provide a scaffold for consistency, while the language model handles interpretation and evaluation of less rigid pieces.

### 4. Repair and verification workflows
Partial formalization is especially powerful when a system must repair or validate artifacts against specifications, as in [[concepts/program-repair]] and [[concepts/verification-aware-programming]].

### 5. Interactive decomposition
Some tasks are best handled by progressively splitting them into smaller pieces, where each piece can be formalized just enough for reliable solving. ANPL shows that this can be done recursively with sketches and holes.

### 6. Broader applicability
This approach is especially relevant for domains such as moderation, law, policy, instructions, and program repair, where artifacts often have partial rules rather than complete formal specifications.

## Relation to neighboring concepts

Partial formalization sits between fully symbolic reasoning and unconstrained language modeling. It is closely related to:

- [[concepts/neurosymbolic-reasoning]]
- [[concepts/satisfiability-modulo-theory]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-hybrid-systems]]
- [[concepts/structured-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/formal-methods]]
- [[concepts/program-repair]]
- [[concepts/llm-program-synthesis]]
- [[concepts/verification-aware-programming]]
- [[concepts/interactive-programming]]
- [[concepts/decomposition]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/arc-benchmark]]

In program synthesis and ARC-style reasoning, similar ideas appear when a system must infer latent rules from examples while still using explicit constraints to guide search. Partial formalization is one way to make that hybrid process reliable.

## Takeaway

Partial formalization is a practical reasoning strategy for messy real-world problems: formalize what you can, keep the rest in language, and let symbolic and learned components cooperate rather than compete.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0195__kugelblitz-executable-cost-aware-design-space-exploration-for-programmable-packe]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0206__atlas-automated-toolkit-for-large-scale-verified-code-synthesis]]

See also: [[summaries/program-verified-tabularmath-76e40c59]]

See also: [[summaries/kernel-safety-barriers-c3314f27]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0261__recap-framework-v1-0-a-multi-layer-inheritance-architecture-for-evidence-synthes]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0283__even-with-ai-bijection-discovery-is-still-hard-the-opportunities-and-challenges-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0415__archxbench-a-complex-digital-systems-benchmark-suite-for-llm-driven-rtl-synthesi]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0437__from-provable-correctness-to-probabilistic-generation-a-comparative-review-of-pr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0503__type-constrained-code-generation-with-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0690__adaptive-language-guided-abstraction-from-contrastive-explanations]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0734__higher-order-specifications-for-deductive-synthesis-of-programs-with-pointers-ex]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0910__anpl-towards-natural-programming-with-interactive-decomposition]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0921__chatgpt-for-gtfs-benchmarking-llms-on-gtfs-understanding-and-retrieval]]