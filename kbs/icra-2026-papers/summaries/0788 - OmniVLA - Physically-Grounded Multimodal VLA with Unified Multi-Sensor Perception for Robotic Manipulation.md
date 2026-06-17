---
doc_type: short
full_text: sources/0788 - OmniVLA - Physically-Grounded Multimodal VLA with Unified Multi-Sensor Perception for Robotic Manipulation.md
---

# 0788. OmniVLA: Physically-Grounded Multimodal VLA with Unified Multi-Sensor Perception for Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OmniVLA: Physically-Grounded Multimodal VLA with Unified Multi-Sensor Perception for Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.01210v3
- PDF: https://arxiv.org/pdf/2511.01210v3

## Abstract-backed summary

Vision-language-action (VLA) models have shown strong generalization for robotic action prediction
through large-scale vision-language pretraining. However, most existing models rely solely on RGB
cameras, limiting their perception and, consequently, manipulation capabilities. We present OmniVLA,
an omni-modality VLA model that integrates novel sensing modalities for physically-grounded spatial
intelligence beyond RGB perception. The core of our approach is the sensor-masked image, a unified
representation that overlays spatially grounded and physically meaningful masks onto the RGB images,
derived from sensors including an infrared camera, a mmWave radar, and a microphone array. This
image-native unification keeps sensor input close to RGB statistics to facilitate training, provides
a uniform interface across sensor hardware, and enables data-efficient learning with lightweight
per-sensor projectors. Built on this, we present a multisensory vision-language-action model
architecture and train the model based on an RGB-pretrained VLA backbone. We evaluate OmniVLA on
challenging real-world tasks where sensor-modality perception guides the robotic manipulation.
OmniVLA achieves an average task success rate of 84%, significantly outperforms both RGB-only and
raw-sensor-input baseline models by 59% and 28% respectively, meanwhile showing higher learning
efficiency and stronger generalization capability.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0788 - OmniVLA - Physically-Grounded Multimodal VLA with Unified Multi-Sensor Perception for Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Heyu Guo, Shanmu Wang, Ruichun Ma, Shiqi Jiang, Yasaman Ghasempour, Omid Abari, Baining Guo, Lili Qiu

