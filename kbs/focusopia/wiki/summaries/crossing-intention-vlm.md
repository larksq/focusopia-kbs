---
doc_type: short
full_text: sources/crossing-intention-vlm.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2172
focusopia_cluster_tags:
  - focusopia/cluster/crossing-intention-vlm-2172
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/crossing-intention-vlm-2172
---

# Crossing Intention VLM

## Summary
This paper studies how [[concepts/egocentric-vision]] can support traffic-safety prediction by decoding pedestrian crossing intention from short first-person video clips. The authors frame the task as a closed-ended visual question answering problem and evaluate several state-of-the-art [[concepts/vision-language-models]] in a zero-shot setting before adapting them with parameter-efficient fine-tuning.

## Key ideas
- Treat pedestrian intent prediction as a VQA-style classification task.
- Compare multiple VLM families without task-specific training.
- Improve performance with parameter-efficient fine-tuning rather than full model retraining.
- Add contextual signals such as ego motion, vehicle motion, and eye gaze to strengthen prediction.

## Findings
- Zero-shot VLMs outperform random guessing, but their higher-level traffic reasoning is still limited.
- Fine-tuned models substantially outperform zero-shot baselines.
- The adapted models also beat a specialized transformer baseline by 9% accuracy.
- The best reported result comes from fine-tuned Qwen3-VL-2B with eye gaze and ego motion, reaching a 14.5% accuracy improvement over the transformer baseline and setting a new state of the art for this task.

## Why it matters
The work shows that general-purpose VLMs can be turned into strong predictors for [[concepts/traffic-intention-prediction]] when they are adapted to the domain and supplied with relevant context. It also suggests that multimodal context, especially gaze and motion cues, is important for robust intent decoding in real-world driving settings.

## Related concepts
- [[concepts/vision-language-models]]
- [[concepts/egocentric-vision]]
- [[concepts/parameter-efficient-fine-tuning]]
- [[concepts/traffic-intention-prediction]]
- [[concepts/context-aware-prediction]]

## Related Concepts
- [[concepts/temporal-risk-estimation]]
- [[concepts/multimodal-benchmarking]]
- [[concepts/motion-grounding]]
- [[concepts/embodied-ai]]
- [[concepts/video-foundation-models]]
- [[concepts/perception-recalibration-for-robot-control]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/distribution-shift-robustness]]
