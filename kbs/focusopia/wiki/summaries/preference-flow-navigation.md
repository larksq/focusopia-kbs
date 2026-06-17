---
doc_type: short
full_text: sources/preference-flow-navigation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2410
focusopia_cluster_tags:
  - focusopia/cluster/from-imitation-to-alignment-human-preference-flow-policies-for-long-horizon-side-2410
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/from-imitation-to-alignment-human-preference-flow-policies-for-long-horizon-side-2410
---

# From Imitation to Alignment: Human-Preference Flow Policies for Long-Horizon Sidewalk Navigation

## Overview
This paper presents **FlowPilot**, a mapless long-horizon sidewalk navigation policy designed for micro-mobility tasks such as robotic food delivery and assistive wheelchairs. The central idea is to move beyond pure [[concepts/imitation-learning|imitation learning]] by combining large-scale pretraining with a human-in-the-loop preference alignment stage.

## Core contribution
FlowPilot uses only a **monocular RGB camera** and targets the difficult setting of sidewalk navigation, where the robot must handle:
- unpredictable pedestrian traffic,
- irregular sidewalk geometry,
- long-horizon route completion,
- social compliance and safe behavior,
- counterfactual decision-making in ambiguous situations.

The method has two main stages:
1. **Anchored flow matching pretraining** on large-scale robot fleet data
2. **Human-preference alignment** using a small amount of intervention data

## Method
### Anchored flow matching
The paper proposes **anchored flow matching** as an action representation for policy pretraining. This is intended to model the **multimodal behavior distribution** of sidewalk navigation more effectively than standard imitation learning, especially when multiple valid actions may exist.

### Human-preference alignment
To bridge the gap between imitation and alignment, the authors introduce a **human-in-the-loop preference learning scheme**. This tuning phase uses a small set of human intervention data to improve:
- counterfactual reasoning,
- social compliance,
- robustness in complex sidewalk scenes.

This aligns the policy more closely with human expectations rather than only reproducing demonstrations.

## Evaluation and findings
The authors evaluate FlowPilot in both simulation and real-world environments.

### Reported results
- **42% success rate** in simulation
- **66% route completion** in simulation
- **FlowPilot-HP** improves real-world robustness and social compliance
- Relative to the base model, FlowPilot-HP reduces:
  - **IR by 40.0%**
  - **NIR by 52.1%**

## Why it matters
This work is notable because it shows a practical path from [[concepts/robot-imitation-learning|imitation-driven robot policies]] toward [[concepts/human-preference-alignment|human-preference alignment]] for real-world navigation. It suggests that sidewalk navigation benefits not just from better trajectory prediction, but from incorporating human judgment about socially appropriate behavior.

## Key concepts
- [[concepts/sidewalk-navigation]]
- [[concepts/mapless-navigation]]
- [[concepts/flow-matching]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/robot-preference-learning]]
- [[concepts/social-compliance-in-robots]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/robot-vla]]

## Takeaway
FlowPilot demonstrates that combining scalable pretraining with preference-based alignment can improve long-horizon sidewalk navigation in both simulation and the real world, especially for safety and social behavior.

## Related Concepts
- [[concepts/anchored-flow-matching]]
- [[concepts/human-preference-alignment]]
- [[concepts/post-training-for-robot-policies]]
- [[concepts/trajectory-level-preference-supervision]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/dynamic-obstacle-safety]]
- [[concepts/stagewise-closed-loop-navigation]]
