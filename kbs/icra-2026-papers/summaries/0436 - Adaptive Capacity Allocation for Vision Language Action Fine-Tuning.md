---
doc_type: short
full_text: sources/0436 - Adaptive Capacity Allocation for Vision Language Action Fine-Tuning.md
---

# 0436. Adaptive Capacity Allocation for Vision Language Action Fine-Tuning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Adaptive Capacity Allocation for Vision Language Action Fine-Tuning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07404v1
- PDF: https://arxiv.org/pdf/2603.07404v1

## Abstract-backed summary

Vision language action models (VLAs) are increasingly used for Physical AI, but deploying a
pre-trained VLA model to unseen environments, embodiments, or tasks still requires adaptation.
Parameter-efficient fine-tuning (PEFT), especially LoRA, is common for VLA policies, yet the exposed
capacity knob, the rank, does not transfer uniformly: robotics transfer exhibits a higher and
task-varying intrinsic rank than language fine-tuning. Small ranks suffice for LLMs (e.g., $r \in
\{4, 8\}$), while spectral analyses indicate VLAs may require much larger ranks (e.g., $r \approx
128$) or near-full rank, a mismatch that worsens in multi-task settings. We present LoRA-SP
(Select-Prune), a rank-adaptive fine-tuning method that replaces fixed-rank updates with input- and
layer-wise capacity. LoRA-SP uses an SVD-style parameterization with a small router whose
nonnegative scores act as singular values over a shared vector bank. The active set is chosen by an
energy target on the cumulative squared scores $E(k) \ge η$, providing a direct link to
approximation error via our spectral analysis. During training, $η$ concentrates energy on a few
directions and teaches the router to rely on fewer vectors while preserving accuracy. This yields
compact adapters that reduce cross-task interference and improve generalization. On four real-robot
manipulation tasks collected on an unseen AgileX PiPER arm, across two VLA backbones ($π_0$ and
SmolVLA), LoRA-SP matches or exceeds full fine-tuning with far fewer trainable parameters, and
improves multi-task success by up to 31.6% over standard LoRA while remaining robust to rank choice.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0436 - Adaptive Capacity Allocation for Vision Language Action Fine-Tuning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Donghoon Kim, Minji Bae, Unghui Nam, Gyeonghun Kim, Suyun Lee, Kyuhong Shim, Byonghyo Shim

