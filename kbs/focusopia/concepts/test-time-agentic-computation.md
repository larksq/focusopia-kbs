---
sources: [summaries/clarify-first-cad-agents-cfd6b87d.md, summaries/ens-cgp-geometry-447a6b49.md, summaries/tablenet-autonomous-tables-47d88d5e.md, summaries/value-driven-drafting-memory-1f2ce03b.md, summaries/cap-x-robot-manipulation-72db79db.md]
brief: Inference-time computation that improves agents through search, feedback, and revision
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Test-Time Agentic Computation

## Definition
Test-time agentic computation is the practice of improving an agent’s behavior during inference by giving it more opportunities to think, act, inspect, revise, retrieve, ask clarifying questions, search, and coordinate before committing to a final answer or action.

Instead of relying only on model weights or offline training updates, the system spends additional compute at test time through multi-step reasoning, tool use, feedback loops, memory retrieval, clarification, iterative search, and ensemble-style deliberation. This is especially useful when tasks are fragile, under-specified, data-scarce, interactive, or require grounding in the environment.

## Core idea
The key premise is that some failures are not caused only by missing knowledge. They can also come from insufficient inference-time search, verification, correction, or specification repair.

By increasing the amount of structured work an agent performs while solving a task, the system can often recover performance that would otherwise require additional training, handcrafted abstractions, or domain-specific supervision. In some settings, the agent can also compensate for a data wall by reusing, ranking, and refining experience at inference time instead of learning everything from scratch.

This pattern includes general-purpose deliberation as well as interactive synthesis loops. For example, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0414__codearc-benchmarking-reasoning-capabilities-of-llm-agents-for-inductive-program-]] introduces CodeARC, where an agent probes a hidden function, synthesizes candidate programs, and uses differential testing feedback to refine its hypotheses. That is a strong instance of test-time agentic computation because the agent improves by actively querying the environment and correcting itself during inference.

The same pattern appears in optimization modeling. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0480__optibench-meets-resocratic-measure-and-improve-llms-for-optimization-modeling]] introduces OptiBench, where models must solve realistic optimization problems by calling a code solver for exact numerical answers. The benchmark emphasizes inference-time structure over raw generation. Its companion method, ReSocratic, also shifts work into a structured synthesis loop: it first constructs optimization demonstrations step by step, then back-translates them into questions for training data generation. That is another form of test-time agentic computation in the broader sense of reasoning through a problem structure before producing the final surface form.

A related but more design-oriented example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0601__dynex-dynamic-code-synthesis-with-structured-design-exploration-for-accelerated-]]. DynEx improves exploratory programming by inserting a structured design exploration stage before code synthesis. It uses a Design Matrix to explore the solution space, then generates code step by step with user approval after each increment. This is test-time agentic computation applied to creative coding: the agent spends inference-time effort on design discovery and incremental refinement rather than jumping directly to implementation.

A complementary program-synthesis example is [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0777__bayesian-program-learning-by-decompiling-amortized-knowledge]]. In that work, DreamCoder’s neural search policy is used not only to reduce search breadth, but also to improve library learning by "decompiling" amortized knowledge into reusable program components. The result is a stronger form of inference-time structure: the system uses what it learned during search to improve the abstractions it will search over next. This connects test-time computation to abstraction discovery, not just to answer generation.

Common forms of this pattern include:
- multi-turn interaction
- structured execution feedback
- self-correction after errors
- visual differencing or state comparison
- automatic skill synthesis
- memory retrieval guided by learned value estimates
- clarifying questions before synthesis
- ensemble reasoning across multiple attempts
- multi-agent search over candidate solutions
- interactive program induction with feedback oracles
- solver-assisted reasoning for exact outputs
- stepwise construction of latent structure before finalization
- structured design exploration before code generation
- inference-time abstraction learning from search traces

## Why it matters
This concept matters because it changes the performance ceiling of agents without changing the base model.

It is especially valuable when:
- the task requires sequential decisions
- the environment provides feedback after actions
- the agent must recover from intermediate mistakes
- abstractions are missing or too weak
- success depends on grounding in perception, execution, or exact computation
- training data is scarce or expensive to obtain
- user intent may be ambiguous or internally inconsistent
- the problem is better solved by iterative hypothesis testing than one-shot generation
- reliability matters more than one-shot speed
- exact numerical correctness matters more than fluent explanation
- good design must be discovered before code is committed
- useful abstractions can be inferred from the way search unfolds

In practice, more inference-time reasoning can make systems more robust, more reliable, and less dependent on handcrafted scaffolding. It can also help agents adapt to niche domains where a generic model has not seen enough examples to develop strong priors.

The CodeARC result reinforces this point in the program-synthesis setting: static benchmark protocols are often too forgiving or too artificial, while interactive feedback exposes whether an agent can actually infer a hidden program. In that regime, the ability to query, compare, and revise becomes central to success.

OptiBench makes a similar case for optimization modeling. Real optimization problems are not just text completion tasks; they often require forming a precise formulation and then delegating the numerical solve to external computation. This pushes the agent toward a more agentic inference pattern: understand the task, translate it into a formal model, use a solver, and return an exact answer. ReSocratic complements this by showing that structured intermediate demonstrations can be synthesized first and converted into supervision later, reducing reliance on scarce human-written examples.

DynEx shows that the same principle applies to exploratory programming and design work. When the agent is forced to separate design exploration from code emission, it can discover more varied and more complex solutions than a direct one-shot generation baseline. The extra inference-time structure is not only about correctness; it is also about better problem framing and richer search over design alternatives.

DreamCoder’s library-learning result adds another important dimension: test-time computation can also improve the internal abstraction inventory of the system. Rather than treating search traces as disposable, the model can use them to learn better program components. That makes inference-time effort useful not only for solving the current task, but also for discovering better reusable structure for future tasks.

## Mechanisms
### 1. Multi-turn refinement
The agent revisits its own plan after observing partial outcomes. Each round can narrow uncertainty or fix an earlier mistake.

### 2. Execution feedback loops
The environment returns signals from running code or actions, and the agent uses that signal to revise the next attempt.

### 3. Visual differencing
For embodied or visual tasks, the agent compares before-and-after states to detect whether the intended effect happened.

### 4. Skill synthesis
The agent may invent a reusable procedure or subroutine when it notices repeated patterns.

### 5. Value-guided memory retrieval
The agent learns which memories are most useful for the current stage of the task, rather than retrieving only by surface similarity.

### 6. Clarification before synthesis
The agent audits an ambiguous specification, asks targeted questions, and only then produces an executable output.

### 7. Ensemble reasoning
Multiple candidate solutions are generated and compared, with the best one selected or merged.

### 8. Multi-agent localization and search
Different agents can specialize in identifying where a fault is likely to live, then hand off those candidates to a patch generator or verifier.

### 9. Interactive program induction
The agent probes a hidden function or system, observes outputs, and uses differential testing or other feedback to converge on the correct program.

### 10. Solver-assisted optimization reasoning
The agent formulates an optimization problem, invokes an external solver, and uses the solver output to produce precise numerical answers.

### 11. Stepwise structure synthesis
The agent builds a formal demonstration or latent representation incrementally before converting it into the final user-facing question or task instance.

### 12. Structured design exploration
The agent enumerates candidate designs before implementation, often with an explicit matrix, checklist, or scaffold that helps compare alternatives prior to code generation.

### 13. Inference-time abstraction learning
The agent extracts reusable components, heuristics, or libraries from the traces of its own search, improving future search depth as well as search breadth.

## Connection to CaP-X
The CaP-X framework uses this idea as one of its major findings. In [[summaries/cap-x-robot-manipulation-72db79db]], the authors show that performance on robot manipulation tasks improves when agents are allowed to spend more test-time computation through:
- multi-turn interaction
- structured execution feedback
- visual differencing
- automatic skill synthesis
- ensembled reasoning

This is a key reason why CaP-Agent0 can recover strong reliability even when operating over low-level primitives. The result suggests that some of the burden usually placed on training or human-crafted abstractions can instead be moved into richer inference-time reasoning.

## Connection to EvoKernel
The idea also appears in [[summaries/value-driven-drafting-memory-1f2ce03b]], where EvoKernel applies a value-driven memory strategy to kernel synthesis on data-scarce NPUs.

EvoKernel treats synthesis as a memory-based reinforcement learning process and uses stage-specific retrieval to support two different inference-time goals:
- **cold-start drafting**, where the agent must quickly produce a feasible initial kernel
- **continual refining**, where the agent iteratively improves correctness and latency

Its value-driven retrieval mechanism ranks prior experiences by their utility for the current objective, and cross-task memory sharing helps transfer insight from simpler operators to harder ones. This is another example of inference-time computation replacing some of the work that would otherwise need to be learned through large amounts of task-specific training.

Compared with purely generic test-time search, EvoKernel adds a more selective form of reasoning: the agent not only thinks longer, but also decides which past experiences are worth reusing for the current stage of the task.

## Connection to ProCAD
A more specification-oriented version of this pattern appears in [[summaries/clarify-first-cad-agents-cfd6b87d]]. There, ProCAD improves text-to-CAD generation by inserting a proactive clarification stage before code synthesis.

Instead of blindly generating CadQuery from an ambiguous prompt, the system first audits the specification and asks targeted questions only when needed to make the request self-consistent. This is a useful extension of test-time agentic computation because the extra inference-time work is not just search or revision, but **active disambiguation**:
- detect missing dimensions
- resolve conflicting constraints
- prevent hallucinated geometric details
- pass a clarified spec to the coding agent

ProCAD shows that spending compute on clarification can improve robustness while keeping interaction overhead low. In broader terms, it demonstrates that test-time agentic computation can include not only reasoning over a solution, but also reasoning over the problem statement itself.

## Connection to R3A
The same principle appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0282__r3a-reliable-rtl-repair-framework-with-multi-agent-fault-localization-and-stocha]]. R3A applies test-time agentic computation to RTL repair by combining multi-agent fault localization with stochastic Tree-of-Thoughts patch generation.

Rather than relying on a single deterministic repair attempt, R3A samples candidate search states using a heuristic that balances exploration and exploitation. The framework first narrows the search space by identifying likely fault locations, then repeatedly explores and validates patch candidates until it finds a reliable solution.

This makes R3A a strong example of test-time agentic computation in a high-stakes engineering domain:
- **multi-agent localization** reduces uncertainty about where to intervene
- **stochastic search** increases coverage of plausible fixes
- **validation during search** improves reliability under long RTL contexts and waveform inputs
- **repair success at inference time** substitutes for brittle fixed-template APR methods

R3A shows that extra inference-time structure can outperform both traditional program repair and direct LLM patching when the problem requires both semantic understanding and disciplined search.

## Connection to OptiBench and ReSocratic
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0480__optibench-meets-resocratic-measure-and-improve-llms-for-optimization-modeling]] extends the same logic to optimization modeling.

OptiBench requires models to solve end-to-end optimization problems rather than answer isolated math questions. The model must understand the task, construct a formal problem representation, and call a code solver for exact values. This is test-time agentic computation because the system is not merely generating a response; it is orchestrating a reasoning-and-execution pipeline to reach a correct result.

ReSocratic adds a complementary synthesis strategy for data generation. Instead of starting from questions and asking the model to answer them directly, it first synthesizes structured optimization demonstrations step by step and then back-translates them into questions. This creates a form of inference-time structure building that is then reused for supervised fine-tuning.

Key implications:
- realistic optimization problems need structured reasoning plus external computation
- exact numerical outputs are better handled through solver-assisted inference
- stepwise synthesis can produce higher-quality training data than direct question-to-answer generation
- test-time structure can bridge the gap between smaller open-source models and stronger closed-source systems

OptiBench and ReSocratic therefore show that test-time agentic computation is not limited to search or repair. It can also be used to formalize a problem, create latent demonstrations, and route execution through the right computational tools before producing the final answer.

## Connection to DynEx
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0601__dynex-dynamic-code-synthesis-with-structured-design-exploration-for-accelerated-]] extends the same logic to design exploration in exploratory programming.

DynEx introduces a structured Design Matrix to help users explore the space of possible solutions before coding. Code is then generated sequentially, with approval checkpoints after each step. This makes the agent’s inference process more deliberative and more inspectable:
- the design must be explored before implementation
- code is produced in modular increments
- users can interrupt or redirect the synthesis path early
- the system can surface more varied prototypes than a direct baseline

DynEx is important because it broadens the scope of test-time agentic computation beyond classical reasoning and repair tasks. It shows that extra inference-time structure can improve not only correctness and robustness, but also creativity, design breadth, and iteration quality in front-end prototyping.

## Connection to CodeARC
[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0414__codearc-benchmarking-reasoning-capabilities-of-llm-agents-for-inductive-program-]] extends the same logic to inductive program synthesis.

CodeARC proposes an interactive benchmark where the agent interacts with a hidden target function by querying it with new inputs, synthesizing candidate programs, and refining the solution using a differential testing oracle. This is important because it turns program synthesis into a live inference process instead of a static prediction task.

Key aspects of the CodeARC setting:
- the agent must infer a function from examples and interaction
- oracle feedback reveals when a candidate is wrong
- repeated query-and-revise cycles encourage self-correction
- the benchmark includes 1114 functions, making it large enough to test general behavior
- among 18 evaluated models, o3-mini achieves the best success rate at 52.7%
- fine-tuning LLaMA-3.1-8B-Instruct on curated synthesis traces yields up to a 31% relative gain

CodeARC is a particularly clear example of test-time agentic computation because the performance gain does not come from a larger offline dataset alone. Instead, it comes from giving the agent more chances to reason, test, and revise during inference. The benchmark suggests that interactive feedback loops are not merely helpful extras; they may be essential for difficult [[concepts/inductive-program-synthesis]] and [[concepts/symbolic-reasoning]] tasks.

## Connection to Bayesian Program Learning and DreamCoder
The new DreamCoder paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0777__bayesian-program-learning-by-decompiling-amortized-knowledge]] adds an important abstraction-learning angle to this concept.

DreamCoder already amortizes search by training a neural policy that narrows the search space while solving tasks. It also learns a program library that compresses recurring solutions into reusable components. The paper’s contribution is to use the neural policy itself as a source of evidence for library learning: the amortized knowledge that helps search breadth is also used to "decompile" and recover useful abstractions.

This matters for test-time agentic computation because it shows that inference-time work can reshape the agent’s internal symbolic substrate, not just the current answer. The agent is not only searching more efficiently; it is also discovering better reusable programs from the traces of its own search.

That makes the system’s inference loop doubly useful:
- search policy reduces the breadth of candidate programs
- library learning reduces the depth of future search by compressing recurring structure
- stronger generalization emerges when fewer example solutions are available

In this sense, DreamCoder exemplifies a higher-order form of test-time agentic computation: the agent uses the act of solving to improve the abstractions it will use for later solving. This links the concept directly to [[concepts/amortized-inference]], [[concepts/abstraction-learning]], and [[concepts/program-synthesis]].

## Relation to other concepts
Test-time agentic computation overlaps with several related ideas:
- [[concepts/program-synthesis]]: the agent searches for executable programs during inference
- [[concepts/symbolic-reasoning]]: the agent uses explicit intermediate structure and checks
- [[concepts/abstraction-learning]]: better abstractions may be discovered on the fly
- [[concepts/code-as-policy]]: code becomes the action representation
- [[reinforcement learning with verifiable rewards]]: feedback can support better choices over time
- [[concepts/symbolic-neural-hybrids]]: reasoning combines model outputs with structured execution
- [[memory-based reasoning]]: past episodes are retrieved and reused as part of inference
- [[interactive reasoning]]: the system asks questions or revises based on external feedback
- [[automatic program repair]]: code fixes are generated and validated during inference
- [[tree-of-thoughts]]: candidate solutions are explored as a search tree
- [[concepts/fault-localization]]: likely error regions are inferred before patching
- [[inductive-program-synthesis]]: hidden functions are learned from examples and interaction
- [[optimization-modeling]]: problems are formalized and solved with external optimization tools
- [[solver-assisted reasoning]]: exact computation is delegated to a symbolic or numeric engine
- [[structured data reasoning]]: the model reasons over tables, constraints, and formatted demonstrations
- [[interactive prototyping]]: design alternatives are tested and refined before committing to implementation
- [[concepts/design-space-exploration]]: the agent searches across candidate designs instead of producing one answer immediately
- [[concepts/amortized-inference]]: learned search heuristics are repurposed across tasks
- [[learning abstractions]]: inference traces can become reusable program components

## Tradeoffs
Using more reasoning and interaction at inference time improves robustness, but it also has costs:
- higher latency
- more token or compute usage
- more complex orchestration
- potential over-search or redundant reasoning
- memory management challenges when retrieval is involved
- user friction if clarification is overused
- benchmark mismatch if the task setup is too artificial or too static
- solver dependency when exact answers require external computation
- design exploration overhead if the space is too large or underconstrained
- abstraction-learning loops may complicate the separation between inference and training

The design challenge is to spend extra computation where it matters most, rather than making every decision expensive.

## Summary
Test-time agentic computation is a practical strategy for boosting agent performance through richer execution-time search, interaction, verification, memory reuse, clarification, and solver use. In CaP-X, it helps bridge the gap between low-level primitives and reliable manipulation performance. In EvoKernel, it helps overcome the data wall in NPU kernel synthesis by turning inference-time memory retrieval into a stage-aware optimization process. In ProCAD, it shows that clarifying an ambiguous specification before synthesis can dramatically reduce invalid outputs in text-to-CAD generation. In R3A, it powers reliable RTL repair by combining multi-agent fault localization with stochastic Tree-of-Thoughts patch generation. In CodeARC, it enables inductive program synthesis by letting agents probe hidden functions and iteratively refine candidate programs under differential testing feedback. In OptiBench and ReSocratic, it extends to optimization modeling by requiring solver-assisted inference and stepwise demonstration synthesis. In DynEx, it supports exploratory programming by structuring design-space exploration before stepwise code generation. In DreamCoder, it even feeds back into abstraction discovery by decompiling amortized search knowledge into better program libraries. Together, these examples show that smarter test-time computation can compensate for weaker priors, reduce dependence on training data, and help agents discover, repair, formalize, or reuse useful structure when solving hard tasks.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0128__reinforcement-learning-with-learned-gadgets-to-tackle-hard-quantum-problems-on-r]]

See also: [[summaries/tablenet-autonomous-tables-47d88d5e]]

See also: [[summaries/ens-cgp-geometry-447a6b49]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0194__tritonrl-training-llms-to-think-and-code-triton-without-cheating]]

See also: [[summaries/clarify-first-cad-agents-cfd6b87d]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0227__challenges-opportunities-with-llm-assisted-visualization-retargeting]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0271__prism-an-agentic-multimodal-benchmark-for-scientific-reasoning-via-python-ground]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0282__r3a-reliable-rtl-repair-framework-with-multi-agent-fault-localization-and-stocha]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0293__poe-world-compositional-world-modeling-with-products-of-programmatic-experts]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0381__klear-codetest-scalable-test-case-generation-for-code-reinforcement-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0414__codearc-benchmarking-reasoning-capabilities-of-llm-agents-for-inductive-program-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0436__executable-functional-abstractions-inferring-generative-programs-for-advanced-ma]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0656__agentless-demystifying-llm-based-software-engineering-agents]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0667__instructive-code-retriever-learn-from-large-language-model-s-feedback-for-code-i]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0678__learning-to-solve-abstract-reasoning-problems-with-neurosymbolic-program-synthes]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0777__bayesian-program-learning-by-decompiling-amortized-knowledge]]