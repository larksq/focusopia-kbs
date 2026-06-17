---
doc_type: short
full_text: sources/simple-loco-manipulation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2201
focusopia_cluster_tags:
  - focusopia/cluster/simple-simulation-based-policy-learning-and-evaluation-for-humanoid-loco-manipul-2201
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/simple-simulation-based-policy-learning-and-evaluation-for-humanoid-loco-manipul-2201
---

# SIMPLE: Simulation-Based Policy Learning and Evaluation for Humanoid Loco-manipulation

## Overview
SIMPLE is a unified simulation testbed for humanoid [[concepts/humanoid-robotics|humanoid robotics]] policy learning and evaluation. It addresses the gap between existing simulation benchmarks—often focused on tabletop or wheeled robots—and the need for scalable, reproducible evaluation of whole-body humanoid loco-manipulation.

## Main contribution
The paper introduces a large-scale benchmark that combines:
- MuJoCo for accurate, contact-rich dynamics
- IsaacSim for photorealistic rendering
- A broad task suite for whole-body humanoid behavior

This makes SIMPLE a reusable platform for both training and standardized evaluation of [[concepts/policy-learning|policy learning]] methods for humanoids.

## Benchmark structure
SIMPLE provides:
- 60 diverse whole-body tasks
- 50 indoor scenes
- 1,000+ object assets

Together, these create a varied environment for studying manipulation, locomotion, and integrated loco-manipulation behaviors in realistic settings.

## Data collection pipelines
To support scalable data generation, SIMPLE integrates two complementary pipelines:

### Motion-planning trajectory generation
Automated trajectory generation is used to produce large amounts of demonstration data efficiently.

### VR teleoperation
A low-latency VR teleoperation interface enables human-guided data collection, supporting more flexible and natural trajectory acquisition.

These pipelines make SIMPLE useful for both imitation learning and broader [[concepts/simulation-to-real-transfer|simulation-to-real transfer]] research.

## Evaluated policy families
The framework benchmarks multiple mainstream humanoid policy classes at scale, including:
- lightweight imitation networks
- large vision-language-action (VLA) models
- recent world action models (WAMs)

This positions SIMPLE as a comparative evaluation environment for emerging embodied AI approaches.

## Key findings
The authors report two important results:
- Policy performance in simulation strongly correlates with real-world performance.
- Policies trained on SIMPLE-collected data can transfer zero-shot to physical humanoid robots in similar settings.

These findings suggest SIMPLE is not only a benchmark, but also a practical data and evaluation foundation for robotics research.

## Why it matters
SIMPLE contributes to [[concepts/robot-benchmarks|robot benchmark]] development by offering a reproducible, large-scale, humanoid-specific environment for:
- policy comparison
- data collection
- real-world transfer testing
- evaluation of VLA and world-model-based robot policies

It is especially relevant to research on [[concepts/robot-vla|robot VLA]] systems and physical general intelligence, where robust sim environments are needed to measure progress credibly.

## Related ideas
- [[concepts/simulation-to-real-transfer]]
- [[concepts/vision-language-action-models]]
- [[concepts/world-action-models]]
- [[concepts/humanoid-robotics]]
- [[concepts/robot-benchmarks]]

## Related Concepts
- [[concepts/humanoid-robot-benchmarking]]
- [[concepts/teleoperated-robot-data-collection]]
- [[concepts/simulator-agnostic-benchmarking]]
- [[concepts/whole-body-control]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/embodied-ai]]
- [[concepts/motion-grounding]]
- [[concepts/physical-orchestration]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/embodied-trajectory-coupled-data]]
