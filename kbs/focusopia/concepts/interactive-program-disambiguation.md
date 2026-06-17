---
sources: [summaries/controllable-code-completion-d81d695c.md, summaries/trace-guided-test-synthesis-c960d4a2.md, summaries/multiple-choice-query-synthesis-069c06e0.md]
brief: Human-in-the-loop methods that resolve synthesis ambiguity with targeted user input.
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
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Interactive Program Disambiguation

Interactive program disambiguation is a human-in-the-loop approach for resolving ambiguity in program specifications by asking targeted questions during synthesis or inference. Rather than guessing from incomplete examples or underspecified natural-language prompts, the system elicits just enough intent from the user to converge on the intended behavior.

## What it solves

Program synthesis systems often face ambiguous inputs: a small set of examples, a partial specification, or a high-level natural-language request may correspond to multiple candidate programs. Interactive disambiguation reduces that uncertainty by querying the user for additional intent signals.

Common goals include:

- reducing ambiguity among candidate programs
- improving synthesis reliability
- minimizing user effort
- preserving interpretability of the interaction
- making example-based communication more effective when examples are sparse or incomplete

## Core interaction patterns

Interactive disambiguation can take several forms:

- **label-based clarification**: the user provides more examples or annotations
- **choice-based clarification**: the user selects among candidate behaviors
- **counterexample-driven refinement**: the system proposes a behavior and the user rejects it
- **structured query synthesis**: the system generates a question optimized to distinguish programs
- **language-to-program clarification**: the system converts a natural-language request into a structured intermediate representation, then asks for confirmation or selection
- **pragmatic example interpretation**: the system infers user intent from examples by reasoning about what examples are most informative rather than treating them as purely literal constraints

The source documents emphasize two especially important variants:

1. **multiple-choice query synthesis**, where the system offers a small set of high-level behavioral options and the user simply chooses the intended one
2. **pragmatic communication in programming-by-example**, where the system improves the usability of example-based specification by interpreting examples through a model of likely user intent

## Why multiple-choice and pragmatic queries matter

Traditional label collection can be error-prone and may not capture user intent well. Multiple-choice interaction addresses that by making the task easier for the user while keeping the answer semantically meaningful for the system.

In that formulation:

- each option represents a cluster of semantically similar programs
- each choice is grounded in a formal description, such as a [[concepts/hoare-triples]]-style characterization
- the query can be evaluated for [[concepts/active-learning]] value, interpretability, and informativeness

Pragmatic communication extends this idea from explicit choice questions to example-based synthesis. Instead of requiring the user to enumerate many positive and negative examples, the synthesizer models how a cooperative user would communicate the target program. In the regular expression setting, this approach significantly improved usability:

- users successfully communicated a target regex with **positive examples alone** much more often with a pragmatic synthesizer
- the reported success rate was **95%** versus **51%** for a non-pragmatic synthesizer
- users needed **57% fewer examples** on average

This shows that disambiguation does not always require explicit question-and-answer interaction; sometimes the system can resolve intent by interpreting examples more intelligently.

## Symbolic structure and query design

Interactive program disambiguation is strongest when the ambiguity can be represented symbolically. The system can then synthesize questions that separate candidates using properties of the latent program space rather than asking users to inspect raw implementations.

That makes it closely related to:

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/domain-specific-languages]]

In these settings, a good question is not just informative; it is also grounded in a formal abstraction that the system can reason over. Pragmatic synthesis adds another layer: the system uses a model of communication itself to infer which example set is most likely to identify the intended program.

## Connection to motion planning and video generation

The LAMP paper extends the same basic idea into a generative media setting. Instead of disambiguating abstract code, LAMP uses an [[concepts/llm-symbolic-hybrids|LLM]] as a motion planner that translates natural-language descriptions into explicit motion programs.

Key implications for this concept:

- a natural-language request can be ambiguous about object motion, camera motion, or both
- a motion-specific [[concepts/domain-specific-languages|DSL]] can make the intended behavior explicit
- the system can resolve user intent by mapping language to a structured motion program before execution
- deterministic translation from program to trajectory creates a clearer interface for control and verification

LAMP therefore shows that interactive program disambiguation is not limited to classical code synthesis. It also applies to controllable video generation, where the user’s intent must be converted into a precise symbolic form before rendering.

## Key properties of a good disambiguation system

A strong interactive disambiguation method typically aims to balance several factors:

- **informativeness**: how much the query reduces the candidate space
- **clarity**: whether the user can understand the options quickly
- **efficiency**: whether the system converges in few rounds
- **robustness**: whether it works across symbolic and [[concepts/neurosymbolic-systems]] settings
- **executability**: whether the chosen interpretation can be deterministically compiled into an action, program, or trajectory
- **usability**: whether users can successfully express intent with low cognitive load, even when only positive examples are available

The source documents show that query synthesis and pragmatic interpretation can be designed to optimize these properties simultaneously.

## Connection to program synthesis

This concept sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and user interaction. It is especially relevant when synthesis must infer intent from partial evidence and where correctness depends on capturing hidden constraints in the user’s goal.

The broader lesson is that synthesis systems become more useful when they can:

1. represent uncertainty explicitly
2. ask targeted questions or interpret examples pragmatically
3. map user choices into symbolic structure
4. compile that structure into a concrete result

Socrates demonstrates this for program disambiguation through multiple-choice questioning. LAMP demonstrates the same design principle in motion planning for video generation, where natural language is turned into a structured motion program that can be executed deterministically. The regex study shows that pragmatic reasoning can also improve the usability of ordinary programming-by-example tasks by reducing the need for extra constraints.

## Related ideas

- [[summaries/multiple-choice-query-synthesis-069c06e0]]
- [[summaries/trace-guided-test-synthesis-c960d4a2]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0098__quokka-accelerating-program-verification-with-llms-via-invariant-synthesis]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0969__the-usability-of-pragmatic-communication-in-regular-expression-synthesis]]
- [[concepts/active-learning]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/neurosymbolic-systems]]
- [[concepts/hoare-triples]]
- [[concepts/controllable-video-generation]]
- [[concepts/motion-control]]
- [[concepts/programming-by-example]]
- [[concepts/pragmatic-communication]]

## Takeaway

Interactive program disambiguation turns uncertain synthesis into a guided conversation, using carefully chosen questions and structured representations to reveal intent and converge on the right executable interpretation efficiently. Pragmatic communication shows that this can also happen implicitly: by interpreting sparse examples in a user-centered way, the system can make synthesis substantially more usable.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0104__lamp-language-assisted-motion-planning-for-controllable-video-generation]]

See also: [[summaries/controllable-code-completion-d81d695c]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0617__synapse-symbolic-neural-aided-preference-synthesis-engine]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0837__generative-explanations-for-program-synthesizers]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0969__the-usability-of-pragmatic-communication-in-regular-expression-synthesis]]