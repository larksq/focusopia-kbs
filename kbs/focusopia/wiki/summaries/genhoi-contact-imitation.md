---
doc_type: short
full_text: sources/genhoi-contact-imitation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2402
focusopia_cluster_tags:
  - focusopia/cluster/genhoi-contact-aware-humanoid-object-interaction-by-imitating-generated-videos-w-2402
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/genhoi-contact-aware-humanoid-object-interaction-by-imitating-generated-videos-w-2402
---

# GenHOI: Contact-Aware Humanoid-Object Interaction by Imitating Generated Videos without Task-Specific Training

## Summary
GenHOI proposes a zero-shot pipeline for humanoid-object interaction (HOI) that avoids task-specific policy training and physical demonstration data. Instead of learning a policy from many examples, the system reconstructs the robot-object scene in simulation, generates a task-oriented interaction video from a first-frame image plus a language command, and then extracts contact-aware priors from that video to guide motion optimization and execution.

## Core idea
The main contribution is a bridge from [[concepts/video-generation]] to physically grounded robot control: generated video is not treated as the final output, but as a source of interaction cues. GenHOI identifies contact events and hand-object contact regions, converts them into object-centric geometric constraints, and uses those constraints to refine a reference trajectory for the robot.

## Pipeline
1. Reconstruct the scene in simulation and render a first-frame image.
2. Condition a video generator on the rendered image and the language instruction.
3. Analyze the generated video to detect interaction-relevant contact events.
4. Estimate hand-object contact regions and encode them as geometric priors.
5. Refine and smooth the recovered reference motion to address scale ambiguity in 2D video generation.
6. Adapt the trajectory to unseen robot-object relative poses.
7. Execute the optimized trajectory with a closed-loop tracking controller.

## Why it matters
GenHOI addresses a key challenge in humanoid robotics: balancing whole-body stability with stable contact-rich manipulation of diverse objects. The method reduces dependence on expensive task-specific training and rigid trajectory replay, which makes it more flexible for novel interaction settings.

## Reported capabilities
The paper validates the approach in both simulation and real-world experiments on several demanding tasks, including:
- box grasping
- asymmetric bimanual chair carrying
- table lifting from below
- cylindrical-object enveloping

## Key takeaways
- Generated videos can serve as a useful intermediate representation for robot motion planning.
- Contact awareness is essential for turning visual imitation into feasible physical interaction.
- Object-centric geometric constraints help ground visually inferred behavior in robot execution.
- The approach aims at broad generalization across HOI tasks without task-specific training.

## Related concepts
This work connects to [[concepts/humanoid-robot-manipulation]], [[concepts/contact-aware-control]], [[concepts/simulation-to-real-transfer]], and [[concepts/robot-imitation-from-video]].

## Related Concepts
- [[concepts/contact-aware-manipulation]]
- [[concepts/generated-video-imitation]]
- [[concepts/synthetic-imitation-learning]]
- [[concepts/single-demonstration-learning]]
- [[concepts/whole-body-control]]
- [[concepts/motion-grounding]]
- [[concepts/object-centric-skill-anchoring]]
- [[concepts/conservative-trajectory-refinement]]
- [[concepts/spatial-visual-imitation]]
- [[concepts/humanoid-robot-benchmarking]]
- [[concepts/tactile-sensing-in-robot-control]]
