---
doc_type: short
full_text: sources/ai-agents-autonomy-and-verification-source-06a194dbead.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2247
focusopia_cluster_tags:
  - focusopia/cluster/verification-2247
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/verification-1951
  - focusopia/cluster/verification-1981
  - focusopia/cluster/verification-2216
  - focusopia/cluster/verification-2247
---

# Completion vs Optimality Policy Gradient in Long-Horizon Cumulative-Damage Problems

## Summary
This paper studies long-horizon decision problems where actions that look locally beneficial can create cumulative damage that harms outcomes later. It argues that policy-gradient methods can fail in two distinct ways: **completion** failure, where an agent does not reach the terminal horizon, and **optimality** failure, where the agent reaches the end but performs worse than a dynamic-programming reference. This decomposition is framed as a useful lens for understanding [[concepts/ai-agents-autonomy-and-verification]], especially in settings where agents must both persist through long horizons and make globally sound choices.

## Key ideas
- **Completion**: reaching the intended terminal horizon instead of terminating early through an implicit constraint.
- **Optimality**: matching the dynamic-programming benchmark once completion is achieved.
- The two failures are treated as **orthogonal**, meaning a method can improve one while worsening the other.
- The paper focuses on [[concepts/policy-gradient-methods]] under PPO with a linear soft penalty.

## Main findings
- Granting horizon access alone can **reduce completion rate** under PPO, because the penalty equilibrium pushes the dominant activity share toward zero.
- Restricting the action space while keeping horizon access can recover completion, but still leaves a meaningful **optimality gap**.
- The paper reports an optimality gap of **ΔM_final = 0.271**, which it traces to a **first-phase greedy commitment** at the damage origin.

## Empirical setup
The authors test the framework in two separately calibrated environments that share the same abstract structure but differ in domain and data:
- a **49-step bricklayer career**
- a **20-season NBA power-forward career**

These two environments are used to evaluate testable predictions derived from the completion/optimality split.

## Results
- All four predictions replicate **qualitatively**.
- The **horizon-invariance** prediction holds for **three of four** tested horizons.
- The exception at **H = 15** is consistent with the estimated boundary region **H* ∈ [6, 14]** under the NBA parameters.

## Why it matters
The paper suggests that evaluation of autonomous agents should not treat “finishing the task” and “doing the task well” as the same objective. For long-horizon agents, especially in cumulative-damage settings, verification should separately assess:
- whether the agent completes the episode or task, and
- whether the completed behavior is actually near-optimal.

This separation is relevant to broader discussions of [[concepts/autonomy]] and [[concepts/verification]] for AI agents.

## Takeaway
The core contribution is a simple but powerful diagnostic: long-horizon policy-gradient failures should be analyzed as a combination of **completion** and **optimality** problems rather than a single performance gap.

## Related Concepts
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/cumulative-damage-dynamics]]
- [[concepts/dual-use-ai]]
- [[concepts/drone-warfare]]
