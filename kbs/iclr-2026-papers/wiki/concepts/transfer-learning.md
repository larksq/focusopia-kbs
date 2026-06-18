---
sources: [summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models.md, summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction.md, summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG.md, summaries/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation.md, summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow.md, summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering.md, summaries/0026 - SCRAPL - Scattering Transform with Random Paths for Machine Learning.md, summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training.md, summaries/0022 - Transformers as Unsupervised Learning Algorithms - A study on Gaussian Mixtures.md, summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer.md]
brief: Reusing knowledge from one setting to improve another.
---

# Transfer Learning

Transfer learning is the practice of reusing knowledge learned in one task, domain, or environment to improve performance in another. In machine learning and reinforcement learning, it helps reduce data requirements, speed up adaptation, and improve robustness when direct training on the target setting is expensive or unavailable.

## Core idea

Instead of learning from scratch, a model or agent transfers useful structure from a source setting to a new one. That structure may include:

- learned representations
- skills or subpolicies
- value estimates
- priors over action sequences
- dynamics-aware abstractions
- generative priors from pretrained models

Transfer learning is especially valuable when the target setting differs from the source through changed data distributions, altered environment dynamics, or limited supervision.

## Common forms

- **Feature transfer**: reuse learned encoders or embeddings.
- **Parameter transfer**: initialize a new model from a pretrained one.
- **Instance transfer**: reuse selected examples or trajectories.
- **Skill transfer**: reuse temporally extended behaviors in [[concepts/hierarchical-reinforcement-learning]].
- **Policy transfer**: adapt a controller to a new domain or task.
- **Offline transfer**: learn from fixed datasets without further interaction, often overlapping with [[concepts/offline-reinforcement-learning]].
- **Generative prior transfer**: reuse motion, appearance, or structure learned by foundation models such as [[concepts/video-diffusion-models]].

## In reinforcement learning

Transfer learning in RL often appears in settings where agents must generalize across tasks, morphologies, or dynamics. A major challenge is that a policy trained in one environment may fail when the transition dynamics change. Methods therefore try to transfer not just actions, but higher-level structure such as skills, subgoals, value functions, or latent behavior priors.

The paper *Masked Skill Token Training for Hierarchical Off-Dynamics Transfer* is a useful example of this direction. It proposes a fully offline hierarchical RL framework that learns from observation-only demonstrations and transfers behavior to environments with altered dynamics. Its key contribution is to use **masked skill token training** to simulate dynamics shift by selectively disabling skills during value learning. This connects transfer learning with:

- [[concepts/hierarchical-reinforcement-learning]]
- [[concepts/offline-reinforcement-learning]]
- [[concepts/skill-discovery]]
- [[concepts/dynamics-shift]]
- [[concepts/embodied-ai]]

This framing shows that transfer learning can happen at the level of learned skills rather than only at the level of raw policies.

## In generative modeling and graphics

Transfer learning is also important outside classical RL. Pretrained generative models can supply rich priors that downstream systems adapt to new targets.

The paper *Animating the Uncaptured: Humanoid Mesh Animation with Video Diffusion Models* is a strong example. It uses a video diffusion model as a motion prior: given a static 3D humanoid mesh and a text prompt, the system first synthesizes a video conditioned on a rendered image of the mesh, then transfers the generated motion back to the mesh through an SMPL-based optimization step. In this case, the transferred knowledge is not a policy or feature vector, but a generalized motion prior learned by a pretrained [[concepts/video-diffusion-models|video diffusion model]]. This connects transfer learning with:

- [[concepts/text-to-motion]]
- [[concepts/humanoid-animation]]
- [[concepts/4d-animation]]
- [[concepts/motion-optimization]]
- [[concepts/smpl]]
- [[concepts/generative-video-models]]

This example broadens transfer learning beyond task adaptation: a pretrained model can transfer motion structure into a 3D animation pipeline.

## Why it matters

Transfer learning matters because it can:

- reduce the amount of labeled or interactive data needed
- improve sample efficiency
- support adaptation under distribution shift
- make learning feasible in expensive, risky, or physically grounded settings
- enable reuse of behavior across related tasks and environments
- let downstream systems leverage foundation-model priors instead of building everything from scratch

In embodied systems, robotics, graphics, and control, transfer learning is often the difference between a method that works only in one training world and one that remains useful after the environment changes.

## Related concepts

- [[concepts/offline-reinforcement-learning]]
- [[concepts/hierarchical-reinforcement-learning]]
- [[concepts/skill-discovery]]
- [[concepts/dynamics-shift]]
- [[concepts/embodied-ai]]
- [[concepts/diffusion-models]]
- [[concepts/video-diffusion-models]]
- [[concepts/text-to-motion]]
- [[concepts/motion-optimization]]
- [[concepts/smpl]]

## See also

Transfer learning often overlaps with representation learning, multi-task learning, domain adaptation, and generalization under distribution shift.

## Related Documents

- [[summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer]]
- [[summaries/0022 - Transformers as Unsupervised Learning Algorithms - A study on Gaussian Mixtures]]
- [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]]
- [[summaries/0026 - SCRAPL - Scattering Transform with Random Paths for Machine Learning]]
- [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]]
- [[summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow]]
- [[summaries/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation]]
- [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]]
- [[summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction]]
- [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]]