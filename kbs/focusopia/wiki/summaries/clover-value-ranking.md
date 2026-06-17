---
doc_type: short
full_text: sources/clover-value-ranking.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1907
focusopia_cluster_tags:
  - focusopia/cluster/clover-closed-loop-value-estimation-and-ranking-for-end-to-end-autonomous-drivin-1907
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/clover-closed-loop-value-estimation-and-ranking-for-end-to-end-autonomous-drivin-1907
---

# CLOVER: Closed-Loop Value Estimation & Ranking for End-to-End Autonomous Driving Planning

## Overview
CLOVER is a proposal-selection framework for end-to-end autonomous driving that directly addresses the mismatch between imitation learning and closed-loop planning metrics. Instead of training only on a single logged trajectory, CLOVER combines a generator that produces multiple candidate trajectories with a trajectory-level scorer that predicts evaluator sub-scores and ranks candidates at inference time.

The core idea is to improve both sides of proposal selection: [[concepts/proposal-coverage]] and [[concepts/trajectory-ranking]]. CLOVER does this through two training stages:

1. **Evaluator-filtered pseudo-expert coverage supervision** to expand the generator’s support beyond one demonstrated trajectory.
2. **Conservative closed-loop self-distillation** to refine the generator using teacher-selected high-value targets while keeping updates stable.

## Main Contributions
- Introduces a closed-loop value estimation and ranking framework for autonomous driving planning.
- Builds evaluator-filtered pseudo-expert trajectories from diverse candidate families to improve proposal diversity and oracle coverage.
- Trains a learned scorer on true evaluator sub-scores so ranking reflects planning-relevant quality rather than only imitation distance.
- Uses conservative distillation with top-k and vector-Pareto teacher targets to refine proposal quality without collapsing diversity.
- Provides a theoretical condition showing that even an imperfect scorer can improve generator quality if selected targets are statistically enriched under the true evaluator.

## Method Summary
### Proposal-selection formulation
Given multi-view camera observations and ego state, the generator outputs a set of candidate ego trajectories. A scorer assigns predicted sub-scores such as collision avoidance, drivable-area compliance, progress, time-to-collision, and comfort. The final trajectory is chosen by ranking candidates with the composed predicted PDMS score.

This is not reinforcement learning: CLOVER does not interact with the environment or optimize online reward. It is an offline evaluator-guided proposal-refinement method, closely related to [[concepts/offline-ranking]] and [[concepts/closed-loop-supervision]].

### Stage 1: Evaluator-filtered proposal coverage
Stage 1 creates pseudo-expert trajectories from structured families such as:
- lateral offsets
- acceleration and deceleration profiles
- stop-go behaviors
- approach-brake patterns
- boundary and overshoot cases

These candidates are filtered using metric-cache information and the NA VSIM evaluator, then reduced to a compact pseudo-expert set per scene. Training uses:
- logged-trajectory imitation
- pseudo-expert coverage loss
- scorer pretraining on evaluator sub-scores

This stage broadens the generator’s candidate support and improves oracle upper bound.

### Stage 2: Conservative closed-loop self-distillation
Stage 2 alternates between:
- **scorer fitting** on true evaluator sub-scores for current proposals
- **generator refinement** guided by teacher-selected targets

The teacher targets include:
- **top-k proposals** by predicted score
- **vector-Pareto proposals** that preserve trade-offs across safety, progress, and comfort
- a **stability regularizer** that keeps the student close to the teacher distribution

This stage is designed to avoid the common failure mode where a generator directly maximizes an imperfect learned score and collapses diversity.

## Theoretical Insight
CLOVER’s analysis shows that scorer-guided refinement does not require a globally perfect scorer. It is enough that the scorer-selected target set is statistically enriched with truly high-quality trajectories under the true evaluator.

Under this selected-set enrichment condition, conservative distillation increases the probability mass on high-score trajectories. The paper also frames this as a weaker and more practical alternative to demanding uniform scorer calibration.

## Results
CLOVER reports strong performance across several benchmarks:
- **NA VSIM v1**: 94.5 PDMS, new state of the art in the paper’s comparison
- **NA VSIM v2 navtest**: 90.4 EPDMS
- **NavHard**: 48.3 EPDMS, matching the strongest reported result
- **nuScenes open-loop**: best or tied-best L2 error and collision rate among compared methods

## Proposal Quality Findings
The paper emphasizes that CLOVER improves not just top-1 selection, but the underlying candidate set.

Key observed trends:
- **Stage 1** greatly increases raw proposal diversity and oracle quality.
- **Stage 2** improves selected score and suppresses low-quality tails while keeping more diversity than the baseline.
- Vector-Pareto teacher targets outperform scalar top-k supervision because they preserve multi-objective trade-offs.
- Optional anchor-assisted reranking improves EPDMS by reducing frame-to-frame jitter among near-tied candidates.

## Limitations
CLOVER scores trajectories at the per-scene level, which is less expressive for temporally aggregated metrics like extended comfort. The authors suggest future work on history-aware or sequence-level scorers to better model temporal consistency.

## Takeaway
CLOVER shows that end-to-end driving can benefit from a closed-loop training loop where proposal generation and ranking are jointly improved using evaluator feedback, rather than relying only on single-trajectory imitation and open-loop regression.

## Related Concepts
- [[concepts/feedback-conditioned-planning]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/embodied-ai]]
- [[concepts/autonomy]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/agent-native-rl]]
- [[concepts/agentic-ai]]
