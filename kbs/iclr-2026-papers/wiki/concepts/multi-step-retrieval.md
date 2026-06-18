---
sources: [summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models.md, summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG.md, summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md, summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering.md, summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training.md]
brief: Iterative retrieval that refines search across multiple sequential evidence-gathering steps.
---

# Multi-Step Retrieval

## Concept
Multi-step retrieval is a retrieval strategy in which a system performs **several sequential searches** rather than relying on a single query-and-return pass. Each step can refine the search using previously found evidence, allowing the system to uncover information distributed across multiple documents, passages, or context regions.

This concept is central to [[concepts/retrieval-augmented-generation]], [[concepts/open-domain-question-answering]], [[concepts/long-context-retrieval]], and [[concepts/multi-hop-reasoning]], where the answer may require chaining together intermediate clues before a final response can be produced. It is also closely related to [[concepts/epistemic-competence]], since strong retrieval is not only about finding relevant text, but also about grounding reasoning, recovering from weak evidence, and judging when enough support has been gathered.

A newer direction is **multi-hop parametric RAG**, where retrieved passages are not only fed into the prompt but are translated into parameter updates. [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]] shows that multi-step retrieval can be paired with **continual parameter merging**, enabling the model to absorb evidence across hops through passage experts rather than treating every retrieval step as purely contextual input.

## Why it matters
Single-step retrieval works well when the answer is nearby and directly indexed by the query. It becomes weaker when:
- the answer is spread across multiple sources,
- the question is compositional or requires reasoning over several facts,
- the relevant evidence is hidden behind intermediate entities or subtopics,
- the context is extremely long and only a small fraction is useful at each stage.

Multi-step retrieval addresses these cases by treating retrieval as an **iterative evidence-gathering process**. Importantly, it can also be optimized for efficiency, not just coverage: in some settings, the best retrieval policy is the one that finds enough evidence with the fewest possible steps.

Process-level evaluation work such as [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]] shows why this matters. A search agent can reach the correct final answer while still exhibiting weak groundedness, poor recovery, or miscalibrated stopping behavior. That means multi-step retrieval should be judged not only by end accuracy, but also by how well the agent uses evidence during the search process.

## Core idea
A multi-step retrieval pipeline usually follows a loop like this:
1. Start with an initial query or question.
2. Retrieve a first set of candidates.
3. Use the retrieved evidence to refine the search intent.
4. Retrieve again with the updated query or state.
5. Repeat until enough evidence is collected.

The key difference from single-step retrieval is that later queries depend on earlier results. This makes the retrieval process stateful and often difficulty-aware: easy queries may stop early, while harder ones continue searching.

In agentic settings, this loop often includes three epistemic behaviors:
- **Grounding**: reasoning steps should be supported by observed evidence.
- **Recovery**: the system should adapt search strategy after low-quality or unhelpful results.
- **Assessment**: the system should judge whether current evidence is sufficient to answer.

These behaviors align with the framework introduced in SeekBench, which evaluates information-seeking agents beyond final-answer accuracy.

## How Q-RAG uses this idea
The paper [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]] shows one concrete way to implement multi-step retrieval.

Instead of fine-tuning a small language model to plan retrieval steps, Q-RAG fine-tunes the **embedder** using reinforcement learning. This makes the retrieval component itself learn when and how to continue searching across long contexts.

Notable aspects from the paper:
- focuses on **long-context** retrieval,
- supports **multi-step** search rather than one-shot lookup,
- uses a **value-based RL** training signal for the embedder,
- aims to be more **resource-efficient** than LLM-based multi-step retrieval,
- reports strong results on **BabiLong** and **RULER**.

## How FrugalRAG reframes the idea
The paper [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]] extends the multi-step retrieval idea in a different direction: it uses RL not to increase retrieval depth, but to **reduce unnecessary retrieval steps** in multi-hop QA.

FrugalRAG proposes a two-stage finetuning framework:
- first, supervised finetuning on a **full-exploration policy** that generates broad sub-queries,
- then, RL that adaptively **prunes search depth** based on question difficulty.

This is a useful reframing of multi-step retrieval because it treats the number of retrieval steps as a controllable resource. The model is rewarded for balancing answer correctness with **frugality**, and the result is an efficiency-aware retrieval policy rather than a fixed-depth search loop.

Reported takeaways from FrugalRAG:
- competitive performance with only about **1,000 examples**,
- strong **efficiency–accuracy tradeoffs** on HotPotQA and related multi-hop QA benchmarks,
- roughly **half the retrieval cost** compared with prior approaches,
- strong **zero-shot generalization** on BrowseCompPlus.

Taken together, Q-RAG and FrugalRAG show two complementary uses of multi-step retrieval:
- **expand search** when long-context evidence must be uncovered,
- **shrink search** when the model can answer earlier with sufficient confidence.

## How MergePRAG extends the idea
[[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]] pushes multi-step retrieval beyond context accumulation and into **parametric memory**.

MergePRAG targets **multi-hop parametric RAG (PRAG)**, where each retrieved passage is converted into a parameter update. Instead of simply appending retrieved text to the prompt, the system sequentially integrates passages as **passage experts** that are merged into the model over multiple hops.

Two ideas make this work:
- **Orthogonal merging**: the model uses the Gram–Schmidt process to reduce conflicts between passage experts, improving compatibility between sequential updates.
- **Critical-layer parameterization**: only selected layers are parameterized to encode passage information efficiently.

This matters for multi-step retrieval because it shows that iterative evidence gathering need not remain purely external to the model. The retrieval loop can also become a **continual parameter-editing process**, allowing information from different hops to accumulate inside the model while minimizing interference.

MergePRAG therefore broadens the design space of multi-step retrieval systems:
- some methods retrieve repeatedly to improve the prompt,
- some refine the query or policy across steps,
- and some, like MergePRAG, progressively merge retrieved evidence into parameters.

The paper reports strong results on multi-hop open-domain QA and reasoning-aware knowledge editing, outperforming standard and state-of-the-art RAG methods as well as earlier parametric adaptation approaches.

## How SeekBench extends the idea
[[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]] adds an important evaluation perspective on multi-step retrieval.

The paper introduces **SeekBench**, a process-level framework for information-seeking agents that measures **epistemic competence** through:
- **groundedness**: whether reasoning is supported by observed evidence,
- **recovery**: whether the agent reformulates search after poor results,
- **calibration**: whether the agent knows when evidence is sufficient.

This matters for multi-step retrieval because iterative search is only useful if the agent can use intermediate evidence correctly. A retrieval policy that keeps searching without grounding, fails to recover from bad results, or stops too early is incomplete even when the final answer sometimes looks right.

SeekBench uses an expert-annotated dataset of **190 traces** and more than **1,800 steps**, then scales evaluation with an **LLM-as-judge pipeline**. Applied to state-of-the-art agents tuned on Qwen2.5-7B, it shows that answer-only metrics can miss major behavioral gaps, while some systems exhibit specialized strengths such as synthesis.

For multi-step retrieval, this suggests that good policies should be evaluated along two axes:
- **information gain over steps**,
- **epistemic quality of each step**.

## Common characteristics
Multi-step retrieval systems often involve:
- an evolving query state,
- iterative candidate filtering or expansion,
- explicit or implicit evidence chaining,
- a stop condition when enough context has been gathered,
- cost-aware control over how many retrieval rounds to perform.

They may be implemented with search heuristics, learned retrievers, agentic planners, RL-trained models, or parametric merging systems. In modern systems, the retrieval policy may also be conditioned on question difficulty, confidence, evidence quality, or estimated utility of another search step.

## Benefits
- Better coverage of complex questions
- Improved performance on long-context and multi-hop tasks
- More robust handling of distributed evidence
- Can reduce dependence on a single large retrieval step
- Enables adaptive compute use, including **test-time scaling** decisions
- Can improve the efficiency–accuracy tradeoff when retrieval is expensive
- Supports more trustworthy behavior when paired with groundedness, recovery, and calibration checks
- Can extend from external context retrieval to **parametric knowledge integration** via methods like MergePRAG

## Tradeoffs
- More retrieval steps can increase latency
- Search state management becomes more complex
- Error propagation can occur if early steps retrieve poor evidence
- Training or tuning the retrieval policy may require additional supervision or RL
- Over-searching can waste compute, while under-searching can miss critical evidence
- A system may look successful on final answers while failing process-level epistemic checks
- Parametric variants introduce additional risks of update interference if merging is not carefully constrained

## Related concepts
- [[concepts/retrieval-augmented-generation]]
- [[concepts/long-context-retrieval]]
- [[concepts/open-domain-question-answering]]
- [[concepts/multi-hop-reasoning]]
- [[concepts/reinforcement-learning]]
- [[concepts/embedding-models]]
- [[concepts/test-time-scaling]]
- [[concepts/efficient-ai]]
- [[concepts/epistemic-competence]]
- [[concepts/evidence-grounded-reasoning]]
- [[concepts/uncertainty-calibration]]
- [[concepts/tool-using-agents]]
- [[concepts/process-level-evaluation]]
- [[concepts/parametric-knowledge-adaptation]]
- [[concepts/knowledge-editing]]
- [[concepts/orthogonal-parameter-merging]]
- [[concepts/hypernetwork-based-expert-generation]]

## Related summary
- [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]]
- [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]]
- [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]]
- [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]]

See also: [[summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models]]