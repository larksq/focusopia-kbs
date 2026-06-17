---
doc_type: short
full_text: sources/0688 - Robust and Resilient Soft Robotic Object Insertion with Compliance-Enabled Contact Formation and Failure Recovery.md
---

# 0688. Robust and Resilient Soft Robotic Object Insertion with Compliance-Enabled Contact Formation and Failure Recovery

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Robust and Resilient Soft Robotic Object Insertion with Compliance-Enabled Contact Formation and Failure Recovery
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17666v2
- PDF: https://arxiv.org/pdf/2509.17666v2

## Abstract-backed summary

Object insertion tasks are prone to failure under pose uncertainty and environmental variation,
often requiring manual fine-tuning or controller retraining. We present a novel approach for robust
and resilient object insertion using a passively compliant soft wrist that enables safe contact
absorption through large deformations, without high-frequency control or force sensing. Our method
structures insertion as compliance-enabled contact formations, sequential contact states that
progressively constrain degrees of freedom, and integrates automated failure recovery strategies.
Our key insight is that wrist compliance permits safe, repeated recovery attempts; hence, we refer
to it as compliance-enabled failure recovery. We employ a pre-trained vision-language model (VLM)
that assesses each skill execution from terminal poses and images, identifies failure modes, and
proposes recovery actions by selecting skills and updating goals. In simulation, our method achieved
an 83% success rate, recovering from failures induced by randomized conditions, including grasp
misalignments up to 5 degrees, hole-pose errors up to 20 mm, fivefold increases in friction, and
unseen square/rectangular pegs, and we further validated the approach on a real robot. Project page
is available at https://omron-sinicx.github.io/compliance-enabled-failure-recovery/.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/fine-tuning|Fine Tuning]]

## Source note

- [[sources/0688 - Robust and Resilient Soft Robotic Object Insertion with Compliance-Enabled Contact Formation and Failure Recovery]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mimo Shirasaka, Cristian C. Beltran-Hernandez, Masashi Hamaya, Yoshitaka Ushiku

