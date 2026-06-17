---
sources: [summaries/sempipes-semantic-operators-dcf34ec2.md, summaries/bioinspired123d-modeling-d8307605.md, summaries/verified-transformer-programs-69f72a87.md, summaries/dependent-type-unification-753b1bd6.md, summaries/arc-abstraction-atlas-a0cfa409.md, summaries/gift-image-to-cad-b8008d14.md]
brief: Using search outputs as reusable supervision to reduce future reasoning cost.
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

# Search Amortization

## Concept
**Search amortization** is the practice of converting expensive inference-time exploration, rejection, refinement, or synthesis into reusable training signal. Rather than treating test-time compute as disposable, the system captures useful outcomes from search and folds them back into model parameters, so part of the reasoning cost is paid once and reused many times.

This concept is especially important in structured prediction, ARC-style reasoning, tabular ML pipeline synthesis, molecular design, and program synthesis, where finding a correct output often requires trying many candidates, validating them, and learning from both successes and near-misses. It also appears in systems that combine [[concepts/evolutionary-search]], [[concepts/hindsight-learning]], [[concepts/self-improvement-loops]], [[concepts/llm-code-synthesis]], [[concepts/hybrid-symbolic-ai]], and [[concepts/black-box-optimization]].

A closely related but distinct pattern is **training-free adaptation**: instead of updating weights, the system uses search and synthesis at runtime to adapt behavior directly. [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0288__tapas-are-free-training-free-adaptation-of-programmatic-agents-via-llm-guided-pr|TAPA]] shows this runtime-adaptive side of the same design space, where an LLM dynamically synthesizes and refines modular programs for each logical primitive without retraining. That work complements amortization by showing how search can also be used to adapt symbolic action spaces on the fly.

## Why it matters
Reasoning systems often face a simple tradeoff:

- **More inference compute** can improve output quality at test time.
- **More training signal** can improve the model so it needs less search later.

Search amortization bridges these two. The model uses inference-time search not only to answer the current query, but also to generate supervision for later queries. Over time, this can:

- reduce repeated search cost,
- improve robustness on hard examples,
- enlarge the effective training set without new human labels,
- transfer search heuristics into model parameters,
- make the generator itself better at supporting future search.

The ARC-AGI living survey reinforces why this matters. Across many approaches and benchmark versions, program synthesis, neuro-symbolic, and neural systems all show substantial drops from ARC-AGI-1 to ARC-AGI-2. That pattern suggests that simply spending more compute at inference time does not solve the underlying bottleneck: **compositional generalization** remains hard. The survey also notes that cost can fall dramatically, but those gains may come from reduced test-time parallelism rather than genuine reasoning efficiency. In that setting, amortization becomes appealing because the system is not just searching harder every time; it is trying to **internalize** what search discovers.

## How it works
A typical amortization loop includes:

1. **Search or proposal at inference time**
   - The system samples, mutates, ranks, composes, or refines candidate solutions.
   - This can be stochastic, evolutionary, rejection-based, guided by execution feedback, or driven by symbolic program synthesis.

2. **Validation or scoring**
   - Candidate outputs are judged by a verifier, simulator, geometric score, execution result, property filter, or task-specific metric.
   - The system identifies useful solutions, near-misses, or promising partial traces.

3. **Conversion into training examples**
   - Successful candidates become problem-solution pairs.
   - Near-misses may be transformed into synthetic supervision.
   - Search traces may be distilled into refinement targets.
   - Modular subprograms or primitive-level procedures may be stored as reusable training targets.

4. **Parameter updates**
   - The model is fine-tuned on the gathered examples.
   - Future inference becomes cheaper or more effective because the model has internalized part of the search behavior.

The quality of the feedback matters. If the validation signal is weak, the model may learn from noisy examples. If it is strong, the system can bootstrap better reasoning behavior with little extra annotation.

A useful variant is to learn a **surrogate model of search behavior** from LLM completions. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0651__hysynth-context-free-llm-approximation-for-guiding-program-synthesis|HYSYNTH]], the system uses LLM completions for a synthesis task to train a task-specific, context-free approximation that guides symbolic program search. This is a form of amortization at the level of the search prior: instead of learning only from final solved programs, the system compresses the LLM’s candidate distribution into a reusable guide for later synthesis. The result is a hybrid route between purely neural sampling and purely symbolic enumeration, and it illustrates that search amortization can work not only by distilling completed solutions, but also by distilling **which parts of the search space are worth exploring**.

## In the source documents
In [[summaries/gift-image-to-cad-b8008d14]], the GIFT framework applies this idea to image-to-CAD program synthesis.

That paper shows how geometric feedback can turn inference-time exploration into new training samples. Two mechanisms illustrate the pattern:

- **Soft-Rejection Sampling (GIFT-REJECT):** retains diverse high-fidelity programs even when they do not exactly match the ground truth, as long as they satisfy geometric quality criteria.
- **Failure-Driven Augmentation (GIFT-FAIL):** transforms near-miss predictions into synthetic training examples, letting the model learn from its own mistakes.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0134__self-improving-language-models-for-evolutionary-program-synthesis-a-case-study-o]], the SOAR framework applies the same broad idea to ARC-AGI using an evolutionary loop.

SOAR alternates between:

- **Evolutionary search**, where an LLM samples and refines candidate solutions,
- **Hindsight learning**, where search attempts are converted into valid problem-solution pairs for fine-tuning.

This creates a self-improving cycle: the search process generates data, and that data improves the model’s ability to sample and refine future candidates. The paper reports stronger performance across model scales and iterations, plus test-time adaptation that reaches 52% of the public test set. This is a clear example of [[concepts/test-time-compute]] being converted into reusable learning signal.

[[summaries/sempipes-semantic-operators-dcf34ec2]] extends the same logic into tabular machine learning pipelines.

SemPipes defines semantic data operators in natural language and then synthesizes custom operator implementations during training based on the data, the operator instruction, and the pipeline context. Its runtime uses LLM-based code synthesis guided by evolutionary search to optimize data operations. This means that expensive exploration over operator implementations is not just used once to solve a particular pipeline step; it is folded into a declarative system that can improve future pipelines as the synthesized operators are reused. In this sense, SemPipes is a strong example of search amortization outside classic ARC-style tasks: it converts search over pipeline code into reusable semantic operators that simplify workflows and improve predictive performance.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]] shows a related pattern in molecular discovery.

PrexSyn is a decoder-only transformer trained on a billion-scale stream of synthesizable pathways paired with molecular properties. Its learned property-pathway mappings let users express **composite property queries** with logical operators and generate molecules that satisfy those conditions. The model can also optimize molecules against black-box oracle functions through iterative query refinement. This is not search amortization in the classical ARC sense, but it is closely related: expensive exploration over synthesizable chemical space is turned into a reusable model that can later answer structured property queries directly. In other words, the system amortizes pathway search into a programmable generation interface for [[concepts/chemical-space-exploration]] and [[concepts/constraint-driven-generation]].

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0288__tapas-are-free-training-free-adaptation-of-programmatic-agents-via-llm-guided-pr]] adds an important adjacent pattern.

TAPA does not primarily amortize search into trained weights; instead, it uses an LLM to **adapt symbolic action programs at runtime**. The system treats high-level actions as logical primitives and synthesizes modular programs for them on demand. This decouples strategic intent from execution and allows a meta-agent to operate over an interpretable action space while the LLM dynamically composes and refines the underlying symbolic programs. The result is a different route to efficiency: not only learning from search after the fact, but also using program synthesis to reconfigure action execution in dynamic environments. The paper’s cybersecurity and swarm-control results suggest that modular primitive-level synthesis can preserve reliability under changing conditions, which makes it a useful companion concept to search amortization.

[[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0321__once-upon-an-input-reasoning-via-per-instance-program-synthesis]] broadens the picture from training loops to per-example routing.

PIPS, or **Per-Instance Program Synthesis**, generates and refines a program for each input instance using structural feedback, without relying on task-specific guidance or explicit test cases. It also introduces a confidence metric that decides whether to use direct inference or program synthesis on a per-instance basis. This is not amortization in the strict sense of turning search into training data, but it is closely related: the system spends compute selectively, applying search only where it is likely to pay off. Across three frontier LLMs and 30 benchmarks, including all BBEH tasks, visual question answering, relational reasoning, and mathematical reasoning, PIPS improves absolute harmonic mean accuracy by up to 8.6% over PoT and 9.4% over CoT, while reducing undesirable program generations by 65.1% on algorithmic tasks versus PoT with Gemini-2.0-Flash. The result shows a complementary design point in which search is not merely amortized later, but **deployed adaptively now**.

The ARC-AGI survey extends the same lesson at a broader field level. It shows that the best systems increasingly rely on **test-time adaptation and refinement loops**, but that the hard parts of ARC still involve **compositional reasoning** and **interactive learning**. It also reports that ARC Prize 2025 winners needed large synthetic datasets to reach only modest performance on ARC-AGI-2, implying that search can be powerful, but that search alone is not enough unless its discoveries are effectively amortized into the model.

## Key properties
Search amortization usually involves:

- **A search or proposal process** at inference time
- **A validator or scoring signal** to judge candidate outputs
- **Selection of useful candidates, traces, or failures**
- **Conversion into synthetic supervision**
- **Parameter updates** that absorb the benefit of the search

The strongest versions of this pattern do more than distill one best answer. They also capture:

- refinement trajectories,
- partial solutions,
- failure cases,
- diverse valid programs,
- task-specific heuristics discovered during search.

That makes the learned model better not only at recall, but at participating in the next round of search.

## Relationship to ARC-style reasoning
ARC-style tasks are a particularly strong test case for search amortization because they require more than pattern matching. They stress:

- [[concepts/abstraction-learning]]
- [[concepts/compositional-generalization]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/neuro-symbolic-ai]]

The ARC survey’s main finding is that these capabilities remain difficult across paradigms, even as peak scores and cost efficiency improve. That means amortizing search is not just a cost-saving trick; it is one of the few ways systems can try to convert fleeting test-time discoveries into persistent capability.

In this sense, search amortization sits between exploration and learning: it uses inference-time search to discover structure, then trains the model to recover that structure more directly in the future.

## Related ideas
This concept is closely related to:
- [[concepts/test-time-compute]]
- [[concepts/bootstrapping]]
- [[concepts/data-augmentation]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/vision-to-program]]
- [[concepts/arc-style-problem-solving]]
- [[concepts/evolutionary-search]]
- [[concepts/hindsight-learning]]
- [[concepts/self-improvement-loops]]
- [[concepts/compositional-generalization]]
- [[concepts/abstraction-learning]]
- [[concepts/llm-code-synthesis]]
- [[concepts/hybrid-symbolic-ai]]
- [[concepts/chemical-space-exploration]]
- [[concepts/constraint-driven-generation]]
- [[concepts/programmatic-agents]]
- [[concepts/runtime-adaptation]]
- [[concepts/dynamic-environments]]

It also overlaps with systems that learn from self-generated traces, search-guided supervision, execution feedback, verifier-filtered candidate sets, synthetic example generation, and property-conditioned generation.

## Takeaway
Search amortization turns expensive reasoning into a long-term asset: the model uses search to discover better examples today so it can need less search tomorrow.

## Related Documents
- [[summaries/arc-abstraction-atlas-a0cfa409]]
- [[summaries/dependent-type-unification-753b1bd6]]
- [[summaries/verified-transformer-programs-69f72a87]]
- [[summaries/bioinspired123d-modeling-d8307605]]
- [[summaries/sempipes-semantic-operators-dcf34ec2]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0277__efficient-and-programmable-exploration-of-synthesizable-chemical-space]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0288__tapas-are-free-training-free-adaptation-of-programmatic-agents-via-llm-guided-pr]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0321__once-upon-an-input-reasoning-via-per-instance-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0244__successor-generator-planning-with-llm-generated-heuristics]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0354__automated-repair-of-openid-connect-programs-extended-version]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0387__logicpro-improving-complex-logical-reasoning-via-program-guided-learning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0409__tikzero-zero-shot-text-guided-graphics-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0442__iceberg-enhancing-hls-modeling-with-synthetic-data]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0453__modelling-program-spaces-in-program-synthesis-with-constraints]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0486__rstar-coder-scaling-competitive-code-reasoning-with-a-large-scale-verified-datas]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0541__visual-agentic-ai-for-spatial-reasoning-with-a-dynamic-api]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0596__training-language-models-on-synthetic-edit-sequences-improves-code-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0618__algopilot-fully-autonomous-program-synthesis-without-human-written-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0651__hysynth-context-free-llm-approximation-for-guiding-program-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0695__goals-as-reward-producing-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0849__humaneval-on-latest-gpt-models-2024]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0860__opening-the-ai-black-box-program-synthesis-via-mechanistic-interpretability]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0893__codescholar-growing-idiomatic-code-examples]]