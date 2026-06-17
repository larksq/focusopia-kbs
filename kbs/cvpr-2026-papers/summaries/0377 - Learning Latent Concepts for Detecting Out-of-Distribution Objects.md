---
doc_type: short
full_text: sources/0377 - Learning Latent Concepts for Detecting Out-of-Distribution Objects.md
---

# 0377. Learning Latent Concepts for Detecting Out-of-Distribution Objects

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Latent Concepts for Detecting Out-of-Distribution Objects
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Learning_Latent_Concepts_for_Detecting_Out-of-Distribution_Objects_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Learning_Latent_Concepts_for_Detecting_Out-of-Distribution_Objects_CVPR_2026_paper.pdf

## Abstract-backed summary

Detecting out-of-distribution (OOD) objects is indispensable for safely deploying object detectors
in the wild. Current approaches enable the unknown-aware ability by regularizing the instance-level
feature space, such as outlier synthesis. Despite the general efficacy, it is challenging to truly
learn the concept of 'unknown' under the absence of real unknown data. In this paper, we propose
UNO-Adapter, a simple yet highly effective framework tailored for OOD object detection. Our key
insight is that in object detection, where in-distribution (ID) and OOD objects may coexist within
the same context, we need global abstraction and reasoning to help the detector learn their
differences, i.e., unknown injection. UNO-Adapter consists of two key steps: unsupervised concept
discovery and neural concept binder. The former introduces an object-centric learning paradigm to
abstract and model the holistic image, including both ID and OOD, obtaining sparse and compressed
slot-based representations with relational constraints. The latter dynamically combines slots with
object candidates extracted by the detector, binding the concept of unknown to the de facto
detector. During inference, we introduce an image-guided OOD object score to reinforce the
distinction between ID and OOD. Experiments on standard benchmarks demonstrate the superiority of
the proposed method. In particular, UNO-Adapter reduces the FPR95 by up to 11.96% compared to the
previous best OOD object detection method.

## Key concepts

- [[concepts/object-detection|Object Detection]]
- [[concepts/object-centric-learning|Object-Centric Learning]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/0377 - Learning Latent Concepts for Detecting Out-of-Distribution Objects]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Ting, Dong, Junhao, Ong, Yew-Soon

