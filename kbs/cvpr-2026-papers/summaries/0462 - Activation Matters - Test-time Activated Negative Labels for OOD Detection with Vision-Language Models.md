---
doc_type: short
full_text: sources/0462 - Activation Matters - Test-time Activated Negative Labels for OOD Detection with Vision-Language Models.md
---

# 0462. Activation Matters: Test-time Activated Negative Labels for OOD Detection with Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Activation Matters: Test-time Activated Negative Labels for OOD Detection with Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Activation_Matters_Test-time_Activated_Negative_Labels_for_OOD_Detection_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Activation_Matters_Test-time_Activated_Negative_Labels_for_OOD_Detection_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Out-of-distribution (OOD) detection aims to identify samples that deviate from in-distribution (ID).
One popular pipeline addresses this by introducing negative labels distant from ID classes and
detecting OOD based on their distance to these labels.However, such labels may present poor
activation on OOD samples, failing to capture the OOD characteristics. To address this, we propose
\underline T est-time \underline A ctivated \underline N egative \underline L abels (TANL) by
dynamically evaluating activation levels across the corpus dataset and mining candidate labels with
high activation responses in the testing process. Specifically, TANL identifies high-confidence test
images online and accumulates their assignment probabilities over the corpus to construct a label
activation metric.Such a metric leverages historical test samples to adaptively align with the test
distribution, enabling the selection of distribution-adaptive activated negative labels. By further
exploring the activation information within the current testing batch, we introduce a more
fine-grained, batch-adaptive variant. To fully utilize label activation knowledge, we propose an
activation-aware score function that emphasizes negative labels with stronger activations, boosting
performance and enhancing its robustness to the label number.Our TANL is training-free,
test-efficient, and grounded in theoretical justification. Experiments on diverse backbones and wide
task settings validate its effectiveness.Notably, on the large-scale ImageNet benchmark, TANL
significantly reduces the FPR95 from 17.5% to 9.8%.Codes will be released.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0462 - Activation Matters - Test-time Activated Negative Labels for OOD Detection with Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yabin, Varma, Maya, Gao, Yunhe, Delbrouck, Jean-Benoit, Liu, Jiaming, Wang, Chong, Langlotz, Curtis

