---
source_original_title: "Policy Synthesis for Interval MDPs via Polyhedral Lyapunov Functions"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "polyhedral-lyapunov-mdps-71c849c9"
source_nickname: "Polyhedral Lyapunov MDPs"
doc_type: short
full_text: sources/polyhedral-lyapunov-mdps-71c849c9.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/penalty-methods-2248
---

# Polyhedral Lyapunov MDPs

## Overview
This paper presents a policy synthesis method for [[concepts/uncertainty]] in multi-objective interval Markov decision processes (interval MDPs). The core contribution is the use of [[concepts/lyapunov-functions|polyhedral Lyapunov functions]] instead of the more common quadratic form, improving how uncertainty is handled during value iteration and policy construction.

## Main Idea
The authors reformulate value iteration from dynamic programming as a switched affine system with interval uncertainties. They then apply control-theoretic stability ideas to construct an invariant set of attraction, which provides convergence guarantees for the synthesized policy.

## Key Contributions
- Introduces a polyhedral Lyapunov-based approach for policy synthesis in interval MDPs.
- Models value iteration as a switched affine system with uncertainty.
- Uses an invariant attraction set to ensure convergence toward a desired target set.
- Avoids expensive Pareto curve computation by directly finding a policy that meets target ranges.
- Demonstrates the method on numerical case studies, including a recycling robot and an electric vehicle battery.

## Why It Matters
The method offers a more direct and potentially more accurate route to policy synthesis under uncertainty, especially for safety-critical settings where robust decision-making is essential. While the paper is primarily about control and optimization rather than symbolic reasoning, it connects to broader themes of [[concepts/decision-making-under-uncertainty]] and [[concepts/safe-policy-synthesis]], which are relevant to reasoning systems that must operate under incomplete or noisy information.

## Notable Findings
- Polyhedral Lyapunov functions can better capture uncertainty than quadratic alternatives in this setting.
- The approach can synthesize policies without explicitly computing full Pareto frontiers.
- The framework provides theoretical convergence guarantees alongside practical case-study validation.

## Related Concepts
- [[concepts/polyhedral-lyapunov-functions]]
- [[concepts/robust-optimization]]
- [[concepts/stochastic-programming]]
- [[concepts/distributionally-robust-optimization]]
- [[concepts/refinement-loops]]
- [[concepts/formal-scientific-discovery]]
- [[concepts/lean-verified-search]]
- [[concepts/verification-artifact-reuse]]
- [[concepts/interval-mdps]]
- [[concepts/dynamic-programming]]
- [[concepts/lyapunov-functions]]
- [[concepts/decision-making-under-uncertainty]]
- [[concepts/safe-policy-synthesis]]
- [[concepts/stability-analysis]]
