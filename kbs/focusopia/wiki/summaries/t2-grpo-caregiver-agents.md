---
doc_type: short
full_text: sources/t2-grpo-caregiver-agents.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2206
focusopia_cluster_tags:
  - focusopia/cluster/t-grpo-caregiver-agents-2206
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/t-grpo-caregiver-agents-2206
---

# T²-GRPO Caregiver Agents

## Summary
This paper proposes **Turn-Trajectory Group Relative Policy Optimization (T²-GRPO)** for training long-horizon caregiver agents in dementia care. The main contribution is a reward-learning framework that separates optimization into two normalized horizons: **turn-level feedback** derived from environment state transitions, and **trajectory-level evaluation** for overall task success. It also adds a **binary hard veto** to enforce safety.

The motivation is that caregiver interactions are difficult to optimize with standard RL: trajectory rewards arrive too late and are too sparse for good credit assignment, while external LLM-based evaluators can be expensive and may misinterpret fragmented or indirect patient responses. T²-GRPO addresses this by grounding dense rewards in a frozen dementia patient simulator that exposes changes in patient distress and resistance directly from the environment.

## Key ideas
- **Long-horizon caregiver RL** needs both immediate interaction quality and overall care outcomes.
- **Dense turn-level rewards** are computed from environment transitions rather than a separate evaluator.
- **Trajectory-level rewards** remain important for end-to-end care success.
- **Independent centered-rank normalization** is used to combine heterogeneous reward signals without collapsing them into a single scale.
- A **hard safety veto** blocks unsafe behavior instead of relying only on soft reward penalties.

## Findings
The authors report that T²-GRPO outperforms competitive baselines on dementia caregiver experiments. The results suggest that the approach better handles:
- immediate patient feedback,
- long-term care objectives,
- and safety constraints in emotionally sensitive settings.

## Why it matters
This work is relevant to [[concepts/ai-agents-autonomy-and-verification]], especially for agent training methods that must balance autonomy with safety and reliable feedback. It also connects to broader themes in [[concepts/reward-design]] and [[concepts/safe-agent-training]], since it uses environment-grounded signals and explicit veto logic to improve behavior in complex human-facing tasks.

## Notable terms
- **T²-GRPO**: a group-relative policy optimization method with separate turn and trajectory reward horizons.
- **Caregiver agents**: LLM-based agents designed to support dementia care conversations and actions.
- **Environment-grounded rewards**: reward signals derived directly from simulator state changes.
- **Hard veto**: a binary safety mechanism that prevents disallowed actions.
- **Centered-rank normalization**: a normalization approach that preserves different reward sources while reducing scale mismatch.


## Related Concepts
- [[concepts/turn-level-credit-assignment]]
- [[concepts/environment-grounded-rewards]]
- [[concepts/agent-native-rl]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/runtime-safety-filters]]
- [[concepts/trajectory-level-preference-supervision]]
- [[concepts/failure-and-recovery-analysis]]
