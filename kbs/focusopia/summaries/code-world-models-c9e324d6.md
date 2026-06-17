---
source_original_title: "Code World Models for Parameter Control in Evolutionary Algorithms"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "code-world-models-c9e324d6"
source_nickname: "Code World Models"
doc_type: short
full_text: sources/code-world-models-c9e324d6.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Code World Models

This paper extends **Code World Models (CWMs)** from deterministic game settings to **stochastic combinatorial optimization**. The core idea is to use an LLM to synthesize a Python simulator that approximates the behavior of an optimizer, then run greedy planning over that simulator to choose control parameters during search.

## Main idea

The method is applied to the $(1{+}1)$-$\text{RLS}_k$ evolutionary algorithm, where the LLM is prompted with **suboptimal trajectories** and asked to infer the optimizer’s dynamics. Instead of learning a direct policy from expert demonstrations, the system learns a **code-based world model** of how the optimizer responds to different mutation strengths $k$.

That learned simulator is then used for **parameter control**: at each step, the planner chooses the mutation strength that appears best according to the predicted dynamics.

## Key findings

- On **[[concepts/onemax]]** and **[[concepts/leading-ones]]**-style tasks, CWM-greedy performs within **6% of the theoretically optimal policy**.
- On **[[concepts/jump-k]]**, where deceptive structure breaks adaptive baselines, the method achieves **100% success rate**.
- On **[[concepts/nk-landscape]]** problems, where no closed-form model is available, CWM-greedy beats all baselines across **15 independently generated instances** when the prompt includes empirical transition statistics.
- Compared with **DQN**, the CWM approach shows better **sample efficiency**, **success rate**, and **generalization** to unseen settings such as different $k$ values.
- Robustness checks show the synthesis process is **stable across 5 independent runs**.

## Why it matters

The paper suggests that an LLM can do more than imitate trajectories: it can infer a **mechanistic model of an optimizer** and use that model for **online control decisions**. This is especially relevant for research on [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], and [[concepts/hybrid-llm-symbolic-systems]], where explicit structure and learned abstractions work together.

## Contributions

1. Extends CWMs from game dynamics to evolutionary optimization.
2. Shows that synthesized code can model stochastic search behavior well enough for planning.
3. Demonstrates strong performance without training on optimal-policy traces.
4. Provides evidence that empirical transition statistics can help when no analytic model exists.

## Takeaway

The work positions **LLM-generated simulators** as a practical control layer for evolutionary algorithms, offering a promising route to learned parameter control in settings where hand-designed models are weak or unavailable.

## Related Concepts
- [[concepts/code-world-models]]
- [[concepts/evolutionary-parameter-control]]
- [[concepts/adaptive-systems]]
- [[concepts/llm-guided-evolutionary-synthesis]]
- [[concepts/retrieval-grounded-program-synthesis]]
- [[concepts/differentiable-programming]]
- [[concepts/interpretable-control-skills]]
- [[concepts/robust-optimization]]
- [[concepts/self-reflection]]
- [[concepts/execution-guided-synthesis]]
