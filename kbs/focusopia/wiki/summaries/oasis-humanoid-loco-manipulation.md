---
doc_type: short
full_text: sources/oasis-humanoid-loco-manipulation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2193
focusopia_cluster_tags:
  - focusopia/cluster/oasis-from-simulation-data-collection-to-real-world-humanoid-loco-manipulation-2193
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/oasis-from-simulation-data-collection-to-real-world-humanoid-loco-manipulation-2193
---

# OASIS: From Simulation Data Collection to Real-World Humanoid Loco-Manipulation

## Summary
OASIS is a simulation-data-driven framework for humanoid loco-manipulation that aims to close the gap between data quality and scalability. The paper argues that real-world teleoperation produces high-quality demonstrations but is expensive to collect, while simulation can generate large amounts of clean, embodiment-aligned data without physical hardware.

## Key idea
The core contribution is a pipeline that uses simulation to generate training data and then transfers the resulting policy to a real humanoid robot. OASIS combines three main components:

1. **Automatic object asset reconstruction** from real-world images using a 3D generative model.
2. **Teleoperation in simulation** to collect trajectories on the reconstructed assets.
3. **Post-processing augmentation** with diverse domain randomization to expand coverage of lighting and environmental conditions.

## Policy learning
Using the synthetic data, the authors train a **hierarchical visuomotor policy** for humanoid loco-manipulation. The hierarchy is intended to support complex embodied behavior by organizing perception and control across task levels.

## Findings
The paper reports that, under **zero-shot deployment** on a real humanoid robot, the policy trained on OASIS simulation data achieves higher success rates on most tasks than a policy trained from real-robot teleoperation data. The main reason given is that simulation exposes the policy to a broader range of visual conditions, especially lighting and environment variation, which improves robustness at transfer time.

## Why it matters
OASIS is relevant to [[concepts/sim-to-real-transfer]], [[concepts/robot-learning-from-demonstration]], and [[concepts/humanoid-robot-locomotion-and-manipulation]]. It suggests that carefully built simulation data pipelines can outperform smaller real-world datasets for real-world deployment, especially when domain randomization and asset reconstruction are used to improve visual diversity.

## Practical takeaway
For humanoid loco-manipulation, the paper supports a workflow where simulation is not just a fallback for data collection, but a primary training source that can outperform real-world teleoperation when the simulation pipeline is sufficiently realistic and diverse.

## Reference
- arXiv: 2606.08548
- Project page: https://oasis-humanoid.github.io/


## Related Concepts
- [[concepts/simulation-to-real-transfer]]
- [[concepts/teleoperated-robot-data-collection]]
- [[concepts/synthetic-imitation-learning]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/humanoid-robot-benchmarking]]
- [[concepts/whole-body-control]]
- [[concepts/embodied-ai]]
- [[concepts/diversified-experience-training]]
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/physical-orchestration]]
