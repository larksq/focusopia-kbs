---
source_original_title: "Safe Large-Scale Robust Nonlinear MPC in Milliseconds via Reachability-Constrained System Level Synthesis on the GPU"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "gpu-sls-mpc-ba4b9b53"
source_nickname: "GPU-SLS MPC"
doc_type: short
full_text: sources/gpu-sls-mpc-ba4b9b53.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# GPU-SLS MPC

## Summary
This paper introduces **GPU-SLS**, a GPU-parallel framework for **safe, robust nonlinear model predictive control (MPC)** that targets high-dimensional uncertain robotic systems and long horizons. The method jointly optimizes a **nominal trajectory**, a **tracking controller**, and a **closed-loop reachable set** under disturbance, allowing real-time reachability-constrained control.

## Key Ideas
- Uses **sequential quadratic programming (SQP)** to compute dynamically feasible nominal trajectories.
- Introduces a **GPU-accelerated QP solver** based on **ADMM**, **parallel associative scans**, and **adaptive caching**.
- Reuses the same GPU QP backend for **system level synthesis (SLS)** to optimize robust tracking controllers and reachable sets.
- Supports both **fixed-horizon** and **receding-horizon** formulations.

## Findings
- Nominal trajectory solve time is reduced by **97.7% vs. state-of-the-art CPU solvers**.
- It is **71.8% faster than GPU solvers** on the nominal trajectory subproblem.
- SLS-based control and reachability are accelerated by **237x**.
- The method achieves **100% empirical safety** in reported experiments, outperforming high-dimensional learning-based reachability baselines.
- It scales to problems with **2 × 10^5 decision variables** and **8 × 10^4 constraints**.

## Validation
The approach is demonstrated on complex nonlinear robotic systems, including:
- **Whole-body quadrupeds** with 61 dimensions
- **Humanoids** with 75 dimensions

The reported online control synthesis time averages **20 ms** on the GPU.

## Why It Matters
This work is relevant to [[concepts/symbolic-reasoning]] and [[concepts/compositional-control]] insofar as it shows how structured optimization and reusable solver backends can make difficult reasoning-and-control problems tractable at scale. It also connects to broader work on [[concepts/abstraction-reuse]] because the same computational core is reused across trajectory optimization, control synthesis, and reachability analysis.

## Reference
Implementation: https://github.com/Jeff300fang/gpu_sls

## Related Concepts
- [[concepts/system-level-synthesis]]
- [[concepts/reachability-constrained-control]]
- [[concepts/uncertain-mdp-abstractions]]
- [[concepts/abstraction-refinement]]
- [[concepts/vanishing-ambiguity]]
