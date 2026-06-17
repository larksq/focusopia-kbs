---
sources: [summaries/world-model-self-distillation.md]
brief: A two-stage setup that distills rich demonstrated behavior into a simpler executor.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2306
focusopia_cluster_tags:
  - focusopia/cluster/demonstrator-executor-distillation-2306
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/demonstrator-executor-distillation-2306
---

# Demonstrator-Executor Distillation

## Definition
Demonstrator-Executor Distillation is a training pattern where a **Demonstrator** model first produces rich, task-solving behavior under strong guidance, and an **Executor** model then learns to reproduce that behavior from a simpler input interface.

In the context of [[summaries/world-model-self-distillation]], the Demonstrator is a pretrained video diffusion model conditioned on an image, a candidate task, and a detailed step-by-step solution, while the Executor is distilled to act only from the image and a short task prompt.

## How it works
1. An unlabeled scene image is given to a vision-language model.
2. The VLM proposes a task and a detailed solution plan.
3. That solution conditions the Demonstrator, a pretrained video generator that produces task-execution rollouts.
4. The Executor is trained to imitate the Demonstrator’s behavior using only the image and a short prompt.
5. The Executor is further refined with reinforcement learning from VLM feedback.

## Why this pattern matters
This setup solves a practical scaling problem in world-model training:
- rich step-by-step reasoning can be generated synthetically,
- expensive paired task-video supervision is avoided,
- execution ability can be transferred into a more deployable model.

The key advantage is that the Demonstrator can rely on detailed guidance, while the Executor learns a compressed, instruction-conditioned policy. This makes the learned system more useful for downstream task solving and robotics transfer.

## Key characteristics
- **Teacher-student structure**: The Demonstrator serves as a behavioral teacher for the Executor.
- **Asymmetric supervision**: The system leverages the fact that judging success is easier than generating correct rollouts.
- **Minimal Executor input**: The Executor does not need the full solution trace at inference time.
- **Scalable training signal**: VLM-generated tasks and feedback reduce dependence on human-labeled demonstrations.

## Relation to other concepts
- [[concepts/world-models]] — the Demonstrator is a form of visual world model.
- [[concepts/self-distillation]] — the behavior transfer is a distillation process within the model family.
- [[concepts/reinforcement-learning-from-feedback]] — the Executor is improved using evaluative VLM signals.
- [[concepts/video-diffusion-models]] — the Demonstrator is instantiated as a pretrained video diffusion model.
- [[concepts/robotics-simulation-transfer]] — the pattern is relevant to transferring learned execution to robotic settings.
- [[concepts/physical-general-intelligence]] — the approach supports broader task-general physical reasoning.

## See also
- [[summaries/world-model-self-distillation]]