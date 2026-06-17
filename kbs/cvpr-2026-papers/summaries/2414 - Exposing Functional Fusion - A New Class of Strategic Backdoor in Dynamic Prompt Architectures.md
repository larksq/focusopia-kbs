---
doc_type: short
full_text: sources/2414 - Exposing Functional Fusion - A New Class of Strategic Backdoor in Dynamic Prompt Architectures.md
---

# 2414. Exposing Functional Fusion: A New Class of Strategic Backdoor in Dynamic Prompt Architectures

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exposing Functional Fusion: A New Class of Strategic Backdoor in Dynamic Prompt Architectures
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Exposing_Functional_Fusion_A_New_Class_of_Strategic_Backdoor_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Exposing_Functional_Fusion_A_New_Class_of_Strategic_Backdoor_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing ViT backdoor attacks based on backbone-overwriting full-tuning are computationally
expensive and inflict performance degradation. This has forced adversaries towards the Visual
Parameter-Efficient Fine-Tuning (PEFT) paradigm, dominated by adapter-based (e.g., LoRA) and
prompt-based (e.g., VPT) approaches. While adapter security has seen initial study, the risks of the
burgeoning prompt-based ecosystem remain critically unexplored. We fill this critical gap, exposing
how the evolution of VPT towards dynamic and context-aware architectures can facilitate a far more
dangerous and emergent threat.This vulnerability arises even though these dynamic modules unlock
superior benign performance. We propose VIPER, an attack framework built on a lightweight, dynamic
Visual Prompt Generator (VPG) that demonstrates this vulnerability. Critically, this dynamic
architecture enables Functional Fusion: an emergent phenomenon where malicious logic and benign task
utility are tightly fused into the same sparse, high-magnitude parameter core. This fusion creates a
formidable "hostage" dilemma, as pruning the attack necessarily destroys the benign performance.
Comprehensive evaluations show VIPER effectively addresses the attacker's trilemma: VIPER not only
achieves state-of-the-art performance on clean data, but also maintains near-100% ASR even under 90%
VPG-module pruning (where LoRA attacks collapse), while adding only an imperceptible 0.06ms (1.16%)
of inference latency. VIPER's results, driven by Functional Fusion, expose a new, paradigm-level
risk in dynamic prompt architectures.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/2414 - Exposing Functional Fusion - A New Class of Strategic Backdoor in Dynamic Prompt Architectures]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zeyao, Zhao, Zhendong, Chen, Xiaojun, Zhao, Xin, Xuan, Yuexin, Ji, Xiaoshuang

