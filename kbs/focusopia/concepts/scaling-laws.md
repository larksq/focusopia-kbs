---
sources: [summaries/kunlun-scaling-laws-5221d8a8.md]
brief: Predictable performance gains as compute, data, or design scale up.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Scaling Laws

## Definition
Scaling laws describe predictable relationships between system performance and the amount of compute, data, model capacity, or operational resources invested. In practice, they answer a central question: if you spend more resources, how much improvement should you expect?

## Why this matters
Scaling laws turn system development into a resource-allocation problem. Instead of guessing where to spend engineering effort, teams can use scaling behavior to:

- estimate returns from additional compute
- compare architectures under the same budget
- identify bottlenecks that block efficient growth
- plan training and deployment at larger scales
- decide when added complexity is worth it versus when simpler approaches suffice

A useful scaling law is not just about higher scores. It also reveals *what kind* of investment matters most: more model size, better data, improved architecture, or a shift in training mixture. That makes scaling laws closely related to [[concepts/model-efficiency]], [[concepts/resource-allocation]], and [[concepts/architecture-design]].

## In the source documents
Scaling-law thinking appears in several different contexts in this wiki.

The paper [[summaries/kunlun-scaling-laws-5221d8a8]] applies the idea to massive-scale recommendation systems. Its main argument is that recommendation models have historically been harder to scale predictably than large language models because of poor scaling efficiency.

The paper [[summaries/systematic-investing-trading-and-market-analysis__0120__on-the-diminishing-returns-of-complex-robust-rag-training-in-the-era-of-powerful]] makes a complementary point: even when the base model becomes stronger, the marginal benefit of complex robustness training can shrink. In other words, scaling the model itself can reduce the need for extra training sophistication.

The paper [[summaries/systematic-investing-trading-and-market-analysis__0123__ultrahorizon-benchmarking-agent-capabilities-in-ultra-long-horizon-scenarios]] adds a different angle: in ultra long-horizon agent tasks, simple scaling does not automatically solve capability gaps. Even with very large token budgets and many tool calls, agents still underperform humans, suggesting that not all performance ceilings are removed by more scale alone.

The paper [[summaries/systematic-investing-trading-and-market-analysis__0180__to-code-or-not-to-code-exploring-impact-of-code-in-pre-training]] shows another important scaling effect: improving the *composition* of pre-training data can produce broad gains beyond the target modality. Code in pre-training improves natural language reasoning, world knowledge, generative win rates, and code performance itself, suggesting that scaling benefits are not only about size but also about the quality and type of data included in the mixture.

### Key points from the recommendation-systems paper
- Recommendation systems often process both user history and context features.
- The main obstacle to predictable scaling is low Model FLOPs Utilization ([[concepts/model-efficiency]]).
- Suboptimal resource allocation prevents additional compute from translating cleanly into better performance.
- Architecture changes can improve the slope of the compute-to-performance curve.

### What Kunlun shows
Kunlun is presented as a system that makes scaling more predictable by improving efficiency at multiple levels:

- **Low-level efficiency improvements** such as Generalized Dot-Product Attention, Hierarchical Seed Pooling, and Sliding Window Attention
- **High-level compute allocation** through Computation Skip and Event-level Personalization
- A large MFU gain, from 17% to 37% on NVIDIA B200 GPUs
- Roughly doubled scaling efficiency compared with prior methods

### Key points from the robust RAG training paper
- Retrieval-augmented generation ([[concepts/rag-training]]) has often relied on sophisticated robustness strategies to handle noisy retrieval.
- The marginal benefit of those strategies decreases as model capacity increases.
- Smaller models benefit more from advanced document selection and adversarial objectives.
- Stronger models can match or exceed those results with simpler training approaches.
- Better confidence calibration and cross-dataset generalization can emerge naturally from stronger base models.

### Key points from UltraHorizon
- UltraHorizon benchmarks agents on exploration tasks across three environments.
- The benchmark emphasizes sustained reasoning, planning, memory management, and tool use over extremely long trajectories.
- Under the heaviest setting, runs average **200k+ tokens** and **400+ tool calls**.
- Even standard configurations still exceed **35k tokens** and **60+ tool calls** on average.
- LLM agents underperform humans, and simple scaling fails to close the gap.
- The observed failures are attributed to **in-context locking** and **functional fundamental capability gaps**.

### Key points from the code-in-pretraining paper
- Code in pre-training is useful well beyond code generation.
- Across model sizes from 470M to 2.8B parameters, code improves broad downstream performance.
- Compared with text-only pre-training, adding code yields up to:
  - **8.2%** relative improvement in natural language reasoning
  - **4.2%** relative improvement in world knowledge
  - **6.6%** relative improvement in generative win rates
  - **12x** improvement in code performance
- Code quality matters, and preserving code during pre-training appears to have outsized impact.
- The result suggests that the pre-training data mixture is itself a scaling lever, not merely a fixed input.

## Cross-document pattern
Together, these papers show that scaling laws are not just about “more is better.” They are about understanding when more resources translate into better outcomes and when they do not.

In recommendation systems, the bottleneck is inefficient compute allocation and low MFU. In robust RAG, the bottleneck shifts as model capacity rises, and the payoff from elaborate training pipelines diminishes. In UltraHorizon, the bottleneck is even more fundamental: long-horizon performance depends on capabilities such as planning, memory, and tool coordination, and these do not necessarily improve proportionally with larger context windows or more tool calls.

The code-in-pretraining paper adds a fourth pattern: sometimes the strongest scaling gains come from *what* is included in pre-training rather than just how much is included. Code acts as a general-purpose capability substrate, so improving the training mixture can amplify performance across seemingly unrelated tasks. That makes data composition part of the scaling story, alongside compute, architecture, and model size.

This broader view makes scaling laws a useful lens for [[concepts/model-efficiency]], [[concepts/resource-allocation]], [[concepts/architecture-design]], [[concepts/long-horizon-agent-evaluation]], [[concepts/decision-making-under-uncertainty]], [[concepts/pretraining-data-mixtures]], and [[concepts/generalization]] across domains.

## Related concepts
- [[concepts/model-efficiency]] — the compute efficiency that often limits scaling returns
- [[concepts/resource-allocation]] — how compute is distributed across modules or tasks
- [[concepts/architecture-design]] — structural choices that shape scaling behavior
- [[concepts/recommender-systems]] — the application domain emphasized in the source paper
- [[concepts/rag-training]] — a domain where scaling up model capacity changes the value of training complexity
- [[concepts/rag-pipelines]] — simpler retrieval and generation setups that may suffice for stronger models
- [[concepts/model-capacity]] — how stronger base models alter the payoff from extra training or system complexity
- [[concepts/robustness]] — the ability to tolerate noise, errors, or distribution shift
- [[concepts/calibration]] — confidence quality that can improve with scale
- [[concepts/long-horizon-agent-evaluation]] — benchmarks that test whether added scale really improves extended task performance
- [[concepts/planning]] — a capability whose limits may not yield to simple scaling
- [[concepts/memory]] — persistent state management across long trajectories
- [[concepts/tool-use]] — whether agents can coordinate actions across many steps
- [[concepts/pretraining-data-mixtures]] — the data-composition lever highlighted by the code paper
- [[concepts/generalization]] — broad task transfer improved by better pre-training mixtures
- [[concepts/code-in-pretraining]] — code as a scaling lever for general model capability

## Practical interpretation
A system with strong scaling laws gives more reliable performance forecasts as it grows. A system with weak scaling laws may still improve with more compute, but the gains become harder to predict and may be wasted by bottlenecks.

The UltraHorizon results add an important caveat: even massive scale can fail when the limiting factor is not raw capacity but the ability to sustain coherent reasoning over long horizons. The code-in-pretraining results add the opposite lesson: sometimes scaling works better when the data mixture is enriched with a modality that strengthens general capabilities broadly.

So scaling laws should be interpreted not only as a question of how much performance improves with size, but also as a diagnostic for *which* bottlenecks remain after size increases. Sometimes the answer is better hardware utilization. Sometimes it is simpler training. Sometimes it is a smarter pre-training mix. And sometimes it is a genuine capability gap that scale alone cannot fix.

In that sense, scaling laws are not just a research concept; they are a planning tool for building systems that remain efficient as they expand. They also help determine when simpler designs are enough, especially in settings where increased model capacity or better data composition already absorbs much of the robustness or performance burden.