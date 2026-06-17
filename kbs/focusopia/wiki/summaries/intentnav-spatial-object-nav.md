---
doc_type: short
full_text: sources/intentnav-spatial-object-nav.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2185
focusopia_cluster_tags:
  - focusopia/cluster/intentnav-learning-spatial-visual-object-navigation-from-human-demonstrations-2185
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/intentnav-learning-spatial-visual-object-navigation-from-human-demonstrations-2185
---

# IntentNav: Learning Spatial-Visual Object Navigation from Human Demonstrations

## Overview
IntentNav is a spatial-visual imitation framework for [[concepts/object-navigation]] that learns navigation policies from human demonstrations. Its core idea is to infer high-level search intent from low-level action traces and then train a vision-language model (VLM) to choose among grounded navigation candidates.

## Main contribution
The paper proposes **Frontier-based Human-Intent Labeling**, a labeling method that looks ahead in human demonstrations to determine which frontier best explains the demonstrator’s next search direction. This provides supervision for learning policies that behave more like human explorers: probing visually promising areas while using spatial memory to avoid redundant revisits.

## Method
IntentNav builds a **spatial-visual candidate space** that combines:

- **BEV memory** for explored regions, unexplored frontiers, and trajectory history
- **Egocentric visual memory** for semantic cues associated with each candidate

A VLM policy is then trained to select the best candidate from this grounded set. Training uses an **Intent-Aligned Objective** to encourage consistent, human-like exploration behavior.

## Results
IntentNav reports state-of-the-art performance on:

- MP3D ObjectNav
- HM3D-v1 ObjectNav
- HM3D-v2 ObjectNav

A notable property is **zero-shot transfer** of the candidate-level navigation interface to different robot morphologies, including wheeled, quadruped, and humanoid robots, without further VLM fine-tuning.

## Why it matters
This work connects [[concepts/human-demonstrations]], spatial memory, and VLM-based decision making for object navigation. It suggests that navigation policies can generalize better when they operate over interpretable, grounded candidates rather than raw action outputs.

## Key ideas to connect
- [[concepts/object-navigation]]
- [[concepts/human-demonstrations]]
- [[concepts/bev-memory]]
- [[concepts/vlm-policy]]
- [[concepts/zero-shot-transfer]]

## Source
- arXiv: 2606.08029
- Title: *IntentNav: Learning Spatial-Visual Object Navigation from Human Demonstrations*

## Related Concepts
- [[concepts/frontier-based-human-intent-labeling]]
- [[concepts/candidate-level-navigation-interfaces]]
- [[concepts/spatial-visual-imitation]]
- [[concepts/embodied-ai]]
- [[concepts/interactive-spatial-reasoning]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/cross-embodiment-retargeting]]
- [[concepts/motion-grounding]]
- [[concepts/object-centric-skill-anchoring]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/staged-vlm-to-vla-bridging]]
- [[concepts/unstructured-behavior-autolabeling]]
- [[concepts/embodied-trajectory-coupled-data]]
