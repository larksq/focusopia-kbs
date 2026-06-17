---
doc_type: short
full_text: sources/avi-bench-omni-mllms.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2237
focusopia_cluster_tags:
  - focusopia/cluster/avi-bench-toward-human-like-audio-visual-intelligence-of-omni-mllms-2237
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/avi-bench-toward-human-like-audio-visual-intelligence-of-omni-mllms-2237
---

# AVI-Bench: Toward Human-like Audio-Visual Intelligence of Omni-MLLMs

## Overview
AVI-Bench is a cognitively inspired benchmark for evaluating [[concepts/omni-mllms|Omni-MLLMs]] on audio-visual intelligence (AVI). The paper argues that although modern multimodal models integrate vision, audio, and language effectively, their true audio-visual intelligence has not been systematically measured. AVI-Bench is designed to fill that gap with a structured evaluation framework.

## Main contribution
The benchmark assesses models across three stages of human-like processing:
- **Perception**: basic cross-modal sensing and detection
- **Understanding**: interpreting relationships and meanings across audio and visual inputs
- **Reasoning**: using joint audio-visual context to answer higher-level questions

This staged design enables fine-grained diagnosis of where models succeed and fail.

## AVI-Bench-PriSe extension
To test robustness beyond familiar training distributions, the authors also introduce **AVI-Bench-PriSe**, which probes primitive audio-visual sensation using unfamiliar, low-semantic stimuli. This extension is meant to evaluate whether models generalize beyond common objects, scenes, and sounds.

## Findings
Extensive experiments on both open-source and closed-source models show that current [[concepts/audio-visual-intelligence|audio-visual intelligence]] remains limited. The results reveal substantial weaknesses across the benchmark, especially when models are required to move from simple perception to deeper understanding and reasoning.

## Taxonomy
Based on the observed failures, the paper proposes a **four-level AVI taxonomy**. This taxonomy provides a way to classify model capability more precisely and helps describe progress toward more human-like audio-visual intelligence.

## Why it matters
AVI-Bench provides a principled evaluation framework for:
- diagnosing multimodal model failure modes
- comparing model capability across task stages
- testing robustness under unfamiliar sensory inputs
- guiding the development of more generalizable [[concepts/multimodal-evaluation|multimodal evaluation]] methods

## Related concepts
- [[concepts/benchmark-design]]
- [[concepts/cross-modal-reasoning]]
- [[concepts/robustness-evaluation]]
- [[concepts/multimodal-generalization]]
- [[concepts/omni-mllms]]

## Reference
- Paper: *AVI-Bench: Toward Human-like Audio-Visual Intelligence of Omni-MLLMs*
- arXiv: 2606.07643
- Project website: https://fudancvl.github.io/AVI-Bench/

## Related Concepts
- [[concepts/audio-visual-intelligence]]
- [[concepts/multimodal-benchmarking]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/omnimodal-world-models]]
- [[concepts/vision-language-models]]
- [[concepts/weak-supervision-for-video-understanding]]
- [[concepts/rubric-based-evaluation]]
- [[concepts/failure-and-recovery-analysis]]
